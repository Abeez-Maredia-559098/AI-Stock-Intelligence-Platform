const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),os=require('os');
const {DatabaseSync}=require('node:sqlite');
const {snapshot}=require('../scripts/backupDatabase');
test('online SQLite backup includes uncheckpointed WAL and passes integrity checks',async()=>{
 const folder=fs.mkdtempSync(path.join(__dirname,'tmp-sqlite-backup-')),source=path.join(folder,'source.sqlite');const db=new DatabaseSync(source);
 try{
  db.exec('PRAGMA journal_mode=WAL; CREATE TABLE stock_prices(symbol TEXT); CREATE TABLE predictions(id INTEGER); INSERT INTO stock_prices VALUES(\'A\'); INSERT INTO predictions VALUES(1);');
  const report=await snapshot(source,path.join(folder,'backups'));
  assert.equal(report.prices,1);assert.equal(report.predictions,1);assert.equal(report.integrity,'ok');
  const copy=new DatabaseSync(report.file,{readOnly:true});try{assert.equal(copy.prepare('SELECT symbol FROM stock_prices').get().symbol,'A');}finally{copy.close();}
  assert.equal(db.prepare('SELECT COUNT(*) n FROM stock_prices').get().n,1);
 }finally{db.close();fs.rmSync(folder,{recursive:true,force:true});}
});
