require('dotenv').config();
const {pool}=require('../database/db');
pool.execute("UPDATE stock_workflow SET status='pending',updated_at=NULL WHERE status='failed'").then(([result])=>console.log('Queued '+result.affectedRows+' failed stocks for the next startup/check. Saved models and forecasts retained.')).catch(e=>{console.error(e.message);process.exitCode=1;}).finally(()=>pool.end());
