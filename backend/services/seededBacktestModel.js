const tf = require('../ml/tensorflow');
// The live model's 64-ReLU / dropout .15 / 32-ReLU / linear architecture.
// Each training batch gets a different, reproducible dropout mask.
class SeededDropout extends tf.layers.Layer {
  constructor(seed) { super({}); this.baseSeed = seed; this.calls = 0; }
  computeOutputShape(shape) { return shape; }
  call(inputs, kwargs) {
    const x = Array.isArray(inputs) ? inputs[0] : inputs;
    return kwargs?.training ? tf.dropout(x, .15, undefined, this.baseSeed + this.calls++) : x;
  }
  static get className() { return 'BacktestSeededDropout'; }
}
function createSeededModel(featureCount, seed) {
  const model = tf.sequential();
  model.add(tf.layers.dense({ inputShape: [featureCount], units: 64, activation: 'relu', kernelInitializer: tf.initializers.glorotNormal({ seed: seed + 1 }) }));
  model.add(new SeededDropout(seed + 1000));
  model.add(tf.layers.dense({ units: 32, activation: 'relu', kernelInitializer: tf.initializers.glorotNormal({ seed: seed + 2 }) }));
  model.add(tf.layers.dense({ units: 1, kernelInitializer: tf.initializers.glorotNormal({ seed: seed + 3 }) }));
  model.compile({ optimizer: tf.train.adam(.001), loss: 'meanSquaredError' });
  return model;
}
module.exports = { createSeededModel };
