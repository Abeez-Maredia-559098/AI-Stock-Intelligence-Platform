// Fixed objective: mean squared residual + alpha * sum(standardized slopes^2).
// Intercept is unpenalized. All scaling and coefficients use training rows only.
const RIDGE_ALPHA = 1;
function fitRidge(train, alpha = RIDGE_ALPHA) {
  if (!train.length || !Number.isFinite(alpha) || alpha <= 0) throw new Error('Ridge needs training rows and a positive penalty.');
  const p = train[0].features.length, n = train.length;
  if (!p || train.some(r => r.features.length !== p || !r.features.every(Number.isFinite) || !Number.isFinite(r.target))) throw new Error('Invalid ridge training data.');
  const means = Array.from({length:p}, (_,j) => train.reduce((s,r)=>s+r.features[j],0)/n);
  const scales = means.map((m,j)=>{const sd=Math.sqrt(train.reduce((s,r)=>s+(r.features[j]-m)**2,0)/n);return sd>1e-8?sd:1;});
  const intercept=train.reduce((s,r)=>s+r.target,0)/n;
  const x=train.map(r=>r.features.map((v,j)=>(v-means[j])/scales[j]));
  const a=Array.from({length:p},(_,j)=>Array.from({length:p},(_,k)=>x.reduce((s,r)=>s+r[j]*r[k],0)/n+(j===k?alpha:0)));
  const b=Array.from({length:p},(_,j)=>x.reduce((s,r,i)=>s+r[j]*(train[i].target-intercept),0)/n);
  // Cholesky: positive alpha makes the normal matrix positive definite,
  // including constant and duplicate feature columns.
  const l=Array.from({length:p},()=>Array(p).fill(0));
  for(let j=0;j<p;j++)for(let k=0;k<=j;k++) {
    let v=a[j][k];for(let z=0;z<k;z++)v-=l[j][z]*l[k][z];
    if(j===k){if(!(v>0))throw new Error('Ridge matrix is not positive definite.');l[j][k]=Math.sqrt(v);}else l[j][k]=v/l[k][k];
  }
  const forward=Array(p).fill(0),weights=Array(p).fill(0);
  for(let j=0;j<p;j++){let v=b[j];for(let k=0;k<j;k++)v-=l[j][k]*forward[k];forward[j]=v/l[j][j];}
  for(let j=p-1;j>=0;j--){let v=forward[j];for(let k=j+1;k<p;k++)v-=l[k][j]*weights[k];weights[j]=v/l[j][j];}
  if(!weights.every(Number.isFinite))throw new Error('Non-finite ridge coefficients.');
  return {alpha,means,scales,intercept,weights};
}
function predictRidge(model, rows) {
  return rows.map(r=>{
    if(r.features.length!==model.weights.length || !r.features.every(Number.isFinite))throw new Error('Invalid ridge prediction features.');
    const v=model.intercept+r.features.reduce((s,x,j)=>s+(x-model.means[j])/model.scales[j]*model.weights[j],0);
    if(!Number.isFinite(v))throw new Error('Non-finite ridge prediction.');return v;
  });
}
module.exports={RIDGE_ALPHA,fitRidge,predictRidge};
