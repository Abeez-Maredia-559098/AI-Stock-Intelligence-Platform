"""Edit the user's downloaded notebook without changing its code or outputs."""
import ast
import copy
import hashlib
import json
from pathlib import Path
import re
import textwrap

ROOT = Path(r'C:\Stock Intelligence Project')
INPUT = Path(r'C:\Users\abeez\Downloads\Stock_Intelligence_Professor_Walkthrough (1).ipynb')
OUTPUT = ROOT / 'presentation' / 'Stock_Intelligence_Professor_Walkthrough_Points_and_Sources.ipynb'
notebook = json.loads(INPUT.read_text(encoding='utf-8'))
original = copy.deepcopy(notebook)

files = [
    'sp500_ml/features.py', 'sp500_ml/models.py', 'sp500_ml/hybrid.py',
    'sp500_ml/pooled_catboost.py', 'sp500_ml/hybrid_feedback.py',
    'sp500_ml/peer_confirmed_ridge.py', 'sp500_ml/analysis_team.py',
    'sp500_ml/investment_risk.py', 'sp500_ml/portfolio.py',
    'sp500_ml/backtest.py', 'sp500_ml/horizons.py',
    'presentation/build_notebook.py', 'presentation/beginner_notebook.py',
]
texts = {}
functions = {}
for relative in files:
    path = ROOT / relative
    text = path.read_text(encoding='utf-8-sig')
    texts[relative] = text
    for node in ast.parse(text).body:
        if isinstance(node, (ast.FunctionDef, ast.ClassDef)):
            functions[(relative, node.name)] = node

examples = []
for node in ast.walk(ast.parse(texts['presentation/beginner_notebook.py'])):
    if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and node.func.id == 'example' and len(node.args) == 3:
        value = node.args[2]
        examples.append((textwrap.dedent(ast.literal_eval(value)).strip(), value.lineno + 1, value.end_lineno - 1))

def location(relative, start, end, label='Source file'):
    assert 1 <= start <= end <= len(texts[relative].splitlines())
    return f'- **{label}:** `{ROOT / relative}` — **lines {start}–{end}**.'

def function_location(relative, name, label='Related project logic'):
    node = functions[(relative, name)]
    return location(relative, node.lineno, node.end_lineno, label) + f' Function/class: `{name}`.'

related = [
    ('# These are made-up prices', 'sp500_ml/features.py', 'build_features'),
    ('import numpy as np', 'sp500_ml/features.py', 'build_features'),
    ('# A fixed seed', None, None),
    ('from sklearn.impute', 'sp500_ml/models.py', '_new_model'),
    ('boosting = Hist', 'sp500_ml/models.py', '_new_model'),
    ('weights = np.linspace', 'sp500_ml/hybrid.py', 'HybridRegressor'),
    ('from catboost import', 'sp500_ml/pooled_catboost.py', 'fit_pooled'),
    ('# Ignore zero returns', 'sp500_ml/hybrid_feedback.py', 'fit_base'),
    ('raw = 0.008', 'sp500_ml/hybrid_feedback.py', 'base_forecast'),
    ('references = ', 'sp500_ml/peer_confirmed_ridge.py', 'apply_rule'),
    ('def score_predictions', 'sp500_ml/hybrid_feedback.py', 'learn'),
    ('example_errors = ', 'sp500_ml/backtest.py', '_trade_metrics'),
    ('first_close = ', 'sp500_ml/investment_risk.py', 'evaluate_risk'),
    ('def simple_consensus', 'sp500_ml/analysis_team.py', 'combine_reports'),
    ('closes = pd.Series', 'sp500_ml/investment_risk.py', 'evaluate_risk'),
    ('holdings = pd.DataFrame', 'sp500_ml/portfolio.py', '_value'),
    ('old_shares = ', 'sp500_ml/portfolio.py', 'simulate'),
]

# The range-change example's actual implementation is in TypeScript.
def ts_reference(relative, pattern, after=5):
    path = ROOT / relative
    text = path.read_text(encoding='utf-8')
    lines = text.splitlines()
    for number, line in enumerate(lines, 1):
        if re.search(pattern, line):
            return f'- **Related project logic:** `{path}` — **lines {max(1, number-2)}–{min(len(lines), number+after)}**.'
    raise ValueError('Missing TypeScript formula: ' + relative)

def references_for_cell(text):
    lines = ['**Code source and file location**', '']
    if text.startswith('#@title Project screenshot:'):
        lines.append(function_location('presentation/build_notebook.py', 'shot', 'Screenshot-generation helper'))
        lines.append('- **Code type:** generated notebook display code; not forecasting or portfolio calculation code.')
        title = text.splitlines()[0].split(': ', 1)[1]
        screenshot_names = {
            'Forecast controls and history chart': '01-forecast-test-data.png',
            'Saved predictions and individual result checking': '03-saved-results-test-data.png',
            'Three perspectives and disagreement explanation': '02-disagreement-test-data.png',
            'Historical risk and measured decline information': '08-historical-risk-test-data.png',
            'Portfolio value and purchase-onward price lines': '06-portfolio-test-data.png',
            'Portfolio return versus weight bubbles': '09-portfolio-bubbles-test-data.png',
            'What-if simulation result': '07-simulation-test-data.png',
            'Data update status and controls': '05-data-status-test-data.png',
            'Notification inbox and delivery preferences': '04-notifications-test-data.png',
        }
        image_path = ROOT / 'presentation' / 'screenshots' / screenshot_names[title]
        assert image_path.exists()
        lines.append(f'- **Image file:** `{image_path}`. An image has no source-code line numbers.')
        return '\n'.join(lines)

    match = next((row for row in examples if row[0] == text.strip()), None)
    if match is None:
        raise ValueError('Teaching code was changed or is not traceable: ' + text[:60])
    lines.append(location('presentation/beginner_notebook.py', match[1], match[2], 'Exact teaching-code source'))
    lines.append('- **Code type:** simplified notebook example, stored inside a Python text block. It is not copied verbatim from the production calculation.')
    entry = next((row for row in related if text.startswith(row[0])), None)
    if entry is None:
        raise ValueError('Missing project mapping: ' + text[:60])
    if text.startswith('first_close = '):
        lines.append(ts_reference('frontend/src/ForecastHistory.tsx', r'last.*first|first.*last|rangeReturn|rangeChange|changePct', 8))
    elif text.startswith('example_errors = '):
        lines.append(function_location('sp500_ml/hybrid_feedback.py', 'metrics'))
        lines.append('- **Scope:** the table compares generated teaching predictions, not a saved production backtest.')
    elif text.startswith('import numpy as np'):
        lines.append('- **Scope:** notebook library setup and hand calculations; no single production setup function is being reproduced.')
    elif entry[1] is not None:
        lines.append(function_location(entry[1], entry[2]))
    else:
        lines.append('- **Scope:** generated demonstration data only. These invented rows do not come from a production market-data file.')
    return '\n'.join(lines)

fences = 0

def fence_reference(language, body):
    global fences
    fences += 1
    lines = ['**Source of the code block above**', '']
    if language.strip() == 'python':
        nodes = ast.parse(body).body
        matched = 0
        for candidate in nodes:
            if not isinstance(candidate, (ast.FunctionDef, ast.ClassDef)):
                continue
            for (relative, name), actual in functions.items():
                if name == candidate.name and ast.dump(candidate, include_attributes=False) == ast.dump(actual, include_attributes=False):
                    lines.append(function_location(relative, name, 'Original project definition'))
                    matched += 1
                    break
        assert matched, body[:60]
        lines.append('- **Scope:** the definitions named above match the current project source. Any surrounding example imports, inputs or assertions are notebook demonstration scaffolding.')
    else:
        found = False
        # Literal Markdown instructions in the generator contain the terminal commands.
        tree = ast.parse(texts['presentation/build_notebook.py'])
        for node in ast.walk(tree):
            if isinstance(node, ast.Constant) and isinstance(node.value, str) and body.strip() in node.value:
                prefix = node.value[:node.value.index(body.strip())]
                start = node.lineno + prefix.count('\n')
                end = start + body.strip().count('\n')
                lines.append(location('presentation/build_notebook.py', start, end, 'Notebook command instructions'))
                found = True
                break
        assert found, body[:80]
        lines.append('- **Code type:** commands for running the project/tests; these are presentation instructions, not a Python model implementation.')
    return '\n'.join(lines)


def source_fences(text):
    pattern = r'```([^\n]*)\n(.*?)```'
    def substitute(match):
        language, body = match.group(1), match.group(2)
        if language.strip() not in {'python', 'powershell'}:
            return match.group(0)
        return match.group(0) + '\n\n' + fence_reference(language, body)
    return re.sub(pattern, substitute, text, flags=re.S)


def into_points(text):
    lines = text.splitlines()
    result = []
    paragraph = []
    fenced = False
    formula = False
    def flush():
        if not paragraph:
            return
        body = ' '.join(item.strip() for item in paragraph)
        paragraph.clear()
        sentences = re.split(r'(?<=[.!?])\s+(?=[A-Z*`])', body)
        for sentence in sentences:
            result.append('- ' + sentence)
        result.append('')
    index = 0
    while index < len(lines):
        line = lines[index]
        stripped = line.strip()
        if stripped.startswith('```'):
            flush()
            fenced = not fenced
            result.append(line)
            index += 1
            continue
        if fenced:
            result.append(line)
            index += 1
            continue
        if stripped.startswith('$$') or formula:
            flush()
            result.append(line)
            if stripped.count('$$') % 2:
                formula = not formula
            if not formula:
                result.append('')
            index += 1
            continue
        if stripped.startswith('|'):
            flush()
            table = []
            while index < len(lines) and lines[index].strip().startswith('|'):
                table.append([item.strip() for item in lines[index].strip().strip('|').split('|')])
                index += 1
            headers = table[0]
            for row in table[1:]:
                if all(re.fullmatch(r'[:\- ]+', value or '-') for value in row):
                    continue
                result.append('- **' + row[0] + '**')
                for heading, value in zip(headers[1:], row[1:]):
                    result.append('  - **' + heading + ':** ' + value)
            result.append('')
            continue
        if not stripped:
            flush()
            result.append('')
        elif stripped.startswith(('#', '<details', '</details', '<summary', '</summary', '- ', '* ', '> ')) or re.match(r'^\d+\.\s', stripped):
            flush()
            if re.match(r'^\d+\.\s', stripped):
                line = re.sub(r'^\d+\.\s+', '- ', stripped)
            result.append(line)
        else:
            paragraph.append(line)
        index += 1
    flush()
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(result)).strip() + '\n'

new_cells = []
for cell in notebook['cells']:
    if cell['cell_type'] == 'markdown':
        text = source_fences(''.join(cell['source']))
        cell['source'] = into_points(text).splitlines(True)
        new_cells.append(cell)
    else:
        new_cells.append(cell)
        note = references_for_cell(''.join(cell['source']))
        new_cells.append({'cell_type':'markdown','metadata':{},'source':note.splitlines(True)})

intro = ('- **Source-reference date:** December 4, 2026.\n'
         '- **Line numbers:** refer to the current Windows project files and may move after later edits.\n'
         '- **Teaching examples:** their exact text location and related production logic are listed separately.\n'
         '- **Reading paths:** open the file in VS Code and press Ctrl+G to jump to a line.\n')
new_cells.insert(1, {'cell_type':'markdown','metadata':{},'source':intro.splitlines(True)})
for index,cell in enumerate(new_cells):
    cell['id'] = hashlib.sha256((str(index) + ''.join(cell['source'])[:120]).encode()).hexdigest()[:12]
notebook['cells'] = new_cells
notebook.setdefault('metadata',{}).setdefault('colab',{})['name'] = OUTPUT.name
notebook['metadata']['source_reference_date'] = '2026-12-04'

old_code = [cell for cell in original['cells'] if cell['cell_type']=='code']
new_code = [cell for cell in new_cells if cell['cell_type']=='code']
assert len(old_code) == len(new_code) == 26
for before,after in zip(old_code,new_code):
    for key in ['source','outputs','execution_count']:
        assert before.get(key) == after.get(key), key
for index,cell in enumerate(new_cells):
    if cell['cell_type']=='code':
        assert 'Code source and file location' in ''.join(new_cells[index+1]['source'])
OUTPUT.write_text(json.dumps(notebook,ensure_ascii=False,indent=1),encoding='utf-8')
DOWNLOAD = INPUT.parent / OUTPUT.name
DOWNLOAD.write_bytes(OUTPUT.read_bytes())
print('Output:', OUTPUT)
print('Downloads copy:', DOWNLOAD)
print('Code cells preserved:', len(new_code))
print('Referenced Markdown code blocks:', fences)
print('Total cells:', len(new_cells))
