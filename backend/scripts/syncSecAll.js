require('dotenv').config();
const {pool}=require('../database/db');
const mode=process.argv.includes('--retry')?'retry':process.argv.includes('--refresh')?'refresh':'resume';
require('../services/secCollection').run({mode}).then(state=>console.log(JSON.stringify({job:state.job,counts:state.counts},null,2))).catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>pool.end());
