// One TensorFlow instance for training, prediction and research workers.
const mode=process.env.TFJS_BACKEND||'auto';
if(!['auto','tensorflow','cpu'].includes(mode))throw new Error('TFJS_BACKEND must be auto, tensorflow, or cpu.');
let tf,native=false,failure=null;
if(mode!=='cpu'){
 try{require('./tensorflowCompatibility').prepare();tf=require('@tensorflow/tfjs-node');native=true;}
 catch(error){failure=error.code||'NATIVE_LOAD_FAILED';if(mode==='tensorflow')throw new Error('Native TensorFlow could not load ('+failure+'). Run npm.cmd run ml:backend or set TFJS_BACKEND=auto for the JavaScript fallback.');}
}
if(!tf){tf=require('@tensorflow/tfjs');if(mode==='auto')console.warn('[ML] Native TensorFlow unavailable ('+failure+'); using the JavaScript CPU fallback.');}
tf.stockRuntime={mode,native,loadFailure:failure,node:process.version,platform:process.platform,arch:process.arch,tfjsVersion:tf.version.tfjs};
module.exports=tf;
