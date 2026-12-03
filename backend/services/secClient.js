const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {atomicJson}=require('./atomicJson');
const ROOT=path.join(__dirname,'../storage/sec-collector');
function createClient({folder=path.join(ROOT,'cache'),request=options=>require('axios').get(options.url,options),now=Date.now,sleep=ms=>new Promise(r=>setTimeout(r,ms)),interval=400,userAgent=()=>process.env.SEC_USER_AGENT}={}){
 let tail=Promise.resolve(),last=0;const inflight=new Map();
 const digest=data=>crypto.createHash('sha256').update(JSON.stringify(data)).digest('hex');
 async function get(url,{ttl=6*3600000,validate=()=>{},force=false}={}){
  if(!/^https:\/\/(?:www\.sec\.gov\/files\/company_tickers(?:_exchange)?\.json|data\.sec\.gov\/submissions\/CIK\d{10}(?:-submissions-\d+)?\.json)$/.test(url))throw Error('Unrecognized SEC URL.');
  const file=path.join(folder,crypto.createHash('sha256').update(url).digest('hex')+'.json');
  if(!force)try{const cached=JSON.parse(fs.readFileSync(file,'utf8'));if(cached.url===url&&cached.sha256===digest(cached.data)&&now()-cached.fetchedAt<ttl&&now()>=cached.fetchedAt){validate(cached.data);return cached.data;}}catch{}
  if(inflight.has(url))return inflight.get(url);
  const job=tail.catch(()=>{}).then(async()=>{
   const identity=userAgent();if(!identity||!/@/.test(identity)||/example\.com|your-email|Your Name/i.test(identity))throw Error('Configure SEC_USER_AGENT with your application name and real contact email.');
   for(let attempt=0;attempt<3;attempt++){
    await sleep(Math.max(0,interval-(now()-last)));last=now();
    try{const response=await request({url,headers:{'User-Agent':identity,Accept:'application/json'},timeout:30000,maxContentLength:30*1024*1024,maxRedirects:0});const data=response.data;validate(data);atomicJson(file,{url,fetchedAt:now(),sha256:digest(data),data});return data;}
    catch(original){const status=original.response?.status;const error=Object.assign(Error(status?'SEC HTTP '+status:'SEC download failed: '+(original.code||original.message)),{secStatus:status,code:original.code});
     if(status===403){error.secBlocked=true;throw error;}
     const header=original.response?.headers?.['retry-after'];const retryAfter=Number(header)||Math.max(0,(Date.parse(header)-now())/1000)||0;
     error.retryAfterMs=retryAfter*1000;
     const retry=!status||status===429||status>=500;
     if(!retry||attempt===2||retryAfter>60){if(status===429||retryAfter>60)error.secBlocked=true;throw error;}
     await sleep(Math.min(60000,Math.max(1000*2**attempt,retryAfter*1000)));
    }
   }
  });tail=job;inflight.set(url,job);try{return await job;}finally{inflight.delete(url);}
 }
 return {get};
}
module.exports={createClient,ROOT,client:createClient()};
