# Follow-up to the high-stock-volatility / volatile-SPY upward threshold

Tested 35525 configurations across 21 families. Strict qualifiers: 119. Baseline matched the previous result within 1e-12 MAE and exactly on correct-call counts. Require higher correct calls AND lower MAE in EACH period; then rank by total correct calls and pooled MAE. These are exploratory selections on repeatedly reused dates.

| Method family | Tested | Joint improvements |
|---|---:|---:|
| Fine blend/upward cutoff/sizes | 3024 | 0 |
| Single direction/regime/group cutoff | 2592 | 0 |
| Paired fine direction-cell cutoffs | 2376 | 0 |
| SPY-momentum-specific confidence | 1944 | 0 |
| Stock-momentum-specific confidence | 1296 | 0 |
| Direction-cell probability blend | 1620 | 8 |
| Paired direction-cell probability blend | 3168 | 102 |
| Three-classifier probability blend | 270 | 0 |
| Log-odds blend and cutoff shift | 270 | 0 |
| Group/regime magnitude-cap multiplier | 378 | 0 |
| Up/down reversal-size asymmetry | 225 | 0 |
| Confidence-excess reversal size | 108 | 0 |
| Joint underlying calibration and hybrid | 3374 | 1 |
| Matched calibration correction: stock volatility | 225 | 0 |
| Matched calibration correction: SPY regime | 225 | 0 |
| Matched calibration correction: joint stock/SPY regime | 225 | 0 |
| Three-cell confidence adjustments | 10560 | 0 |
| **Observed-volume confidence** | **1296** | **8** |
| Range-to-volatility confidence | 1296 | 0 |
| Five-peer intraday-breadth confidence | 864 | 0 |
| Fixed probability temperature | 189 | 0 |

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) | Pooled MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Baseline: high/volatile up 50%, 5x reverse, 0.875x keep, 92.5/7.5 blend | 632/1116 | 56.63% | 1.131750 | 821/1512 | 54.30% | 1.088539 | 1.106889 |
| **BEST: high-relative-volume confidence adjustment, 6x reverse, 0.875x keep** | **633/1116** | **56.72%** | **1.131653** | **823/1512** | **54.43%** | **1.087821** | **1.106435** |

## Exact winning rule

Keep p_up = 0.925 * pooled CatBoostClassifier p_up + 0.075 * pooled LogisticRegression(C=1) p_up.
Keep the underlying regression return r = 0.10 * raw CatBoost regression return + 0.50 * G + 0.125 * S + 0.375 * W. Earlier calibration residuals are actual - 0.10 * raw. G is median daily stock-median error, S ordinary stock-median error, and W stock weighted-median error with 40-session half-life.
Stock groups use the stock's pre-calibration training terciles of five-session volatility, flooring volatility at 0.002. SPY is volatile if signal-date 20-session SPY volatility exceeds the median unique training-date value, otherwise calm.
High relative volume means the observed volume_ratio_20d is strictly above that stock's 75th percentile of training volume_ratio_20d values. The feature is current signal-session volume / trailing 20-session average volume - 1. The threshold is learned from training features, not calibration/evaluation outcomes.

| Stock volatility | SPY regime | Relative-volume condition | Upward-reversal confidence | Downward-reversal confidence |
|---|---|---|---:|---:|
| Low | Calm | Any | 62.5% | 62.5% |
| Low | Volatile | Any | 62.5% | 62.5% |
| Middle | Calm | Any | 62.5% | 62.5% |
| Middle | Volatile | Any | 60.0% | 60.0% |
| High | Calm | Any | 57.5% | 55.0% |
| High | Volatile | At or below training 75th percentile | 50.0% | 55.0% |
| High | Volatile | Above training 75th percentile | 52.5% | 57.5% |

The winning label's cell 5 is high stock volatility plus volatile SPY. Its high-volume condition raises BOTH direction cutoffs by 0.025 only in that cell.
Opposite support is p_up for r < 0 and 1-p_up for r > 0. Let C=max(abs(r_calibration)). If r != 0, support meets the applicable cutoff and abs(r) <= C, forecast -6*r. Otherwise forecast 0.875*r. This replaces the prior reversal step; r is the pre-reversal forecast.

| Control / winner | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | No magnitude forecast | 51.46% (778/1512) | No magnitude forecast |
| Zero return | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying policy** | **56.72% (633/1116)** | **1.131653** | **54.43% (823/1512)** | **1.087821** |

Versus baseline: 1 extra correct call earlier, 2 later. MAE reductions approximately 0.000097 and 0.000717 percentage points. The earlier MAE margin is particularly tiny. These reused historical results do not establish significance or improved fresh-date performance.
Earlier 2024-11-06 through 2025-08-08: 1116 forecasts, three walk-forward refits. Later 2025-11-05 through 2026-11-05: 1512 forecasts, fixed-fit replay. Six stocks: AAPL, MSFT, NVDA, JPM, XOM, JNJ. Target: next-session open-to-close return.
Frozen snapshot SHA256: 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. No additional data or ML refits. Some fixed alternatives recomputed corrections on earlier calibration data. These scores do not establish performance across the S&P 500 universe.
Full results: ALL_RESULTS.md / ALL_RESULTS.csv. Best per method: FAMILY_WINNERS.md. Live models and original trained artifacts are unchanged.
