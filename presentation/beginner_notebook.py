"""Make the presentation's teaching cells simple to read, without changing app code."""
import textwrap

EXAMPLES = {}
def example(prefix, explanation, program):
    EXAMPLES[prefix] = (explanation, textwrap.dedent(program).strip())

example('next_open, target_close', 'I first calculate the real percentage move. Then I compare it with the prediction. Multiplying by 100 changes a decimal into percentage points.', '''
# These are made-up prices for learning.
next_open = 100.0
target_close = 103.0
predicted_return = 0.02

# Divide the ending price by the starting price, then subtract 1.
actual_return = target_close / next_open - 1

# abs() removes the minus sign so the error is never negative.
error = abs(predicted_return - actual_return)
error_in_percentage_points = error * 100

print("Actual return (%):", round(actual_return * 100, 2))
print("Prediction error (percentage points):", round(error_in_percentage_points, 2))
assert abs(actual_return - 0.03) < 0.000001
''')
example('import importlib.util, subprocess', 'These libraries do the calculations. NumPy handles numbers, pandas handles tables, matplotlib draws graphs, scikit-learn provides models, and CatBoost provides the CatBoost models. Colab normally includes the first four.', '''
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# CatBoost may need installing the first time this notebook runs.
try:
    import catboost
except ImportError:
    import subprocess
    import sys
    subprocess.check_call([sys.executable, "-m", "pip", "install", "catboost>=1.2,<2"])
    import catboost

# Three small examples of model inputs.
log_return = np.log(105 / 100)
intraday_return = 102 / 100 - 1
daily_range = (104 - 99) / 102

print("Log return:", log_return)
print("Intraday return:", intraday_return)
print("Daily range:", daily_range)
''')
example('rng=np.random', 'I create pretend data so this lesson does not need an account or market downloads. A loop repeats the same steps for each date and stock. The seed makes the example repeatable. The split keeps old dates before new dates.', '''
# A fixed seed gives us the same pretend data each time.
rng = np.random.default_rng(42)
symbols = ["AAPL", "MSFT", "NVDA", "JPM", "XOM", "JNJ"]
dates = pd.bdate_range("2023-01-02", periods=360)
rows = []

for date in dates:
    market = rng.normal()
    for symbol in symbols:
        momentum = rng.normal()
        intraday = rng.normal()
        volatility = rng.uniform(0.5, 2.0)
        random_noise = rng.normal(0, 0.008)

        # This made-up pattern gives the models something to learn.
        future_return = 0.003 * momentum - 0.002 * intraday
        future_return = future_return + 0.001 * market + random_noise
        row = [date, symbol, momentum, intraday, volatility, market, future_return]
        rows.append(row)

column_names = ["date", "symbol", "momentum", "intraday", "volatility", "market", "actual"]
panel = pd.DataFrame(rows, columns=column_names)
features = ["momentum", "intraday", "volatility", "market"]

# First 200 dates: learn. Next 60: choose settings. Last 100: test.
train = panel[panel["date"] < dates[200]].copy()
calibration = panel[(panel["date"] >= dates[200]) & (panel["date"] < dates[260])].copy()
test = panel[panel["date"] >= dates[260]].copy()

# X means the input columns. y means the answer we want to predict.
X_train = train[features]
y_train = train["actual"]
X_cal = calibration[features]
y_cal = calibration["actual"]
X_test = test[features]
y_test = test["actual"]

print("Training rows:", len(train))
print("Calibration rows:", len(calibration))
print("Test rows:", len(test))
assert train["date"].max() < calibration["date"].min()
assert calibration["date"].max() < test["date"].min()
''')
example('from sklearn.impute', 'A pipeline performs several steps in order. fit() learns from the old data. predict() uses the learned model on other rows. It does not learn the test answers.', '''
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline
from sklearn.linear_model import Ridge, LogisticRegression
from sklearn.ensemble import HistGradientBoostingRegressor
from sklearn.metrics import mean_absolute_error

# Step 1: replace missing inputs using training-column medians.
missing_value_step = SimpleImputer(strategy="median")
# Step 2: put inputs on comparable scales.
scaling_step = StandardScaler()
# Step 3: fit a linear model with a penalty on large coefficients.
ridge_step = Ridge(alpha=10.0)
ridge = make_pipeline(missing_value_step, scaling_step, ridge_step)

ridge.fit(X_train, y_train)
ridge_cal = ridge.predict(X_cal)
ridge_test = ridge.predict(X_test)

print("First pretend-data prediction (%):", round(ridge_test[0] * 100, 3))
intercept = 0.001
coefficient = 0.002
input_value = 2
hand_prediction = intercept + coefficient * input_value
print("Hand calculation (%):", hand_prediction * 100)
''')
example('boosting=Hist', 'This model adds many small trees. Each tree improves the earlier prediction. The settings below match the basic project estimator, but the data here is still pretend.', '''
boosting = HistGradientBoostingRegressor(
    loss="absolute_error",
    max_iter=150,
    max_leaf_nodes=15,
    l2_regularization=1.0,
    random_state=42,
)
boosting.fit(X_train, y_train)
boost_cal = boosting.predict(X_cal)
boost_test = boosting.predict(X_test)

old_prediction = 0.002
learning_rate = 0.1
tree_contribution = -0.001
new_prediction = old_prediction + learning_rate * tree_contribution
print("Hand-worked new prediction (%):", new_prediction * 100)
''')
example('weights=np.linspace', 'I try a few mixture weights one at a time. I keep the weight with the smallest error on calibration data. If errors tie, I prefer a weight nearer 50/50. I do not choose the weight using the test answers.', '''
weights = np.linspace(0, 1, 11)
best_error = float("inf")
best_weight = 0.5

for weight in weights:
    mixture = weight * ridge_cal + (1 - weight) * boost_cal
    current_error = mean_absolute_error(y_cal, mixture)
    is_better = current_error < best_error
    is_tie = current_error == best_error
    is_nearer_half = abs(weight - 0.5) < abs(best_weight - 0.5)

    if is_better or (is_tie and is_nearer_half):
        best_error = current_error
        best_weight = float(weight)

plain_hybrid_test = best_weight * ridge_test + (1 - best_weight) * boost_test
print("Chosen Ridge share:", best_weight)
print("Chosen boosting share:", 1 - best_weight)
hand_blend = 0.4 * 0.01 + 0.6 * (-0.005)
print("Hand-worked blend (%):", hand_blend * 100)
''')
example('from catboost import', 'Pooled means learning from rows belonging to several stocks. I calculate errors on calibration dates, find the median error for each date, then find the median of those daily values. Adding this bias is a simple correction.', '''
from catboost import CatBoostRegressor, CatBoostClassifier

cat_reg = CatBoostRegressor(
    iterations=300,
    depth=5,
    learning_rate=0.04,
    loss_function="MAE",
    random_seed=42,
    thread_count=2,
    verbose=False,
    allow_writing_files=False,
)
cat_reg.fit(X_train, y_train)
cat_cal = cat_reg.predict(X_cal)
cat_test = cat_reg.predict(X_test)

calibration["error"] = y_cal.to_numpy() - cat_cal
daily_errors = calibration.groupby("date")["error"].median()
pooled_bias = float(daily_errors.median())
corrected_cat_test = cat_test + pooled_bias

print("Bias correction (percentage points):", round(pooled_bias * 100, 4))
''')
example('nonzero=y_train', 'A classifier answers up or down. The regressor answers how large the return might be. I train two classifiers and take a weighted average of their up probabilities.', '''
# Ignore zero returns when learning up versus down.
nonzero = y_train != 0
training_inputs = X_train[nonzero]
up_answers = y_train[nonzero] > 0

cat_classifier = CatBoostClassifier(
    iterations=300,
    depth=5,
    learning_rate=0.04,
    loss_function="Logloss",
    random_seed=42,
    thread_count=2,
    verbose=False,
    allow_writing_files=False,
)
cat_classifier.fit(training_inputs, up_answers)

logistic = make_pipeline(
    SimpleImputer(strategy="median"),
    StandardScaler(),
    LogisticRegression(C=1.0, max_iter=2000, random_state=42),
)
logistic.fit(training_inputs, up_answers)

# Column 1 contains the probability of the True/up class.
p_cat = cat_classifier.predict_proba(X_test)[:, 1]
p_logistic = logistic.predict_proba(X_test)[:, 1]
p_up = 0.925 * p_cat + 0.075 * p_logistic
print("First blended up probability:", round(float(p_up[0]), 4))
print("This is not a predicted percentage return.")
''')
example('raw=.008', 'I first make a smaller return forecast and add the bias terms. Then I ask how strongly the classifiers support the opposite direction. This example uses one chosen threshold; the real project has the detailed rules below.', '''
raw = 0.008
global_bias = -0.0002
ordinary = -0.0001
recent = -0.0003

stock_bias = 0.25 * ordinary + 0.75 * recent
combined_bias = 0.45 * global_bias + 0.55 * stock_bias
reference = 0.10 * raw + combined_bias

cat_up = 0.30
logistic_up = 0.40
blended_up = 0.925 * cat_up + 0.075 * logistic_up
if reference < 0:
    support = blended_up
else:
    support = 1 - blended_up

example_threshold = 0.625
example_cap = 0.01
reverse = False
if reference != 0:
    if support >= example_threshold and abs(reference) <= example_cap:
        reverse = True

if reverse:
    final_return = -6 * reference
else:
    final_return = reference

print("Reference return (%):", reference * 100)
print("Opposite-direction support:", support)
print("Reverse?", reverse)
print("Final return (%):", final_return * 100)
old_error_weight = 2 ** (-40 / 40)
assert old_error_weight == 0.5
''')
example('# Exact current production reversal', 'This is a small teaching version of the peer reversal decision for two example rows. I check direction, choose a cutoff, check support, then decide whether to reverse. The unchanged production function is kept in the reference section.', '''
references = [0.001, -0.001]
up_probabilities = [0.30, 0.70]
volatility_groups = [1, 1]  # 0=low, 1=middle, 2=high
hot_market_flags = [False, False]
own_moves = [-0.2, 0.3]
peer_moves = [-0.2, 0.3]
final_returns = []

for index in range(len(references)):
    reference = references[index]
    group = volatility_groups[index]
    hot_market = hot_market_flags[index]

    # A negative return would reverse up; a positive return would reverse down.
    if reference < 0:
        opposite_direction = 1
        opposite_support = up_probabilities[index]
    else:
        opposite_direction = -1
        opposite_support = 1 - up_probabilities[index]

    cutoff = 0.0
    if group == 1:
        if opposite_direction > 0:
            cutoff = -0.15
        else:
            cutoff = 0.075
    if group != 1 and not hot_market and opposite_direction < 0:
        cutoff = -0.25
    if group == 1 and not hot_market:
        if opposite_direction > 0:
            cutoff = -0.175
        else:
            cutoff = 0.100

    average_move = (own_moves[index] + peer_moves[index]) / 2
    confirmation = average_move * opposite_direction
    should_flip = False
    if reference != 0:
        if opposite_support >= 0.55 and confirmation > cutoff:
            should_flip = True

    if should_flip:
        final_return = -6 * reference
    else:
        final_return = reference
    final_returns.append(final_return)
    print("Example", index + 1, "flipped:", should_flip, "final return (%):", final_return * 100)

assert np.allclose(final_returns, [-0.006, 0.006])
''')
example('def score_predictions', 'This function repeats the same scoring steps for every prediction. A function is a named piece of code that we can reuse. The learning example promotes a candidate only when both measures improve.', '''
def score_predictions(actual, predicted):
    correct_count = 0
    total_error = 0.0

    for index in range(len(actual)):
        actual_value = actual[index]
        predicted_value = predicted[index]
        error = abs(actual_value - predicted_value)
        total_error = total_error + error

        # np.sign gives -1 for negative, 0 for zero and 1 for positive.
        if np.sign(actual_value) == np.sign(predicted_value):
            correct_count = correct_count + 1

    average_error = total_error / len(actual)
    result = {"correct": correct_count, "mae": average_error}
    return result

actual = [0.01, -0.02, 0.005, -0.004]
active = [0.008, 0.002, 0.001, -0.003]
candidate = [0.009, -0.001, 0.002, -0.004]
active_scores = score_predictions(actual, active)
candidate_scores = score_predictions(actual, candidate)

better_direction = candidate_scores["correct"] > active_scores["correct"]
lower_error = candidate_scores["mae"] < active_scores["mae"]
promote = better_direction and lower_error

print("Active scores:", active_scores)
print("Candidate scores:", candidate_scores)
print("Promote candidate?", promote)
assert promote
print("Only four teaching rows: not enough for the real 20-session learning gate.")
''')
example('print("Worked MAE:', 'I put each model prediction into a list, calculate its scores, and show a table. All models use the same pretend test answers. No-change has no up/down decision, so I leave its direction score blank.', '''
example_errors = [1.5, 0.5, 1.0]
worked_mae = sum(example_errors) / len(example_errors)
print("Hand-worked MAE:", worked_mae, "percentage points")

model_names = [
    "Zero-return baseline", "Ridge", "Histogram boosting",
    "Ridge/boosting teaching blend", "Raw pooled CatBoost",
    "Bias-corrected pooled CatBoost",
]
model_predictions = [
    np.zeros(len(test)), ridge_test, boost_test,
    plain_hybrid_test, cat_test, corrected_cat_test,
]
actual_test_values = y_test.to_numpy()
comparison_rows = []

for index in range(len(model_names)):
    model_name = model_names[index]
    predictions = model_predictions[index]
    scores = score_predictions(actual_test_values, predictions)
    mae_points = scores["mae"] * 100

    if model_name == "Zero-return baseline":
        direction_percent = np.nan
    else:
        direction_percent = scores["correct"] / len(test) * 100

    row = {
        "Model (PRETEND DATA ONLY)": model_name,
        "MAE (pp)": mae_points,
        "Direction (%)": direction_percent,
    }
    comparison_rows.append(row)

comparison = pd.DataFrame(comparison_rows)
comparison = comparison.sort_values("MAE (pp)")
print(comparison.to_string(index=False))

classifier_correct = 0
for index in range(len(test)):
    predicted_up = p_cat[index] >= 0.5
    actual_up = actual_test_values[index] > 0
    if predicted_up == actual_up:
        classifier_correct = classifier_correct + 1
classifier_accuracy = classifier_correct / len(test) * 100
print("Classifier direction accuracy on pretend data:", round(classifier_accuracy, 2))
print("No classifier return MAE is calculated without a return-size rule.")
assert comparison["MAE (pp)"].notna().all()
''')
example('first_close,last_close', 'I compare the last visible price with the first visible price. A positive change gets green, a negative change gets red, and zero gets a neutral color.', '''
first_close = 100.0
last_close = 112.0
change = (last_close / first_close - 1) * 100

if change > 0:
    color = "green"
elif change < 0:
    color = "red"
else:
    color = "neutral"

print("Visible change (%):", round(change, 2))
print("Display color:", color)
assert abs(change - 12) < 0.000001
''')
example('import math\nROLES=', 'This teaching function counts usable positive and negative votes. It returns Neutral if the votes oppose each other. It returns Insufficient evidence if a specialist is missing. The full production function also validates input types and finite numbers.', '''
def simple_consensus(reports):
    expected_roles = ["technical", "fundamental", "sentiment"]
    positive_count = 0
    negative_count = 0

    for role in expected_roles:
        selected_report = None
        for report in reports:
            if report["agent"] == role:
                selected_report = report

        if selected_report is None:
            return "Insufficient evidence"
        if selected_report["status"] != "ok":
            return "Insufficient evidence"
        if selected_report["confidence"] < 0.25:
            return "Insufficient evidence"
        if selected_report["score"] is None:
            return "Insufficient evidence"

        score = selected_report["score"]
        if score >= 0.25:
            positive_count = positive_count + 1
        elif score <= -0.25:
            negative_count = negative_count + 1

    if positive_count >= 2 and negative_count == 0:
        return "Positive"
    if negative_count >= 2 and positive_count == 0:
        return "Negative"
    return "Neutral"


def example_report(role, value):
    return {"agent": role, "status": "ok", "score": value, "confidence": 0.75}

conflicting_reports = [
    example_report("technical", 0.8),
    example_report("fundamental", -0.5),
    example_report("sentiment", 0.4),
]
print("Conflicting evidence:", simple_consensus(conflicting_reports))
assert simple_consensus(conflicting_reports) == "Neutral"
assert simple_consensus(conflicting_reports[:2]) == "Insufficient evidence"

agreeing_reports = [
    example_report("technical", 0.6),
    example_report("fundamental", 0.6),
    example_report("sentiment", 0.6),
]
assert simple_consensus(agreeing_reports) == "Positive"
print("PASS: conflict, missing evidence and agreement")
''')
example('closes=pd.Series', 'I keep track of the highest price reached so far. Drawdown shows how far the current price is below that peak. A move from 110 down to 88 is a 20% decline, even though 88 is only 12% below the original 100.', '''
closes = pd.Series([100.0, 110.0, 88.0, 96.8, 101.64])
returns = closes.pct_change().dropna()

# cummax() keeps the highest price seen so far at each row.
running_peak = closes.cummax()
drawdown = closes / running_peak - 1
maximum_loss = -drawdown.min()

# ddof=1 uses the sample standard deviation.
daily_volatility = returns.std(ddof=1)
annual_volatility = daily_volatility * np.sqrt(252)
worst_day_cutoff = returns.quantile(0.05)
worst_returns = returns[returns <= worst_day_cutoff]
tail_loss = max(0, -worst_returns.mean())

print("Maximum drawdown (%):", round(maximum_loss * 100, 1))
print("Annualized volatility (%):", round(annual_volatility * 100, 1))
print("Tail loss (%):", round(tail_loss * 100, 1))
assert abs(maximum_loss - 0.20) < 0.000001
print("This tiny example is too short for a real investment-risk score.")

plt.figure(figsize=(8, 3))
plt.plot(drawdown.index, drawdown * 100, marker="o")
plt.title("Teaching example: loss below the highest closing price so far")
plt.xlabel("Observation number")
plt.ylabel("Drawdown (%)")
plt.grid(alpha=0.25)
plt.show()
''')
example('holdings=pd.DataFrame', 'Each row represents one holding. I calculate cost, current value and profit before calculating each stock share of the total. The two-stock example is deliberately small.', '''
holdings = pd.DataFrame({
    "stock": ["AAPL", "JNJ"],
    "shares": [10.0, 5.0],
    "average": [100.0, 200.0],
    "close": [120.0, 180.0],
})
holdings["cost"] = holdings["shares"] * holdings["average"]
holdings["value"] = holdings["shares"] * holdings["close"]
holdings["profit_loss"] = holdings["value"] - holdings["cost"]
holdings["return_percent"] = (holdings["value"] / holdings["cost"] - 1) * 100

total_value = holdings["value"].sum()
total_profit = holdings["profit_loss"].sum()
holdings["weight_percent"] = holdings["value"] / total_value * 100

squared_weight_total = 0.0
for weight_percent in holdings["weight_percent"]:
    weight_decimal = weight_percent / 100
    squared_weight_total = squared_weight_total + weight_decimal ** 2
effective_holdings = 1 / squared_weight_total

print(holdings.to_string(index=False))
print("Total value:", total_value)
print("Total profit/loss:", total_profit)
print("Effective holdings:", round(effective_holdings, 3))
assert total_value == 2100
assert abs(holdings["weight_percent"].sum() - 100) < 0.000001
''')
example('old_shares,average_cost', 'A buy changes the average purchase cost because we now own shares bought at different prices. A later sale uses that new average to calculate the example profit. The original share count is left unchanged.', '''
old_shares = 10
average_cost = 100.0
bought_shares = 2
buy_price = 120.0

old_total_cost = old_shares * average_cost
new_purchase_cost = bought_shares * buy_price
new_shares = old_shares + bought_shares
new_average_cost = (old_total_cost + new_purchase_cost) / new_shares

sold_shares = 3
sell_price = 130.0
profit_per_sold_share = sell_price - new_average_cost
realized_profit = sold_shares * profit_per_sold_share
remaining_shares = new_shares - sold_shares

print("Shares after buying:", new_shares)
print("New average cost:", round(new_average_cost, 2))
print("Shares after selling:", remaining_shares)
print("Realized profit before fees/taxes:", round(realized_profit, 2))
assert old_shares == 10
''')
SIMPLE_INTROS = {
    '## 7.': 'Ridge predicts a number by adding up the effects of the inputs. Think of a bill: a starting amount plus several smaller contributions. The penalty stops individual contributions from becoming too large.',
    '## 8.': 'Gradient Boosting builds several small decision trees. Each new tree tries to improve the earlier answer. A tree is a set of simple questions about the input values.',
    '## 9.': 'This hybrid mixes two predictions: Ridge and Gradient Boosting. I try different mixing amounts on calibration data, then use the chosen amount on test data. This is a different model from the CatBoost hybrid.',
    '## 10.': 'Pooled means several stocks share one trained model. A bias correction adjusts a repeated tendency to predict too high or too low. It is calculated from older calibration outcomes, not future test answers.',
    '## 11.': 'A regressor predicts a return number. A classifier predicts up versus down. A 70% up probability does not mean a 70% stock-price increase.',
    '## 12.': 'The CatBoost hybrid uses one model for return size and two models for direction. It makes a small corrected return estimate first. It only reverses that estimate when the direction rules have enough support.',
    '## 13.': 'Peer-confirmed Ridge starts with a Ridge prediction. It also checks the stock and a fixed group of reference stocks. Reversing means changing an up estimate to down, or down to up. The detailed conditions are kept below.',
    '## 14.': 'Self-learning here means checking completed predictions and trying a small error correction. The system waits for new outcomes before accepting a correction. It does not instantly rewrite or retrain everything after a mistake.',
    '## 15.': 'Direction accuracy asks whether the prediction pointed the right way. MAE asks how far the predicted number was from the real number. A trading win asks whether a simulated trade made money after assumed costs. These are three different questions.',
    '## 17.': 'The three specialists look at different evidence. One looks at trading, one at company finances, and one at filed announcements. They can disagree without a software error. The explainer shows their findings and explains the existing voting rule.',
    '## 18.': 'Risk describes how uncertain or painful an investment could be. This project measures past price swings, past losses, trading activity and market sensitivity. Missing information should say Unknown rather than pretend that a stock is safe.',
    '## 19.': 'A portfolio is a collection of holdings. For each holding, I multiply shares by price to find its value. Then I compare current value with purchase cost and calculate its share of the portfolio.',
    '## 20.': 'The simulator answers what would happen to a copy of the holdings after a pretend buy or sell. It does not place an order. The PDF buttons export the analysis and simulation separately.',
}

def markdown_cell(text):
    return {'cell_type': 'markdown', 'metadata': {}, 'source': text.strip().splitlines(True)}


def simplify(cells):
    result = []
    replacements = 0
    for index, cell in enumerate(cells):
        text = ''.join(cell['source'])
        if index == 0:
            text = text.replace('# AI Stock Intelligence Platform — professor walkthrough', '# Stock Intelligence Platform — my step-by-step learning notebook')
            text += '\n\n**Reading order:** read the short explanation, run the small code example, and look at its output. Open the detailed formula or original source only when you want to go deeper. The teaching examples use a beginner-friendly style; the real application still has its original validation and service code.\n'
            cell['source'] = text.splitlines(True)
            result.append(cell)
            result.append(markdown_cell('''
## Before I start: a few Python words
| Word | Simple meaning | Example |
|---|---|---|
| Variable | A name that stores a value | `price = 100` |
| List | Several values in order | `prices = [100, 102, 101]` |
| Table/DataFrame | Rows and named columns | One row per stock/date |
| Loop | Repeat steps | `for price in prices:` |
| Condition | Choose what to do | `if change > 0:` |
| Function | Reusable named steps | `def calculate_error(...):` |
| Comment | A note for the reader; Python skips it | `# Calculate the return` |
| fit | Learn model settings from training examples | `model.fit(X_train, y_train)` |
| predict | Produce answers using the learned settings | `model.predict(X_test)` |
| assert | Check that an expected result is true | `assert total == 2100` |

**Inputs and answers:** `X` means the model inputs. `y` means the answer we want it to learn. Training teaches the model, calibration chooses settings, and testing checks it on later examples.

**Units:** `0.01` as a return means 1%. A prediction of 2% versus an actual 3% has an error of 1 percentage point. It does not mean the stock price changed by one dollar.
'''))
            continue

        if cell['cell_type'] == 'code' and not cell['metadata'].get('cellView'):
            match = None
            for prefix in EXAMPLES:
                if text.startswith(prefix):
                    match = prefix
                    break
            if match is None:
                raise ValueError('Unreviewed teaching cell: ' + text[:80])
            explanation, program = EXAMPLES[match]
            result.append(markdown_cell('**What I do in this cell:** ' + explanation))
            cell['source'] = (program + '\n').splitlines(True)
            cell['execution_count'] = None
            cell['outputs'] = []
            result.append(cell)
            replacements += 1
            if match in ('# Exact current production reversal', 'import math\nROLES='):
                result.append(markdown_cell('<details>\n<summary>Original project code for reference — more advanced</summary>\n\nThis is the original implementation. The teaching cell above is a smaller explanation, not a replacement for the application.\n\n```python\n' + text + '\n```\n\n</details>'))
            continue

        if cell['cell_type'] == 'markdown':
            for prefix, introduction in SIMPLE_INTROS.items():
                if text.startswith(prefix):
                    heading, _, details = text.partition('\n')
                    text = heading + '\n\n' + introduction + '\n\n<details>\n<summary>Formula and project details</summary>\n\n' + details.strip() + '\n\n</details>\n'
                    break
            if text.startswith('### `sp500_ml/'):
                heading, _, details = text.partition('\n')
                text = heading + '\n\n<details>\n<summary>Open the unchanged production source</summary>\n\n' + details.strip() + '\n\n</details>\n'
            cell['source'] = text.splitlines(True)
        result.append(cell)
    assert replacements == 17, replacements
    return result
