const fs=require('fs'),path=require('path');
// tfjs-node 4.22 still calls these legacy helpers, removed by modern Node.
function restoreLegacyUtilities(util=require('node:util')){
 const restored=[];
 if(typeof util.isNullOrUndefined!=='function'){util.isNullOrUndefined=value=>value===null||value===undefined;restored.push('isNullOrUndefined');}
 if(typeof util.isArray!=='function'){util.isArray=Array.isArray;restored.push('isArray');}
 return restored;
}
function stageWindowsDll(packageRoot,platform=process.platform){
 if(platform!=='win32')return [];
 const source=path.join(packageRoot,'deps','lib','tensorflow.dll'),lib=path.join(packageRoot,'lib');
 if(!fs.existsSync(source)||!fs.existsSync(lib))return [];
 const staged=[];
 for(const entry of fs.readdirSync(lib,{withFileTypes:true})){
  if(!entry.isDirectory()||!/^napi-v\d+$/.test(entry.name))continue;
  const dir=path.join(lib,entry.name),binding=path.join(dir,'tfjs_binding.node'),destination=path.join(dir,'tensorflow.dll');
  if(fs.existsSync(binding)&&(!fs.existsSync(destination)||fs.statSync(destination).size!==fs.statSync(source).size)){fs.copyFileSync(source,destination);staged.push(destination);}
 }
 return staged;
}
function prepare(){const utilities=restoreLegacyUtilities();const packageRoot=path.dirname(require.resolve('@tensorflow/tfjs-node/package.json'));return {utilities,dlls:stageWindowsDll(packageRoot)};}
module.exports={prepare,restoreLegacyUtilities,stageWindowsDll};
