from pathlib import Path
p=Path('C:/stock-intelligence-yahoo-sqlite/.hybrid_learning/hybrid_feedback.py')
s=p.read_text().replace('from pathlib import Path','from pathlib import Path\nfrom contextlib import contextmanager')
s=s.replace('pd.Timestamp(version["train_end"])>=pd.Timestamp(signal)','pd.Timestamp(version["train_end"])>pd.Timestamp(signal)')
start=s.index('    db=connect(args.ledger,fingerprint)\n    try:')
end=s.index('    print(json.dumps({"ledger":str(args.ledger),**result}',start)
s=s[:start]+'''    with ledger_lock(args.ledger):
        db=connect(args.ledger,fingerprint)
        try:result=run_cycle(bundle,db,frames)
        finally:db.close()
'''+s[end:]
insert='''
@contextmanager
def ledger_lock(path):
    """OS lock auto-releases on process exit; prevent concurrent promotions."""
    path=Path(path);path.parent.mkdir(parents=True,exist_ok=True)
    with Path(str(path)+".lock").open("a+b") as handle:
        handle.seek(0,2)
        if handle.tell()==0:handle.write(b"0");handle.flush()
        handle.seek(0)
        try:
            if os.name=="nt":
                import msvcrt
                msvcrt.locking(handle.fileno(),msvcrt.LK_NBLCK,1)
            else:
                import fcntl
                fcntl.flock(handle.fileno(),fcntl.LOCK_EX|fcntl.LOCK_NB)
        except OSError as error:
            raise ValueError("Another feedback cycle is already running for this ledger.") from error
        try:yield
        finally:
            handle.seek(0)
            if os.name=="nt":msvcrt.locking(handle.fileno(),msvcrt.LK_UNLCK,1)
            else:fcntl.flock(handle.fileno(),fcntl.LOCK_UN)


'''
s=s.replace('def main():',insert+'def main():')
p.write_text(s);compile(s,'hybrid_feedback.py','exec')
print('Module prepared and compiled')
