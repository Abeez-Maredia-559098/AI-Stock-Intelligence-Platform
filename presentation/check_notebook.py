"""Execute the notebook examples locally without a Jupyter installation.
Uses existing environment dependencies; never calls production providers.
"""
from pathlib import Path
import base64
import contextlib
import io
import json
import os
import platform
import time
from importlib.metadata import version

os.environ.setdefault('MPLBACKEND','Agg')
os.environ.setdefault('OMP_NUM_THREADS','2')
from threadpoolctl import threadpool_limits
import matplotlib.pyplot as plt

folder=Path(__file__).resolve().parent
path=folder/'Stock_Intelligence_Professor_Walkthrough.ipynb'
notebook=json.loads(path.read_text(encoding='utf-8'))
assert notebook['nbformat']==4
assert len({cell['id'] for cell in notebook['cells']})==len(notebook['cells'])
namespace={'__name__':'__main__'}
results=[]
count=0
for number,cell in enumerate(notebook['cells'],1):
    assert cell['cell_type'] in {'code','markdown'}
    assert isinstance(cell['source'],list)
    if cell['cell_type']!='code':continue
    count+=1
    source=''.join(cell['source'])
    captured=io.StringIO()
    start=time.monotonic()
    with contextlib.redirect_stdout(captured),threadpool_limits(limits=2):
        exec(compile(source,f'notebook-cell-{number}','exec'),namespace)
    cell['execution_count']=count
    if cell.get('metadata',{}).get('cellView')!='form':
        cell['outputs']=[]
        if captured.getvalue():cell['outputs'].append(dict(output_type='stream',name='stdout',text=captured.getvalue().splitlines(True)))
    else:
        # Preserve the verified screenshot output even without local IPython.
        assert cell['outputs'][0]['data']['image/png']
        assert base64.b64decode(cell['outputs'][0]['data']['image/png']).startswith(b'\x89PNG')
    for figure_number in plt.get_fignums():
        figure=plt.figure(figure_number)
        output=io.BytesIO()
        figure.savefig(output,format='png',bbox_inches='tight',dpi=110)
        cell['outputs'].append(dict(output_type='display_data',data={'image/png':base64.b64encode(output.getvalue()).decode(),'text/plain':['Educational calculation plot']},metadata={}))
    plt.close('all')
    results.append(dict(cell=number,status='passed',seconds=round(time.monotonic()-start,3),output=captured.getvalue()[:2000]))
    print(f'PASS cell {number}',flush=True)
notebook['metadata']['local_verification']={'code_cells_executed':count,'python':platform.python_version(),'data':'synthetic examples and isolated UI fixtures; not market-accuracy results'}
path.write_text(json.dumps(notebook,ensure_ascii=False,indent=1),encoding='utf-8')
report={'notebook':path.name,'code_cells_passed':count,'screenshots':len(list((folder/'screenshots').glob('*.png'))),
        'versions':{package:version(package) for package in ['numpy','pandas','scikit-learn','catboost','matplotlib']},'cells':results}
(folder/'NOTEBOOK_CHECKS.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(f'All {count} code cells passed; outputs saved in notebook.')
