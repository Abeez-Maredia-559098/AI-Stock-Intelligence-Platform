require('dotenv').config();
const {pool}=require('../database/db');
require('../services/sp500').importUniverse().then(r=>console.log(JSON.stringify(r,null,2))).catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>pool.end());
