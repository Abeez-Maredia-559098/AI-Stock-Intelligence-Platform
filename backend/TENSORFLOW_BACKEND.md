# Native TensorFlow.js backend

Training, prediction, backtesting and ablation modules now use ml/tensorflow.js. It prefers official @tensorflow/tfjs-node and falls back to @tensorflow/tfjs if the native library cannot load. The optional dependency is pinned to 4.22.0, matching the existing TensorFlow.js version. Saved forecasts and research outputs remain unchanged.

The linked repository is archived; current sources: https://github.com/tensorflow/tfjs/tree/master/tfjs-node .
Official guide: https://github.com/tensorflow/tfjs/blob/master/tfjs-node/README.md .

## Current result
Native TensorFlow is now active on Windows x64 with Node 24.21.0: native=true, backend=tensorflow. Matrix, synthetic training and existing saved-model inference checks passed. No historical forecast was rewritten.

After installing C++ Build Tools, source compilation succeeded. Two additional compatibility fixes were required: staging the official tensorflow.dll beside tfjs_binding.node, and restoring util.isNullOrUndefined / util.isArray when absent on modern Node. ml/tensorflowCompatibility.js applies these narrow fixes through the project's loader, without editing installed JavaScript dependency sources. DLL staging is repeated automatically when needed after reinstalling dependencies. No Windows system DLLs or global Node installation were changed.

## Setup on another Windows computer
Install Visual Studio 2022 Build Tools from Microsoft, choosing Desktop development with C++ with MSVC and the Windows SDK. Python 3.12 is already available. Native build prerequisites: https://github.com/nodejs/node-gyp#on-windows . The toolchain is a substantial additional installation and was not installed automatically.

Then, from backend:
npm.cmd install --include=optional --foreground-scripts
npm.cmd run ml:backend

Native success must report native=true and backend=tensorflow. Optional dependencies may be omitted on installation failure, so npm success alone is insufficient. Other compilation issues may require further diagnosis once the compiler is available. Restart the backend after successful installation.

TFJS_BACKEND=auto: prefer native with JavaScript fallback (default).
TFJS_BACKEND=cpu: force JavaScript for the previous runtime.
TFJS_BACKEND=tensorflow: require native and fail clearly if unavailable.

New model metadata records mlRuntime with actual backend and library/Node versions. Fixed seeds do not guarantee numerically identical results across different backends. Existing forecast history remains preserved. This change concerns TensorFlow.js neural models only; SVR uses scikit-learn and FinBERT uses PyTorch.
