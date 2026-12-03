PRELIMINARY, SUPERSEDED: pool ticker order differed from the application's sorted training order. These rows are preserved for transparency and are not used to choose the final model.

# Corrected pooled CatBoost: matched-period improvement search

Six stocks: AAPL, MSFT, NVDA, JPM, XOM and JNJ. Target: next-session open-to-close return. Earlier: 2024-11-06 to 2025-08-08 (three refitted blocks); later: 2025-11-05 to 2026-11-05 (fixed-fit replay). Earlier counts include flat outcomes, using the same 1116-forecast sample as the recent Ridge research, not the older four-window/non-flat-only CatBoost report.

Baseline: pooled CatBoostRegressor, MAE loss, 300 trees, depth 5, learning rate 0.04, random seed 42. Corrected return = raw return + median of daily median calibration residuals. Original price/market features only: no extra Ridge interaction features. Training targets settle before calibration begins; calibration targets settle before evaluation begins. All variant fitting/calibration uses pre-evaluation data.

These evaluation dates have been examined repeatedly. Selection on these scores is exploratory, not fresh validation. Baseline is refitted on the current immutable data snapshot. The original local and dashboard artifacts are untouched.

Strict winner rule: higher correct count AND lower MAE in EACH period; among qualifiers maximize total correct predictions, then minimize pooled MAE. Each fixed variant is evaluated on the same rows; the validation-tuned-size variant chooses size using calibration MAE only.

Alternative configurations tested: 367. Strict qualifiers: 15.

| Model / change | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: corrected pooled CatBoost | 559/1116 | 50.09% | 1.129460 | 756/1512 | 50.00% | 1.098068 |
| Zero return | 2/1116 | 0.18% | 1.140117 | 4/1512 | 0.26% | 1.092928 |
| Raw pooled CatBoost | 605/1116 | 54.21% | 1.123198 | 751/1512 | 49.67% | 1.098048 |
| Global shrinkage 0.1 | 559/1116 | 50.09% | 1.138114 | 756/1512 | 50.00% | 1.093042 |
| Global shrinkage 0.25 | 559/1116 | 50.09% | 1.135517 | 756/1512 | 50.00% | 1.093247 |
| Global shrinkage 0.5 | 559/1116 | 50.09% | 1.132540 | 756/1512 | 50.00% | 1.094099 |
| Global shrinkage 0.75 | 559/1116 | 50.09% | 1.130469 | 756/1512 | 50.00% | 1.095819 |
| Bias strength 0; size 0.1 | 605/1116 | 54.21% | 1.137441 | 751/1512 | 49.67% | 1.093084 |
| Bias strength 0; size 0.25 | 605/1116 | 54.21% | 1.133787 | 751/1512 | 49.67% | 1.093347 |
| Bias strength 0; size 0.5 | 605/1116 | 54.21% | 1.129290 | 751/1512 | 49.67% | 1.094242 |
| Bias strength 0; size 0.75 | 605/1116 | 54.21% | 1.125813 | 751/1512 | 49.67% | 1.095913 |
| Bias strength 0; size 1 | 605/1116 | 54.21% | 1.123198 | 751/1512 | 49.67% | 1.098048 |
| Bias strength 0.25; size 0.1 | 602/1116 | 53.94% | 1.137604 | 747/1512 | 49.40% | 1.093074 |
| Bias strength 0.25; size 0.25 | 602/1116 | 53.94% | 1.134206 | 747/1512 | 49.40% | 1.093321 |
| Bias strength 0.25; size 0.5 | 602/1116 | 53.94% | 1.129937 | 747/1512 | 49.40% | 1.094206 |
| Bias strength 0.25; size 0.75 | 602/1116 | 53.94% | 1.126555 | 747/1512 | 49.40% | 1.095881 |
| Bias strength 0.25; size 1 | 602/1116 | 53.94% | 1.123980 | 747/1512 | 49.40% | 1.098030 |
| Bias strength 0.5; size 0.1 | 590/1116 | 52.87% | 1.137770 | 754/1512 | 49.87% | 1.093063 |
| Bias strength 0.5; size 0.25 | 590/1116 | 52.87% | 1.134631 | 754/1512 | 49.87% | 1.093296 |
| Bias strength 0.5; size 0.5 | 590/1116 | 52.87% | 1.130653 | 754/1512 | 49.87% | 1.094169 |
| Bias strength 0.5; size 0.75 | 590/1116 | 52.87% | 1.127620 | 754/1512 | 49.87% | 1.095855 |
| Bias strength 0.5; size 1 | 590/1116 | 52.87% | 1.125318 | 754/1512 | 49.87% | 1.098028 |
| Bias strength 0.75; size 0.1 | 565/1116 | 50.63% | 1.137941 | 753/1512 | 49.80% | 1.093052 |
| Bias strength 0.75; size 0.25 | 565/1116 | 50.63% | 1.135070 | 753/1512 | 49.80% | 1.093271 |
| Bias strength 0.75; size 0.5 | 565/1116 | 50.63% | 1.131507 | 753/1512 | 49.80% | 1.094133 |
| Bias strength 0.75; size 0.75 | 565/1116 | 50.63% | 1.128855 | 753/1512 | 49.80% | 1.095835 |
| Bias strength 0.75; size 1 | 565/1116 | 50.63% | 1.127103 | 753/1512 | 49.80% | 1.098042 |
| Bias strength 1.25; size 0.1 | 558/1116 | 50.00% | 1.138287 | 756/1512 | 50.00% | 1.093031 |
| Bias strength 1.25; size 0.25 | 558/1116 | 50.00% | 1.136013 | 756/1512 | 50.00% | 1.093223 |
| Bias strength 1.25; size 0.5 | 558/1116 | 50.00% | 1.133716 | 756/1512 | 50.00% | 1.094065 |
| Bias strength 1.25; size 0.75 | 558/1116 | 50.00% | 1.132414 | 756/1512 | 50.00% | 1.095804 |
| Bias strength 1.25; size 1 | 558/1116 | 50.00% | 1.132175 | 756/1512 | 50.00% | 1.098105 |
| Bias strength 1.5; size 0.1 | 556/1116 | 49.82% | 1.138462 | 756/1512 | 50.00% | 1.093020 |
| Bias strength 1.5; size 0.25 | 556/1116 | 49.82% | 1.136557 | 756/1512 | 50.00% | 1.093199 |
| Bias strength 1.5; size 0.5 | 556/1116 | 49.82% | 1.134995 | 756/1512 | 50.00% | 1.094032 |
| Bias strength 1.5; size 0.75 | 556/1116 | 49.82% | 1.134579 | 756/1512 | 50.00% | 1.095792 |
| Bias strength 1.5; size 1 | 556/1116 | 49.82% | 1.135448 | 756/1512 | 50.00% | 1.098148 |
| Bias strength 2; size 0.1 | 551/1116 | 49.37% | 1.138840 | 768/1512 | 50.79% | 1.092999 |
| Bias strength 2; size 0.25 | 551/1116 | 49.37% | 1.137742 | 768/1512 | 50.79% | 1.093153 |
| Bias strength 2; size 0.5 | 551/1116 | 49.37% | 1.137845 | 768/1512 | 50.79% | 1.093976 |
| Bias strength 2; size 0.75 | 551/1116 | 49.37% | 1.139707 | 768/1512 | 50.79% | 1.095800 |
| Bias strength 2; size 1 | 551/1116 | 49.37% | 1.143413 | 768/1512 | 50.79% | 1.098235 |
| Stock-median bias share 0.25; size 0.1 | 579/1116 | 51.88% | 1.137974 | 778/1512 | 51.46% | 1.092810 |
| Stock-median bias share 0.25; size 0.25 | 579/1116 | 51.88% | 1.135167 | 778/1512 | 51.46% | 1.092652 |
| Stock-median bias share 0.25; size 0.5 | 579/1116 | 51.88% | 1.131847 | 778/1512 | 51.46% | 1.092967 |
| Stock-median bias share 0.25; size 0.75 | 579/1116 | 51.88% | 1.129484 | 778/1512 | 51.46% | 1.094288 |
| Stock-median bias share 0.25; size 1 | 579/1116 | 51.88% | 1.128151 | 778/1512 | 51.46% | 1.096243 |
| Stock-median bias share 0.5; size 0.1 | 589/1116 | 52.78% | 1.137845 | 780/1512 | 51.59% | 1.092584 |
| Stock-median bias share 0.5; size 0.25 | 589/1116 | 52.78% | 1.134876 | 780/1512 | 51.59% | 1.092135 |
| Stock-median bias share 0.5; size 0.5 | 589/1116 | 52.78% | 1.131511 | 780/1512 | 51.59% | 1.092158 |
| Stock-median bias share 0.5; size 0.75 | 589/1116 | 52.78% | 1.129364 | 780/1512 | 51.59% | 1.093247 |
| Stock-median bias share 0.5; size 1 | 589/1116 | 52.78% | 1.128190 | 780/1512 | 51.59% | 1.095283 |
| Stock-median bias share 0.75; size 0.1 | 580/1116 | 51.97% | 1.137737 | 796/1512 | 52.65% | 1.092366 |
| Stock-median bias share 0.75; size 0.25 | 580/1116 | 51.97% | 1.134657 | 796/1512 | 52.65% | 1.091643 |
| Stock-median bias share 0.75; size 0.5 | 580/1116 | 51.97% | 1.131515 | 796/1512 | 52.65% | 1.091571 |
| Stock-median bias share 0.75; size 0.75 | 580/1116 | 51.97% | 1.129922 | 796/1512 | 52.65% | 1.092785 |
| **Stock-median bias share 0.75; size 1** | **580/1116** | **51.97%** | **1.129400** | **796/1512** | **52.65%** | **1.095553** |
| Stock-median bias share 1; size 0.1 | 579/1116 | 51.88% | 1.137640 | 782/1512 | 51.72% | 1.092150 |
| Stock-median bias share 1; size 0.25 | 579/1116 | 51.88% | 1.134541 | 782/1512 | 51.72% | 1.091251 |
| Stock-median bias share 1; size 0.5 | 579/1116 | 51.88% | 1.131766 | 782/1512 | 51.72% | 1.091223 |
| Stock-median bias share 1; size 0.75 | 579/1116 | 51.88% | 1.130969 | 782/1512 | 51.72% | 1.092948 |
| Stock-median bias share 1; size 1 | 579/1116 | 51.88% | 1.131797 | 782/1512 | 51.72% | 1.096896 |
| Mean-bias share 0.25; size 0.1 | 567/1116 | 50.81% | 1.138001 | 745/1512 | 49.27% | 1.093076 |
| Mean-bias share 0.25; size 0.25 | 567/1116 | 50.81% | 1.135233 | 745/1512 | 49.27% | 1.093326 |
| Mean-bias share 0.25; size 0.5 | 567/1116 | 50.81% | 1.131781 | 745/1512 | 49.27% | 1.094212 |
| Mean-bias share 0.25; size 0.75 | 567/1116 | 50.81% | 1.129202 | 745/1512 | 49.27% | 1.095886 |
| Mean-bias share 0.25; size 1 | 567/1116 | 50.81% | 1.127579 | 745/1512 | 49.27% | 1.098032 |
| Mean-bias share 0.5; size 0.1 | 577/1116 | 51.70% | 1.137890 | 753/1512 | 49.80% | 1.093109 |
| Mean-bias share 0.5; size 0.25 | 577/1116 | 51.70% | 1.134952 | 753/1512 | 49.80% | 1.093406 |
| Mean-bias share 0.5; size 0.5 | 577/1116 | 51.70% | 1.131198 | 753/1512 | 49.80% | 1.094340 |
| Mean-bias share 0.5; size 0.75 | 577/1116 | 51.70% | 1.128250 | 753/1512 | 49.80% | 1.095997 |
| Mean-bias share 0.5; size 1 | 577/1116 | 51.70% | 1.126207 | 753/1512 | 49.80% | 1.098129 |
| Mean-bias share 0.75; size 0.1 | 595/1116 | 53.32% | 1.137785 | 765/1512 | 50.60% | 1.093143 |
| Mean-bias share 0.75; size 0.25 | 595/1116 | 53.32% | 1.134685 | 765/1512 | 50.60% | 1.093487 |
| Mean-bias share 0.75; size 0.5 | 595/1116 | 53.32% | 1.130689 | 765/1512 | 50.60% | 1.094493 |
| Mean-bias share 0.75; size 0.75 | 595/1116 | 53.32% | 1.127433 | 765/1512 | 50.60% | 1.096136 |
| Mean-bias share 0.75; size 1 | 595/1116 | 53.32% | 1.125184 | 765/1512 | 50.60% | 1.098319 |
| Mean-bias share 1; size 0.1 | 597/1116 | 53.49% | 1.137684 | 761/1512 | 50.33% | 1.093177 |
| Mean-bias share 1; size 0.25 | 597/1116 | 53.49% | 1.134428 | 761/1512 | 50.33% | 1.093569 |
| Mean-bias share 1; size 0.5 | 597/1116 | 53.49% | 1.130233 | 761/1512 | 50.33% | 1.094654 |
| Mean-bias share 1; size 0.75 | 597/1116 | 53.49% | 1.126882 | 761/1512 | 50.33% | 1.096345 |
| Mean-bias share 1; size 1 | 597/1116 | 53.49% | 1.124555 | 761/1512 | 50.33% | 1.098584 |
| SPY-regime bias share 0.25; size 0.1 | 564/1116 | 50.54% | 1.137995 | 759/1512 | 50.20% | 1.093086 |
| Stock/SPY-regime bias share 0.25; size 0.1 | 596/1116 | 53.41% | 1.137733 | 766/1512 | 50.66% | 1.092814 |
| SPY-regime bias share 0.25; size 0.25 | 564/1116 | 50.54% | 1.135199 | 759/1512 | 50.20% | 1.093353 |
| Stock/SPY-regime bias share 0.25; size 0.25 | 596/1116 | 53.41% | 1.134698 | 766/1512 | 50.66% | 1.092672 |
| SPY-regime bias share 0.25; size 0.5 | 564/1116 | 50.54% | 1.131978 | 759/1512 | 50.20% | 1.094198 |
| Stock/SPY-regime bias share 0.25; size 0.5 | 596/1116 | 53.41% | 1.131032 | 766/1512 | 50.66% | 1.092995 |
| SPY-regime bias share 0.25; size 0.75 | 564/1116 | 50.54% | 1.129685 | 759/1512 | 50.20% | 1.095942 |
| Stock/SPY-regime bias share 0.25; size 0.75 | 596/1116 | 53.41% | 1.128474 | 766/1512 | 50.66% | 1.094294 |
| SPY-regime bias share 0.25; size 1 | 564/1116 | 50.54% | 1.128323 | 759/1512 | 50.20% | 1.098268 |
| Stock/SPY-regime bias share 0.25; size 1 | 596/1116 | 53.41% | 1.127187 | 766/1512 | 50.66% | 1.096061 |
| SPY-regime bias share 0.5; size 0.1 | 571/1116 | 51.16% | 1.137877 | 768/1512 | 50.79% | 1.093167 |
| Stock/SPY-regime bias share 0.5; size 0.1 | 596/1116 | 53.41% | 1.137395 | 767/1512 | 50.73% | 1.092601 |
| SPY-regime bias share 0.5; size 0.25 | 571/1116 | 51.16% | 1.134897 | 768/1512 | 50.79% | 1.093576 |
| Stock/SPY-regime bias share 0.5; size 0.25 | 596/1116 | 53.41% | 1.134038 | 767/1512 | 50.73% | 1.092185 |
| SPY-regime bias share 0.5; size 0.5 | 571/1116 | 51.16% | 1.131451 | 768/1512 | 50.79% | 1.094816 |
| Stock/SPY-regime bias share 0.5; size 0.5 | 596/1116 | 53.41% | 1.130477 | 767/1512 | 50.73% | 1.092294 |
| SPY-regime bias share 0.5; size 0.75 | 571/1116 | 51.16% | 1.128962 | 768/1512 | 50.79% | 1.097189 |
| Stock/SPY-regime bias share 0.5; size 0.75 | 596/1116 | 53.41% | 1.128841 | 767/1512 | 50.73% | 1.093484 |
| SPY-regime bias share 0.5; size 1 | 571/1116 | 51.16% | 1.127332 | 768/1512 | 50.79% | 1.100317 |
| Stock/SPY-regime bias share 0.5; size 1 | 596/1116 | 53.41% | 1.130630 | 767/1512 | 50.73% | 1.095377 |
| SPY-regime bias share 0.75; size 0.1 | 566/1116 | 50.72% | 1.137758 | 765/1512 | 50.60% | 1.093260 |
| Stock/SPY-regime bias share 0.75; size 0.1 | 595/1116 | 53.32% | 1.137088 | 769/1512 | 50.86% | 1.092391 |
| SPY-regime bias share 0.75; size 0.25 | 566/1116 | 50.72% | 1.134609 | 765/1512 | 50.60% | 1.093923 |
| Stock/SPY-regime bias share 0.75; size 0.25 | 595/1116 | 53.32% | 1.133619 | 769/1512 | 50.86% | 1.091762 |
| SPY-regime bias share 0.75; size 0.5 | 566/1116 | 50.72% | 1.130957 | 765/1512 | 50.60% | 1.096002 |
| Stock/SPY-regime bias share 0.75; size 0.5 | 595/1116 | 53.32% | 1.131268 | 769/1512 | 50.86% | 1.091949 |
| SPY-regime bias share 0.75; size 0.75 | 566/1116 | 50.72% | 1.128314 | 765/1512 | 50.60% | 1.099608 |
| Stock/SPY-regime bias share 0.75; size 0.75 | 595/1116 | 53.32% | 1.133777 | 769/1512 | 50.86% | 1.093358 |
| SPY-regime bias share 0.75; size 1 | 566/1116 | 50.72% | 1.126521 | 765/1512 | 50.60% | 1.104519 |
| Stock/SPY-regime bias share 0.75; size 1 | 595/1116 | 53.32% | 1.140926 | 769/1512 | 50.86% | 1.096199 |
| SPY-regime bias share 1; size 0.1 | 564/1116 | 50.54% | 1.137640 | 757/1512 | 50.07% | 1.093361 |
| Stock/SPY-regime bias share 1; size 0.1 | 586/1116 | 52.51% | 1.136813 | 761/1512 | 50.33% | 1.092195 |
| SPY-regime bias share 1; size 0.25 | 564/1116 | 50.54% | 1.134344 | 757/1512 | 50.07% | 1.094452 |
| Stock/SPY-regime bias share 1; size 0.25 | 586/1116 | 52.51% | 1.133493 | 761/1512 | 50.33% | 1.091425 |
| SPY-regime bias share 1; size 0.5 | 564/1116 | 50.54% | 1.130511 | 757/1512 | 50.07% | 1.097648 |
| Stock/SPY-regime bias share 1; size 0.5 | 586/1116 | 52.51% | 1.134218 | 761/1512 | 50.33% | 1.091846 |
| SPY-regime bias share 1; size 0.75 | 564/1116 | 50.54% | 1.127758 | 757/1512 | 50.07% | 1.103184 |
| Stock/SPY-regime bias share 1; size 0.75 | 586/1116 | 52.51% | 1.142408 | 761/1512 | 50.33% | 1.094191 |
| SPY-regime bias share 1; size 1 | 564/1116 | 50.54% | 1.125869 | 757/1512 | 50.07% | 1.110521 |
| Stock/SPY-regime bias share 1; size 1 | 586/1116 | 52.51% | 1.155373 | 761/1512 | 50.33% | 1.098647 |
| Recent 5d bias share 0.25; size 0.1 | 576/1116 | 51.61% | 1.137573 | 735/1512 | 48.61% | 1.093396 |
| Recent 5d bias share 0.25; size 0.25 | 576/1116 | 51.61% | 1.134368 | 735/1512 | 48.61% | 1.094124 |
| Recent 5d bias share 0.25; size 0.5 | 576/1116 | 51.61% | 1.131243 | 735/1512 | 48.61% | 1.096001 |
| Recent 5d bias share 0.25; size 0.75 | 576/1116 | 51.61% | 1.129848 | 735/1512 | 48.61% | 1.098608 |
| Recent 5d bias share 0.25; size 1 | 576/1116 | 51.61% | 1.129462 | 735/1512 | 48.61% | 1.101703 |
| Recent 5d bias share 0.5; size 0.1 | 580/1116 | 51.97% | 1.137094 | 719/1512 | 47.55% | 1.093831 |
| Recent 5d bias share 0.5; size 0.25 | 580/1116 | 51.97% | 1.133875 | 719/1512 | 47.55% | 1.095484 |
| Recent 5d bias share 0.5; size 0.5 | 580/1116 | 51.97% | 1.132240 | 719/1512 | 47.55% | 1.100084 |
| Recent 5d bias share 0.5; size 0.75 | 580/1116 | 51.97% | 1.133242 | 719/1512 | 47.55% | 1.106046 |
| Recent 5d bias share 0.5; size 1 | 580/1116 | 51.97% | 1.137021 | 719/1512 | 47.55% | 1.113609 |
| Recent 5d bias share 0.75; size 0.1 | 567/1116 | 50.81% | 1.136682 | 727/1512 | 48.08% | 1.094309 |
| Recent 5d bias share 0.75; size 0.25 | 567/1116 | 50.81% | 1.134158 | 727/1512 | 48.08% | 1.097565 |
| Recent 5d bias share 0.75; size 0.5 | 567/1116 | 50.81% | 1.135230 | 727/1512 | 48.08% | 1.105974 |
| Recent 5d bias share 0.75; size 0.75 | 567/1116 | 50.81% | 1.141263 | 727/1512 | 48.08% | 1.117559 |
| Recent 5d bias share 0.75; size 1 | 567/1116 | 50.81% | 1.153598 | 727/1512 | 48.08% | 1.133565 |
| Recent 5d bias share 1; size 0.1 | 564/1116 | 50.54% | 1.136386 | 734/1512 | 48.54% | 1.094853 |
| Recent 5d bias share 1; size 0.25 | 564/1116 | 50.54% | 1.135005 | 734/1512 | 48.54% | 1.100166 |
| Recent 5d bias share 1; size 0.5 | 564/1116 | 50.54% | 1.140021 | 734/1512 | 48.54% | 1.113629 |
| Recent 5d bias share 1; size 0.75 | 564/1116 | 50.54% | 1.154728 | 734/1512 | 48.54% | 1.134463 |
| Recent 5d bias share 1; size 1 | 564/1116 | 50.54% | 1.177514 | 734/1512 | 48.54% | 1.163376 |
| Recent 10d bias share 0.25; size 0.1 | 573/1116 | 51.34% | 1.137678 | 750/1512 | 49.60% | 1.093227 |
| Recent 10d bias share 0.25; size 0.25 | 573/1116 | 51.34% | 1.134518 | 750/1512 | 49.60% | 1.093701 |
| Recent 10d bias share 0.25; size 0.5 | 573/1116 | 51.34% | 1.131104 | 750/1512 | 49.60% | 1.094931 |
| Recent 10d bias share 0.25; size 0.75 | 573/1116 | 51.34% | 1.128937 | 750/1512 | 49.60% | 1.096744 |
| Recent 10d bias share 0.25; size 1 | 573/1116 | 51.34% | 1.127703 | 750/1512 | 49.60% | 1.099126 |
| Recent 10d bias share 0.5; size 0.1 | 590/1116 | 52.87% | 1.137267 | 726/1512 | 48.02% | 1.093442 |
| Recent 10d bias share 0.5; size 0.25 | 590/1116 | 52.87% | 1.133793 | 726/1512 | 48.02% | 1.094240 |
| Recent 10d bias share 0.5; size 0.5 | 590/1116 | 52.87% | 1.130591 | 726/1512 | 48.02% | 1.096331 |
| Recent 10d bias share 0.5; size 0.75 | 590/1116 | 52.87% | 1.129405 | 726/1512 | 48.02% | 1.099196 |
| Recent 10d bias share 0.5; size 1 | 590/1116 | 52.87% | 1.129440 | 726/1512 | 48.02% | 1.102603 |
| Recent 10d bias share 0.75; size 0.1 | 580/1116 | 51.97% | 1.136889 | 708/1512 | 46.83% | 1.093683 |
| Recent 10d bias share 0.75; size 0.25 | 580/1116 | 51.97% | 1.133388 | 708/1512 | 46.83% | 1.094938 |
| Recent 10d bias share 0.75; size 0.5 | 580/1116 | 51.97% | 1.131233 | 708/1512 | 46.83% | 1.098515 |
| Recent 10d bias share 0.75; size 0.75 | 580/1116 | 51.97% | 1.131796 | 708/1512 | 46.83% | 1.103084 |
| Recent 10d bias share 0.75; size 1 | 580/1116 | 51.97% | 1.135258 | 708/1512 | 46.83% | 1.108787 |
| Recent 10d bias share 1; size 0.1 | 579/1116 | 51.88% | 1.136531 | 724/1512 | 47.88% | 1.093928 |
| Recent 10d bias share 1; size 0.25 | 579/1116 | 51.88% | 1.133376 | 724/1512 | 47.88% | 1.095892 |
| Recent 10d bias share 1; size 0.5 | 579/1116 | 51.88% | 1.132878 | 724/1512 | 47.88% | 1.101198 |
| Recent 10d bias share 1; size 0.75 | 579/1116 | 51.88% | 1.136359 | 724/1512 | 47.88% | 1.108226 |
| Recent 10d bias share 1; size 1 | 579/1116 | 51.88% | 1.145211 | 724/1512 | 47.88% | 1.117159 |
| Recent 20d bias share 0.25; size 0.1 | 575/1116 | 51.52% | 1.137886 | 750/1512 | 49.60% | 1.093227 |
| Recent 20d bias share 0.25; size 0.25 | 575/1116 | 51.52% | 1.134935 | 750/1512 | 49.60% | 1.093701 |
| Recent 20d bias share 0.25; size 0.5 | 575/1116 | 51.52% | 1.131713 | 750/1512 | 49.60% | 1.094931 |
| Recent 20d bias share 0.25; size 0.75 | 575/1116 | 51.52% | 1.129455 | 750/1512 | 49.60% | 1.096744 |
| Recent 20d bias share 0.25; size 1 | 575/1116 | 51.52% | 1.127949 | 750/1512 | 49.60% | 1.099126 |
| Recent 20d bias share 0.5; size 0.1 | 572/1116 | 51.25% | 1.137661 | 726/1512 | 48.02% | 1.093442 |
| Recent 20d bias share 0.5; size 0.25 | 572/1116 | 51.25% | 1.134457 | 726/1512 | 48.02% | 1.094240 |
| Recent 20d bias share 0.5; size 0.5 | 572/1116 | 51.25% | 1.131015 | 726/1512 | 48.02% | 1.096331 |
| Recent 20d bias share 0.5; size 0.75 | 572/1116 | 51.25% | 1.128679 | 726/1512 | 48.02% | 1.099196 |
| Recent 20d bias share 0.5; size 1 | 572/1116 | 51.25% | 1.127109 | 726/1512 | 48.02% | 1.102603 |
| Recent 20d bias share 0.75; size 0.1 | 578/1116 | 51.79% | 1.137444 | 708/1512 | 46.83% | 1.093683 |
| Recent 20d bias share 0.75; size 0.25 | 578/1116 | 51.79% | 1.134053 | 708/1512 | 46.83% | 1.094938 |
| Recent 20d bias share 0.75; size 0.5 | 578/1116 | 51.79% | 1.130457 | 708/1512 | 46.83% | 1.098515 |
| Recent 20d bias share 0.75; size 0.75 | 578/1116 | 51.79% | 1.128282 | 708/1512 | 46.83% | 1.103084 |
| Recent 20d bias share 0.75; size 1 | 578/1116 | 51.79% | 1.127125 | 708/1512 | 46.83% | 1.108787 |
| Recent 20d bias share 1; size 0.1 | 584/1116 | 52.33% | 1.137228 | 724/1512 | 47.88% | 1.093928 |
| Recent 20d bias share 1; size 0.25 | 584/1116 | 52.33% | 1.133680 | 724/1512 | 47.88% | 1.095892 |
| Recent 20d bias share 1; size 0.5 | 584/1116 | 52.33% | 1.130153 | 724/1512 | 47.88% | 1.101198 |
| Recent 20d bias share 1; size 0.75 | 584/1116 | 52.33% | 1.128426 | 724/1512 | 47.88% | 1.108226 |
| Recent 20d bias share 1; size 1 | 584/1116 | 52.33% | 1.128148 | 724/1512 | 47.88% | 1.117159 |
| Recent 40d bias share 0.25; size 0.1 | 561/1116 | 50.27% | 1.138008 | 754/1512 | 49.87% | 1.093048 |
| Recent 40d bias share 0.25; size 0.25 | 561/1116 | 50.27% | 1.135252 | 754/1512 | 49.87% | 1.093260 |
| Recent 40d bias share 0.25; size 0.5 | 561/1116 | 50.27% | 1.131858 | 754/1512 | 49.87% | 1.094118 |
| Recent 40d bias share 0.25; size 0.75 | 561/1116 | 50.27% | 1.129306 | 754/1512 | 49.87% | 1.095827 |
| Recent 40d bias share 0.25; size 1 | 561/1116 | 50.27% | 1.127763 | 754/1512 | 49.87% | 1.098053 |
| Recent 40d bias share 0.5; size 0.1 | 579/1116 | 51.88% | 1.137905 | 753/1512 | 49.80% | 1.093053 |
| Recent 40d bias share 0.5; size 0.25 | 579/1116 | 51.88% | 1.134993 | 753/1512 | 49.80% | 1.093274 |
| Recent 40d bias share 0.5; size 0.5 | 579/1116 | 51.88% | 1.131343 | 753/1512 | 49.80% | 1.094137 |
| Recent 40d bias share 0.5; size 0.75 | 579/1116 | 51.88% | 1.128454 | 753/1512 | 49.80% | 1.095837 |
| Recent 40d bias share 0.5; size 1 | 579/1116 | 51.88% | 1.126520 | 753/1512 | 49.80% | 1.098040 |
| Recent 40d bias share 0.75; size 0.1 | 593/1116 | 53.14% | 1.137807 | 756/1512 | 50.00% | 1.093059 |
| Recent 40d bias share 0.75; size 0.25 | 593/1116 | 53.14% | 1.134747 | 756/1512 | 50.00% | 1.093287 |
| Recent 40d bias share 0.75; size 0.5 | 593/1116 | 53.14% | 1.130905 | 756/1512 | 50.00% | 1.094157 |
| Recent 40d bias share 0.75; size 0.75 | 593/1116 | 53.14% | 1.127737 | 756/1512 | 50.00% | 1.095848 |
| Recent 40d bias share 0.75; size 1 | 593/1116 | 53.14% | 1.125611 | 756/1512 | 50.00% | 1.098030 |
| Recent 40d bias share 1; size 0.1 | 592/1116 | 53.05% | 1.137713 | 754/1512 | 49.87% | 1.093065 |
| Recent 40d bias share 1; size 0.25 | 592/1116 | 53.05% | 1.134509 | 754/1512 | 49.87% | 1.093301 |
| Recent 40d bias share 1; size 0.5 | 592/1116 | 53.05% | 1.130509 | 754/1512 | 49.87% | 1.094177 |
| Recent 40d bias share 1; size 0.75 | 592/1116 | 53.05% | 1.127258 | 754/1512 | 49.87% | 1.095860 |
| Recent 40d bias share 1; size 1 | 592/1116 | 53.05% | 1.125077 | 754/1512 | 49.87% | 1.098027 |
| Weighted-median bias half-life 10; share 0.5; size 0.1 | 570/1116 | 51.08% | 1.137916 | 733/1512 | 48.48% | 1.093346 |
| Weighted-median bias half-life 10; share 0.5; size 0.25 | 570/1116 | 51.08% | 1.135046 | 733/1512 | 48.48% | 1.094003 |
| Weighted-median bias half-life 10; share 0.5; size 0.5 | 570/1116 | 51.08% | 1.131991 | 733/1512 | 48.48% | 1.095668 |
| Weighted-median bias half-life 10; share 0.5; size 0.75 | 570/1116 | 51.08% | 1.130072 | 733/1512 | 48.48% | 1.097994 |
| Weighted-median bias half-life 10; share 0.5; size 1 | 570/1116 | 51.08% | 1.129037 | 733/1512 | 48.48% | 1.100830 |
| Weighted-median bias half-life 10; share 1; size 0.1 | 569/1116 | 50.99% | 1.137720 | 708/1512 | 46.83% | 1.093722 |
| Weighted-median bias half-life 10; share 1; size 0.25 | 569/1116 | 50.99% | 1.134678 | 708/1512 | 46.83% | 1.095073 |
| Weighted-median bias half-life 10; share 1; size 0.5 | 569/1116 | 50.99% | 1.131758 | 708/1512 | 46.83% | 1.098909 |
| Weighted-median bias half-life 10; share 1; size 0.75 | 569/1116 | 50.99% | 1.130516 | 708/1512 | 46.83% | 1.103821 |
| Weighted-median bias half-life 10; share 1; size 1 | 569/1116 | 50.99% | 1.130026 | 708/1512 | 46.83% | 1.109982 |
| Weighted-median bias half-life 20; share 0.5; size 0.1 | 574/1116 | 51.43% | 1.137976 | 761/1512 | 50.33% | 1.093123 |
| Weighted-median bias half-life 20; share 0.5; size 0.25 | 574/1116 | 51.43% | 1.135156 | 761/1512 | 50.33% | 1.093439 |
| Weighted-median bias half-life 20; share 0.5; size 0.5 | 574/1116 | 51.43% | 1.132033 | 761/1512 | 50.33% | 1.094402 |
| Weighted-median bias half-life 20; share 0.5; size 0.75 | 574/1116 | 51.43% | 1.129819 | 761/1512 | 50.33% | 1.096045 |
| Weighted-median bias half-life 20; share 0.5; size 1 | 574/1116 | 51.43% | 1.128476 | 761/1512 | 50.33% | 1.098193 |
| Weighted-median bias half-life 20; share 1; size 0.1 | 572/1116 | 51.25% | 1.137838 | 757/1512 | 50.07% | 1.093205 |
| Weighted-median bias half-life 20; share 1; size 0.25 | 572/1116 | 51.25% | 1.134833 | 757/1512 | 50.07% | 1.093642 |
| Weighted-median bias half-life 20; share 1; size 0.5 | 572/1116 | 51.25% | 1.131549 | 757/1512 | 50.07% | 1.094806 |
| Weighted-median bias half-life 20; share 1; size 0.75 | 572/1116 | 51.25% | 1.129281 | 757/1512 | 50.07% | 1.096553 |
| Weighted-median bias half-life 20; share 1; size 1 | 572/1116 | 51.25% | 1.127755 | 757/1512 | 50.07% | 1.098878 |
| Weighted-median bias half-life 40; share 0.5; size 0.1 | 565/1116 | 50.63% | 1.138081 | 759/1512 | 50.20% | 1.093044 |
| Weighted-median bias half-life 40; share 0.5; size 0.25 | 565/1116 | 50.63% | 1.135428 | 759/1512 | 50.20% | 1.093252 |
| Weighted-median bias half-life 40; share 0.5; size 0.5 | 565/1116 | 50.63% | 1.132425 | 759/1512 | 50.20% | 1.094106 |
| Weighted-median bias half-life 40; share 0.5; size 0.75 | 565/1116 | 50.63% | 1.130319 | 759/1512 | 50.20% | 1.095822 |
| Weighted-median bias half-life 40; share 0.5; size 1 | 565/1116 | 50.63% | 1.129242 | 759/1512 | 50.20% | 1.098062 |
| Weighted-median bias half-life 40; share 1; size 0.1 | 567/1116 | 50.81% | 1.138048 | 757/1512 | 50.07% | 1.093046 |
| Weighted-median bias half-life 40; share 1; size 0.25 | 567/1116 | 50.81% | 1.135343 | 757/1512 | 50.07% | 1.093257 |
| Weighted-median bias half-life 40; share 1; size 0.5 | 567/1116 | 50.81% | 1.132311 | 757/1512 | 50.07% | 1.094112 |
| Weighted-median bias half-life 40; share 1; size 0.75 | 567/1116 | 50.81% | 1.130187 | 757/1512 | 50.07% | 1.095824 |
| Weighted-median bias half-life 40; share 1; size 1 | 567/1116 | 50.81% | 1.129033 | 757/1512 | 50.07% | 1.098057 |
| Weighted-median bias half-life 80; share 0.5; size 0.1 | 560/1116 | 50.18% | 1.138116 | 759/1512 | 50.20% | 1.093044 |
| Weighted-median bias half-life 80; share 0.5; size 0.25 | 560/1116 | 50.18% | 1.135524 | 759/1512 | 50.20% | 1.093252 |
| Weighted-median bias half-life 80; share 0.5; size 0.5 | 560/1116 | 50.18% | 1.132564 | 759/1512 | 50.20% | 1.094106 |
| Weighted-median bias half-life 80; share 0.5; size 0.75 | 560/1116 | 50.18% | 1.130502 | 759/1512 | 50.20% | 1.095822 |
| Weighted-median bias half-life 80; share 0.5; size 1 | 560/1116 | 50.18% | 1.129516 | 759/1512 | 50.20% | 1.098062 |
| Weighted-median bias half-life 80; share 1; size 0.1 | 560/1116 | 50.18% | 1.138119 | 757/1512 | 50.07% | 1.093046 |
| Weighted-median bias half-life 80; share 1; size 0.25 | 560/1116 | 50.18% | 1.135532 | 757/1512 | 50.07% | 1.093257 |
| Weighted-median bias half-life 80; share 1; size 0.5 | 560/1116 | 50.18% | 1.132587 | 757/1512 | 50.07% | 1.094112 |
| Weighted-median bias half-life 80; share 1; size 0.75 | 560/1116 | 50.18% | 1.130539 | 757/1512 | 50.07% | 1.095824 |
| Weighted-median bias half-life 80; share 1; size 1 | 560/1116 | 50.18% | 1.129574 | 757/1512 | 50.07% | 1.098057 |
| Validation-tuned global shrinkage | 559/1116 | 50.09% | 1.147833 | 756/1512 | 50.00% | 1.094099 |
| Affine slope 0.1 with calibrated intercept | 613/1116 | 54.93% | 1.136155 | 778/1512 | 51.46% | 1.092515 |
| Affine slope 0.25 with calibrated intercept | 594/1116 | 53.23% | 1.133638 | 782/1512 | 51.72% | 1.092942 |
| Affine slope 0.5 with calibrated intercept | 562/1116 | 50.36% | 1.131778 | 767/1512 | 50.73% | 1.094062 |
| Affine slope 0.75 with calibrated intercept | 572/1116 | 51.25% | 1.128760 | 765/1512 | 50.60% | 1.096016 |
| Affine slope 1 with calibrated intercept | 559/1116 | 50.09% | 1.129460 | 756/1512 | 50.00% | 1.098068 |
| Affine slope 1.5 with calibrated intercept | 597/1116 | 53.49% | 1.123250 | 759/1512 | 50.20% | 1.104334 |
| Affine slope 2 with calibrated intercept | 598/1116 | 53.58% | 1.130050 | 768/1512 | 50.79% | 1.112829 |
| CatBoost direction; reversal confidence 0.5; size 0.1 | 586/1116 | 52.51% | 1.138110 | 767/1512 | 50.73% | 1.093101 |
| CatBoost direction; reversal confidence 0.5; size 0.25 | 586/1116 | 52.51% | 1.135468 | 767/1512 | 50.73% | 1.093403 |
| CatBoost direction; reversal confidence 0.5; size 0.5 | 586/1116 | 52.51% | 1.132440 | 767/1512 | 50.73% | 1.094442 |
| CatBoost direction; reversal confidence 0.5; size 0.75 | 586/1116 | 52.51% | 1.130195 | 767/1512 | 50.73% | 1.096274 |
| CatBoost direction; reversal confidence 0.5; size 1 | 586/1116 | 52.51% | 1.128851 | 767/1512 | 50.73% | 1.098596 |
| CatBoost direction; reversal confidence 0.525; size 0.1 | 566/1116 | 50.72% | 1.138301 | 751/1512 | 49.67% | 1.093017 |
| CatBoost direction; reversal confidence 0.525; size 0.25 | 566/1116 | 50.72% | 1.135877 | 751/1512 | 49.67% | 1.093192 |
| CatBoost direction; reversal confidence 0.525; size 0.5 | 566/1116 | 50.72% | 1.133056 | 751/1512 | 49.67% | 1.093981 |
| CatBoost direction; reversal confidence 0.525; size 0.75 | 566/1116 | 50.72% | 1.130987 | 751/1512 | 49.67% | 1.095639 |
| CatBoost direction; reversal confidence 0.525; size 1 | 566/1116 | 50.72% | 1.129758 | 751/1512 | 49.67% | 1.097820 |
| CatBoost direction; reversal confidence 0.55; size 0.1 | 566/1116 | 50.72% | 1.138374 | 769/1512 | 50.86% | 1.092874 |
| CatBoost direction; reversal confidence 0.55; size 0.25 | 566/1116 | 50.72% | 1.136115 | 769/1512 | 50.86% | 1.092827 |
| CatBoost direction; reversal confidence 0.55; size 0.5 | 566/1116 | 50.72% | 1.133613 | 769/1512 | 50.86% | 1.093259 |
| CatBoost direction; reversal confidence 0.55; size 0.75 | 566/1116 | 50.72% | 1.131929 | 769/1512 | 50.86% | 1.094559 |
| CatBoost direction; reversal confidence 0.55; size 1 | 566/1116 | 50.72% | 1.131092 | 769/1512 | 50.86% | 1.096388 |
| CatBoost direction; reversal confidence 0.575; size 0.1 | 565/1116 | 50.63% | 1.138134 | 755/1512 | 49.93% | 1.093032 |
| CatBoost direction; reversal confidence 0.575; size 0.25 | 565/1116 | 50.63% | 1.135568 | 755/1512 | 49.93% | 1.093224 |
| CatBoost direction; reversal confidence 0.575; size 0.5 | 565/1116 | 50.63% | 1.132567 | 755/1512 | 49.93% | 1.094053 |
| CatBoost direction; reversal confidence 0.575; size 0.75 | 565/1116 | 50.63% | 1.130462 | 755/1512 | 49.93% | 1.095749 |
| CatBoost direction; reversal confidence 0.575; size 1 | 565/1116 | 50.63% | 1.129370 | 755/1512 | 49.93% | 1.097975 |
| CatBoost direction; reversal confidence 0.6; size 0.1 | 565/1116 | 50.63% | 1.138059 | 758/1512 | 50.13% | 1.093026 |
| CatBoost direction; reversal confidence 0.6; size 0.25 | 565/1116 | 50.63% | 1.135379 | 758/1512 | 50.13% | 1.093208 |
| CatBoost direction; reversal confidence 0.6; size 0.5 | 565/1116 | 50.63% | 1.132228 | 758/1512 | 50.13% | 1.094020 |
| CatBoost direction; reversal confidence 0.6; size 0.75 | 565/1116 | 50.63% | 1.129974 | 758/1512 | 50.13% | 1.095700 |
| CatBoost direction; reversal confidence 0.6; size 1 | 565/1116 | 50.63% | 1.128733 | 758/1512 | 50.13% | 1.097910 |
| CatBoost direction; reversal confidence 0.65; size 0.1 | 559/1116 | 50.09% | 1.138114 | 756/1512 | 50.00% | 1.093042 |
| CatBoost direction; reversal confidence 0.65; size 0.25 | 559/1116 | 50.09% | 1.135517 | 756/1512 | 50.00% | 1.093247 |
| CatBoost direction; reversal confidence 0.65; size 0.5 | 559/1116 | 50.09% | 1.132540 | 756/1512 | 50.00% | 1.094099 |
| CatBoost direction; reversal confidence 0.65; size 0.75 | 559/1116 | 50.09% | 1.130469 | 756/1512 | 50.00% | 1.095819 |
| CatBoost direction; reversal confidence 0.65; size 1 | 559/1116 | 50.09% | 1.129460 | 756/1512 | 50.00% | 1.098068 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.1 | 579/1116 | 51.88% | 1.139003 | 778/1512 | 51.46% | 1.093170 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.25 | 579/1116 | 51.88% | 1.137810 | 778/1512 | 51.46% | 1.093662 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.5 | 579/1116 | 51.88% | 1.137056 | 778/1512 | 51.46% | 1.095081 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.75 | 579/1116 | 51.88% | 1.137324 | 778/1512 | 51.46% | 1.097296 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 1 | 579/1116 | 51.88% | 1.138242 | 778/1512 | 51.46% | 1.100030 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.1 | 582/1116 | 52.15% | 1.138754 | 760/1512 | 50.26% | 1.093133 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.25 | 582/1116 | 52.15% | 1.137173 | 760/1512 | 50.26% | 1.093533 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.5 | 582/1116 | 52.15% | 1.135805 | 760/1512 | 50.26% | 1.094717 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.75 | 582/1116 | 52.15% | 1.135276 | 760/1512 | 50.26% | 1.096742 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 1 | 582/1116 | 52.15% | 1.135451 | 760/1512 | 50.26% | 1.099295 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.1 | 566/1116 | 50.72% | 1.138323 | 767/1512 | 50.73% | 1.092868 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.25 | 566/1116 | 50.72% | 1.136092 | 767/1512 | 50.73% | 1.092817 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.5 | 566/1116 | 50.72% | 1.133774 | 767/1512 | 50.73% | 1.093272 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.75 | 566/1116 | 50.72% | 1.132189 | 767/1512 | 50.73% | 1.094678 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 1 | 566/1116 | 50.72% | 1.131553 | 767/1512 | 50.73% | 1.096635 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.1 | 561/1116 | 50.27% | 1.138374 | 765/1512 | 50.60% | 1.092904 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.25 | 561/1116 | 50.27% | 1.136045 | 765/1512 | 50.60% | 1.092909 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.5 | 561/1116 | 50.27% | 1.133444 | 765/1512 | 50.60% | 1.093430 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.75 | 561/1116 | 50.27% | 1.131718 | 765/1512 | 50.60% | 1.094891 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 1 | 561/1116 | 50.27% | 1.131020 | 765/1512 | 50.60% | 1.096903 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.1 | 557/1116 | 49.91% | 1.138289 | 758/1512 | 50.13% | 1.093064 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.25 | 557/1116 | 49.91% | 1.135954 | 758/1512 | 50.13% | 1.093301 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.5 | 557/1116 | 49.91% | 1.133414 | 758/1512 | 50.13% | 1.094208 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.75 | 557/1116 | 49.91% | 1.131781 | 758/1512 | 50.13% | 1.095982 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 1 | 557/1116 | 49.91% | 1.131150 | 758/1512 | 50.13% | 1.098286 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.1 | 558/1116 | 50.00% | 1.138123 | 757/1512 | 50.07% | 1.093040 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.25 | 558/1116 | 50.00% | 1.135539 | 757/1512 | 50.07% | 1.093242 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.5 | 558/1116 | 50.00% | 1.132584 | 757/1512 | 50.07% | 1.094089 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.75 | 558/1116 | 50.00% | 1.130536 | 757/1512 | 50.07% | 1.095804 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 1 | 558/1116 | 50.00% | 1.129550 | 757/1512 | 50.07% | 1.098048 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.1 | 569/1116 | 50.99% | 1.139287 | 780/1512 | 51.59% | 1.093197 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.25 | 569/1116 | 50.99% | 1.138520 | 780/1512 | 51.59% | 1.093729 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.5 | 569/1116 | 50.99% | 1.138476 | 780/1512 | 51.59% | 1.095215 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.75 | 569/1116 | 50.99% | 1.139405 | 780/1512 | 51.59% | 1.097488 |
| Pooled logistic C=1; reversal confidence 0.5; size 1 | 569/1116 | 50.99% | 1.140922 | 780/1512 | 51.59% | 1.100249 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.1 | 575/1116 | 51.52% | 1.139120 | 768/1512 | 50.79% | 1.093042 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.25 | 575/1116 | 51.52% | 1.138088 | 768/1512 | 50.79% | 1.093297 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.5 | 575/1116 | 51.52% | 1.137518 | 768/1512 | 50.79% | 1.094240 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.75 | 575/1116 | 51.52% | 1.137785 | 768/1512 | 50.79% | 1.096025 |
| Pooled logistic C=1; reversal confidence 0.525; size 1 | 575/1116 | 51.52% | 1.138963 | 768/1512 | 50.79% | 1.098336 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.1 | 560/1116 | 50.18% | 1.138963 | 764/1512 | 50.53% | 1.092947 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.25 | 560/1116 | 50.18% | 1.137661 | 764/1512 | 50.53% | 1.093016 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.5 | 560/1116 | 50.18% | 1.136562 | 764/1512 | 50.53% | 1.093670 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.75 | 560/1116 | 50.18% | 1.136225 | 764/1512 | 50.53% | 1.095275 |
| Pooled logistic C=1; reversal confidence 0.55; size 1 | 560/1116 | 50.18% | 1.136844 | 764/1512 | 50.53% | 1.097431 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.1 | 558/1116 | 50.00% | 1.138859 | 763/1512 | 50.46% | 1.092901 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.25 | 558/1116 | 50.00% | 1.137250 | 763/1512 | 50.46% | 1.092900 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.5 | 558/1116 | 50.00% | 1.135611 | 763/1512 | 50.46% | 1.093411 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.75 | 558/1116 | 50.00% | 1.134848 | 763/1512 | 50.46% | 1.094863 |
| Pooled logistic C=1; reversal confidence 0.575; size 1 | 558/1116 | 50.00% | 1.135113 | 763/1512 | 50.46% | 1.096844 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.1 | 557/1116 | 49.91% | 1.138425 | 759/1512 | 50.20% | 1.093047 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.25 | 557/1116 | 49.91% | 1.136294 | 759/1512 | 50.20% | 1.093260 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.5 | 557/1116 | 49.91% | 1.134095 | 759/1512 | 50.20% | 1.094125 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.75 | 557/1116 | 49.91% | 1.132801 | 759/1512 | 50.20% | 1.095857 |
| Pooled logistic C=1; reversal confidence 0.6; size 1 | 557/1116 | 49.91% | 1.132540 | 759/1512 | 50.20% | 1.098119 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.1 | 558/1116 | 50.00% | 1.138123 | 758/1512 | 50.13% | 1.093038 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.25 | 558/1116 | 50.00% | 1.135539 | 758/1512 | 50.13% | 1.093237 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.5 | 558/1116 | 50.00% | 1.132584 | 758/1512 | 50.13% | 1.094080 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.75 | 558/1116 | 50.00% | 1.130536 | 758/1512 | 50.13% | 1.095790 |
| Pooled logistic C=1; reversal confidence 0.65; size 1 | 558/1116 | 50.00% | 1.129550 | 758/1512 | 50.13% | 1.098030 |
| Stock logistic; reversal confidence 0.5; size 0.1 | 575/1116 | 51.52% | 1.138797 | 778/1512 | 51.46% | 1.093057 |
| Stock logistic; reversal confidence 0.5; size 0.25 | 575/1116 | 51.52% | 1.137297 | 778/1512 | 51.46% | 1.093359 |
| Stock logistic; reversal confidence 0.5; size 0.5 | 575/1116 | 51.52% | 1.136205 | 778/1512 | 51.46% | 1.094294 |
| Stock logistic; reversal confidence 0.5; size 0.75 | 575/1116 | 51.52% | 1.136161 | 778/1512 | 51.46% | 1.096170 |
| Stock logistic; reversal confidence 0.5; size 1 | 575/1116 | 51.52% | 1.136523 | 778/1512 | 51.46% | 1.098743 |
| Stock logistic; reversal confidence 0.525; size 0.1 | 568/1116 | 50.90% | 1.138559 | 767/1512 | 50.73% | 1.093045 |
| Stock logistic; reversal confidence 0.525; size 0.25 | 568/1116 | 50.90% | 1.136768 | 767/1512 | 50.73% | 1.093323 |
| Stock logistic; reversal confidence 0.525; size 0.5 | 568/1116 | 50.90% | 1.135139 | 767/1512 | 50.73% | 1.094223 |
| Stock logistic; reversal confidence 0.525; size 0.75 | 568/1116 | 50.90% | 1.134369 | 767/1512 | 50.73% | 1.095797 |
| Stock logistic; reversal confidence 0.525; size 1 | 568/1116 | 50.90% | 1.134130 | 767/1512 | 50.73% | 1.097969 |
| Stock logistic; reversal confidence 0.55; size 0.1 | 578/1116 | 51.79% | 1.138432 | 774/1512 | 51.19% | 1.092877 |
| Stock logistic; reversal confidence 0.55; size 0.25 | 578/1116 | 51.79% | 1.136449 | 774/1512 | 51.19% | 1.092883 |
| Stock logistic; reversal confidence 0.55; size 0.5 | 578/1116 | 51.79% | 1.134613 | 774/1512 | 51.19% | 1.093444 |
| Stock logistic; reversal confidence 0.55; size 0.75 | 578/1116 | 51.79% | 1.133598 | 774/1512 | 51.19% | 1.094807 |
| Stock logistic; reversal confidence 0.55; size 1 | 578/1116 | 51.79% | 1.133256 | 774/1512 | 51.19% | 1.096721 |
| Stock logistic; reversal confidence 0.575; size 0.1 | 587/1116 | 52.60% | 1.138132 | 758/1512 | 50.13% | 1.093078 |
| Stock logistic; reversal confidence 0.575; size 0.25 | 587/1116 | 52.60% | 1.135703 | 758/1512 | 50.13% | 1.093321 |
| Stock logistic; reversal confidence 0.575; size 0.5 | 587/1116 | 52.60% | 1.133057 | 758/1512 | 50.13% | 1.094231 |
| Stock logistic; reversal confidence 0.575; size 0.75 | 587/1116 | 52.60% | 1.131182 | 758/1512 | 50.13% | 1.095942 |
| Stock logistic; reversal confidence 0.575; size 1 | 587/1116 | 52.60% | 1.130036 | 758/1512 | 50.13% | 1.098178 |
| Stock logistic; reversal confidence 0.6; size 0.1 | 573/1116 | 51.34% | 1.138028 | 753/1512 | 49.80% | 1.093035 |
| Stock logistic; reversal confidence 0.6; size 0.25 | 573/1116 | 51.34% | 1.135546 | 753/1512 | 49.80% | 1.093213 |
| Stock logistic; reversal confidence 0.6; size 0.5 | 573/1116 | 51.34% | 1.132823 | 753/1512 | 49.80% | 1.094025 |
| Stock logistic; reversal confidence 0.6; size 0.75 | 573/1116 | 51.34% | 1.130958 | 753/1512 | 49.80% | 1.095674 |
| Stock logistic; reversal confidence 0.6; size 1 | 573/1116 | 51.34% | 1.129892 | 753/1512 | 49.80% | 1.097872 |
| Stock logistic; reversal confidence 0.65; size 0.1 | 563/1116 | 50.45% | 1.138490 | 752/1512 | 49.74% | 1.093110 |
| Stock logistic; reversal confidence 0.65; size 0.25 | 563/1116 | 50.45% | 1.136458 | 752/1512 | 49.74% | 1.093418 |
| Stock logistic; reversal confidence 0.65; size 0.5 | 563/1116 | 50.45% | 1.134422 | 752/1512 | 49.74% | 1.094440 |
| Stock logistic; reversal confidence 0.65; size 0.75 | 563/1116 | 50.45% | 1.133292 | 752/1512 | 49.74% | 1.096322 |
| Stock logistic; reversal confidence 0.65; size 1 | 563/1116 | 50.45% | 1.133225 | 752/1512 | 49.74% | 1.098722 |

Best strict qualifier: ('Stock-median bias share 0.75; size 1', ((1.12940009695283, 580, 1116), (1.0955528167455384, 796, 1512))).
Pooled CatBoost direction classifier is an added signal in hybrid variants, not the baseline regressor.
No live model was changed.
