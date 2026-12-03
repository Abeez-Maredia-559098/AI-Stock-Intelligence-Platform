const {pool}=require('../database/db');
async function setup(){await pool.execute(`CREATE TABLE IF NOT EXISTS forecast_archive(prediction_id INTEGER PRIMARY KEY,symbol TEXT,variant TEXT,as_of_date TEXT,base_close REAL,model_metadata TEXT,recorded_at TEXT DEFAULT CURRENT_TIMESTAMP)`);}
async function save(record,baseClose,metadata){await setup();await pool.execute('INSERT INTO forecast_archive(prediction_id,symbol,variant,as_of_date,base_close,model_metadata) VALUES(?,?,?,?,?,?) ON CONFLICT(prediction_id) DO NOTHING',[record.id,record.symbol,record.variant,record.as_of_date,baseClose,JSON.stringify(metadata)]);}
async function base(id,fallback){await setup();const [r]=await pool.execute('SELECT base_close FROM forecast_archive WHERE prediction_id=?',[id]);return r[0]?.base_close??fallback;}
module.exports={save,base};
