const fs = require("fs");

const path = require("path");

const tf =
  require("./tensorflow");


// --------------------------------------------------
// Neural network
// --------------------------------------------------

function createModel(
  featureCount
) {

  const model =
    tf.sequential();


  model.add(
    tf.layers.dense({
      inputShape: [
        featureCount
      ],

      units: 64,

      activation: "relu"
    })
  );


  model.add(
    tf.layers.dropout({
      rate: 0.15
    })
  );


  model.add(
    tf.layers.dense({
      units: 32,

      activation: "relu"
    })
  );


  model.add(
    tf.layers.dense({
      units: 1
    })
  );


  model.compile({

    optimizer:
      tf.train.adam(
        0.001
      ),

    loss:
      "meanSquaredError"

  });


  return model;
}


// --------------------------------------------------
// Save weights
// --------------------------------------------------

function saveModelWeights(
  model,
  directory
) {

  fs.mkdirSync(
    directory,
    {
      recursive: true
    }
  );


  const weights =
    model
      .getWeights()
      .map(
        tensor => ({
          shape:
            tensor.shape,

          values:
            Array.from(
              tensor.dataSync()
            )
        })
      );


  fs.writeFileSync(
    path.join(
      directory,
      "weights.json"
    ),

    JSON.stringify(
      weights
    ),

    "utf8"
  );
}


// --------------------------------------------------
// Load weights
// --------------------------------------------------

function loadModelWeights(
  model,
  directory
) {

  const file =
    path.join(
      directory,
      "weights.json"
    );


  if (
    !fs.existsSync(file)
  ) {

    throw new Error(
      "Saved model weights were not found."
    );

  }


  const saved =
    JSON.parse(
      fs.readFileSync(
        file,
        "utf8"
      )
    );


  const tensors =
    saved.map(
      weight =>
        tf.tensor(
          weight.values,
          weight.shape
        )
    );


  model.setWeights(
    tensors
  );


  tensors.forEach(
    tensor =>
      tensor.dispose()
  );


  return model;
}


module.exports = {

  createModel,

  saveModelWeights,

  loadModelWeights

};