const tf=require('../ml/tensorflow');
(async()=>{
 await tf.ready();
 const sample=tf.tensor2d([[1,2],[3,4]]),result=sample.matMul(sample);const values=await result.data();
 if(values[0]!==7||values[3]!==22)throw new Error('TensorFlow matrix check failed');
 const model=tf.sequential({layers:[tf.layers.dense({inputShape:[2],units:1,kernelInitializer:tf.initializers.glorotUniform({seed:1101})})]});model.compile({optimizer:'sgd',loss:'meanSquaredError'});
 const target=tf.tensor2d([[1],[2]]);await model.fit(sample,target,{epochs:1,shuffle:false,verbose:0});const prediction=model.predict(sample);if(!(await prediction.data()).every(Number.isFinite))throw new Error('TensorFlow training check failed');
 console.log(JSON.stringify({...tf.stockRuntime,backend:tf.getBackend(),tensorCheck:'passed',trainingCheck:'passed'},null,2));
 prediction.dispose();target.dispose();result.dispose();sample.dispose();model.dispose();
})().catch(error=>{console.error(error.message);process.exitCode=1;});
