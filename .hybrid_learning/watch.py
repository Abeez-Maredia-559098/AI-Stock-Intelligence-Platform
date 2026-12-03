from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.hybrid_learning/hybrid_feedback.py');s=p.read_text().replace('import sqlite3','import sqlite3\nimport time')
s=s.replace('    args=parser.parse_args()','''    parser.add_argument("--watch",action="store_true",help="Repeat feedback cycles while this terminal process is running.")
    parser.add_argument("--interval",type=int,default=900,help="Seconds between watch cycles; minimum 60.")
    args=parser.parse_args()
    if args.interval<60:parser.error("--interval must be at least 60 seconds")
    if args.train and args.watch:parser.error("Train once before starting --watch")''')
start=s.index('    frames=dict(zip(bundle["tickers"],_load(bundle["tickers"])))')
end=s.index('\n\n\nif __name__',start)
s=s[:start]+'''    while True:
        frames=dict(zip(bundle["tickers"],_load(bundle["tickers"])))
        with ledger_lock(args.ledger):
            db=connect(args.ledger,fingerprint)
            try:result=run_cycle(bundle,db,frames)
            finally:db.close()
        print(json.dumps({"ledger":str(args.ledger),**result},indent=2),flush=True)
        if not args.watch:break
        time.sleep(args.interval)
'''+s[end:]
p.write_text(s);compile(s,'hybrid_feedback.py','exec')
