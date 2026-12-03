# Corrected pooled CatBoost: matched-period improvement search (canonical app ordering)

Six stocks: AAPL, MSFT, NVDA, JPM, XOM and JNJ. Target: next-session open-to-close return. Earlier: 2024-11-06 to 2025-08-08 (three refitted blocks); later: 2025-11-05 to 2026-11-05 (fixed-fit replay). Earlier counts include flat outcomes, using the same 1116-forecast sample as the recent Ridge research, not the older four-window/non-flat-only CatBoost report.

Pool symbols are sorted, exactly as in the application trainer. Baseline: pooled CatBoostRegressor, MAE loss, 300 trees, depth 5, learning rate 0.04, random seed 42. Corrected return = raw return + median of daily median calibration residuals. Original price/market features only: no extra Ridge interaction features. Training targets settle before calibration begins; calibration targets settle before evaluation begins. All variant fitting/calibration uses pre-evaluation data.

These evaluation dates have been examined repeatedly. Selection on these scores is exploratory, not fresh validation. Baseline is refitted on the current immutable data snapshot. The original local and dashboard artifacts are untouched.

Strict winner rule: higher correct count AND lower MAE in EACH period; among qualifiers maximize total correct predictions, then minimize pooled MAE. Each fixed variant is evaluated on the same rows; the validation-tuned-size variant chooses size using calibration MAE only.

Alternative configurations tested: 367. Strict qualifiers: 91.

| Model / change | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: corrected pooled CatBoost | 547/1116 | 49.01% | 1.143546 | 737/1512 | 48.74% | 1.101586 |
| Zero return | 2/1116 | 0.18% | 1.140117 | 4/1512 | 0.26% | 1.092928 |
| Raw pooled CatBoost | 586/1116 | 52.51% | 1.136718 | 729/1512 | 48.21% | 1.101791 |
| Global shrinkage 0.1 | 547/1116 | 49.01% | 1.139585 | 737/1512 | 48.74% | 1.093416 |
| Global shrinkage 0.25 | 547/1116 | 49.01% | 1.139250 | 737/1512 | 48.74% | 1.094224 |
| Global shrinkage 0.5 | 547/1116 | 49.01% | 1.139519 | 737/1512 | 48.74% | 1.096030 |
| Global shrinkage 0.75 | 547/1116 | 49.01% | 1.140821 | 737/1512 | 48.74% | 1.098547 |
| Bias strength 0; size 0.1 | 586/1116 | 52.51% | 1.138810 | 729/1512 | 48.21% | 1.093467 |
| Bias strength 0; size 0.25 | 586/1116 | 52.51% | 1.137254 | 729/1512 | 48.21% | 1.094342 |
| Bias strength 0; size 0.5 | 586/1116 | 52.51% | 1.135836 | 729/1512 | 48.21% | 1.096208 |
| Bias strength 0; size 0.75 | 586/1116 | 52.51% | 1.135600 | 729/1512 | 48.21% | 1.098772 |
| Bias strength 0; size 1 | 586/1116 | 52.51% | 1.136718 | 729/1512 | 48.21% | 1.101791 |
| Bias strength 0.25; size 0.1 | 574/1116 | 51.43% | 1.138999 | 730/1512 | 48.28% | 1.093454 |
| Bias strength 0.25; size 0.25 | 574/1116 | 51.43% | 1.137705 | 730/1512 | 48.28% | 1.094313 |
| Bias strength 0.25; size 0.5 | 574/1116 | 51.43% | 1.136564 | 730/1512 | 48.28% | 1.096158 |
| Bias strength 0.25; size 0.75 | 574/1116 | 51.43% | 1.136412 | 730/1512 | 48.28% | 1.098711 |
| Bias strength 0.25; size 1 | 574/1116 | 51.43% | 1.137460 | 730/1512 | 48.28% | 1.101731 |
| Bias strength 0.5; size 0.1 | 577/1116 | 51.70% | 1.139193 | 733/1512 | 48.48% | 1.093441 |
| Bias strength 0.5; size 0.25 | 577/1116 | 51.70% | 1.138178 | 733/1512 | 48.48% | 1.094283 |
| Bias strength 0.5; size 0.5 | 577/1116 | 51.70% | 1.137407 | 733/1512 | 48.48% | 1.096114 |
| Bias strength 0.5; size 0.75 | 577/1116 | 51.70% | 1.137573 | 733/1512 | 48.48% | 1.098653 |
| Bias strength 0.5; size 1 | 577/1116 | 51.70% | 1.138843 | 733/1512 | 48.48% | 1.101677 |
| Bias strength 0.75; size 0.1 | 555/1116 | 49.73% | 1.139389 | 734/1512 | 48.54% | 1.093429 |
| Bias strength 0.75; size 0.25 | 555/1116 | 49.73% | 1.138687 | 734/1512 | 48.54% | 1.094254 |
| Bias strength 0.75; size 0.5 | 555/1116 | 49.73% | 1.138384 | 734/1512 | 48.54% | 1.096070 |
| Bias strength 0.75; size 0.75 | 555/1116 | 49.73% | 1.139011 | 734/1512 | 48.54% | 1.098598 |
| Bias strength 0.75; size 1 | 555/1116 | 49.73% | 1.140872 | 734/1512 | 48.54% | 1.101628 |
| Bias strength 1.25; size 0.1 | 530/1116 | 47.49% | 1.139792 | 734/1512 | 48.54% | 1.093405 |
| Bias strength 1.25; size 0.25 | 530/1116 | 47.49% | 1.139817 | 734/1512 | 48.54% | 1.094196 |
| Bias strength 1.25; size 0.5 | 530/1116 | 47.49% | 1.140810 | 734/1512 | 48.54% | 1.095991 |
| Bias strength 1.25; size 0.75 | 530/1116 | 47.49% | 1.143109 | 734/1512 | 48.54% | 1.098503 |
| Bias strength 1.25; size 1 | 530/1116 | 47.49% | 1.146829 | 734/1512 | 48.54% | 1.101559 |
| Bias strength 1.5; size 0.1 | 531/1116 | 47.58% | 1.140004 | 735/1512 | 48.61% | 1.093393 |
| Bias strength 1.5; size 0.25 | 531/1116 | 47.58% | 1.140428 | 735/1512 | 48.61% | 1.094169 |
| Bias strength 1.5; size 0.5 | 531/1116 | 47.58% | 1.142369 | 735/1512 | 48.61% | 1.095955 |
| Bias strength 1.5; size 0.75 | 531/1116 | 47.58% | 1.145765 | 735/1512 | 48.61% | 1.098465 |
| Bias strength 1.5; size 1 | 531/1116 | 47.58% | 1.150774 | 735/1512 | 48.61% | 1.101550 |
| Bias strength 2; size 0.1 | 525/1116 | 47.04% | 1.140468 | 745/1512 | 49.27% | 1.093369 |
| Bias strength 2; size 0.25 | 525/1116 | 47.04% | 1.141801 | 745/1512 | 49.27% | 1.094118 |
| Bias strength 2; size 0.5 | 525/1116 | 47.04% | 1.145999 | 745/1512 | 49.27% | 1.095895 |
| Bias strength 2; size 0.75 | 525/1116 | 47.04% | 1.152084 | 745/1512 | 49.27% | 1.098423 |
| Bias strength 2; size 1 | 525/1116 | 47.04% | 1.160253 | 745/1512 | 49.27% | 1.101593 |
| Stock-median bias share 0.25; size 0.1 | 571/1116 | 51.16% | 1.139356 | 764/1512 | 50.53% | 1.093187 |
| Stock-median bias share 0.25; size 0.25 | 571/1116 | 51.16% | 1.138608 | 764/1512 | 50.53% | 1.093678 |
| Stock-median bias share 0.25; size 0.5 | 571/1116 | 51.16% | 1.138340 | 764/1512 | 50.53% | 1.094938 |
| Stock-median bias share 0.25; size 0.75 | 571/1116 | 51.16% | 1.139083 | 764/1512 | 50.53% | 1.097002 |
| Stock-median bias share 0.25; size 1 | 571/1116 | 51.16% | 1.141026 | 764/1512 | 50.53% | 1.099891 |
| Stock-median bias share 0.5; size 0.1 | 574/1116 | 51.43% | 1.139128 | 763/1512 | 50.46% | 1.092965 |
| Stock-median bias share 0.5; size 0.25 | 574/1116 | 51.43% | 1.138057 | 763/1512 | 50.46% | 1.093191 |
| Stock-median bias share 0.5; size 0.5 | 574/1116 | 51.43% | 1.137502 | 763/1512 | 50.46% | 1.094134 |
| Stock-median bias share 0.5; size 0.75 | 574/1116 | 51.43% | 1.138090 | 763/1512 | 50.46% | 1.096151 |
| Stock-median bias share 0.5; size 1 | 574/1116 | 51.43% | 1.139740 | 763/1512 | 50.46% | 1.099470 |
| Stock-median bias share 0.75; size 0.1 | 583/1116 | 52.24% | 1.138913 | 763/1512 | 50.46% | 1.092744 |
| Stock-median bias share 0.75; size 0.25 | 583/1116 | 52.24% | 1.137579 | 763/1512 | 50.46% | 1.092775 |
| Stock-median bias share 0.75; size 0.5 | 583/1116 | 52.24% | 1.137049 | 763/1512 | 50.46% | 1.093616 |
| Stock-median bias share 0.75; size 0.75 | 583/1116 | 52.24% | 1.137895 | 763/1512 | 50.46% | 1.096153 |
| Stock-median bias share 0.75; size 1 | 583/1116 | 52.24% | 1.140238 | 763/1512 | 50.46% | 1.100336 |
| Stock-median bias share 1; size 0.1 | 583/1116 | 52.24% | 1.138710 | 775/1512 | 51.26% | 1.092531 |
| Stock-median bias share 1; size 0.25 | 583/1116 | 52.24% | 1.137204 | 775/1512 | 51.26% | 1.092426 |
| Stock-median bias share 1; size 0.5 | 583/1116 | 52.24% | 1.137008 | 775/1512 | 51.26% | 1.093519 |
| Stock-median bias share 1; size 0.75 | 583/1116 | 52.24% | 1.138511 | 775/1512 | 51.26% | 1.096945 |
| Stock-median bias share 1; size 1 | 583/1116 | 52.24% | 1.142115 | 775/1512 | 51.26% | 1.102655 |
| Mean-bias share 0.25; size 0.1 | 550/1116 | 49.28% | 1.139467 | 733/1512 | 48.48% | 1.093444 |
| Mean-bias share 0.25; size 0.25 | 550/1116 | 49.28% | 1.138899 | 733/1512 | 48.48% | 1.094290 |
| Mean-bias share 0.25; size 0.5 | 550/1116 | 49.28% | 1.138739 | 733/1512 | 48.48% | 1.096124 |
| Mean-bias share 0.25; size 0.75 | 550/1116 | 49.28% | 1.139469 | 733/1512 | 48.48% | 1.098667 |
| Mean-bias share 0.25; size 1 | 550/1116 | 49.28% | 1.141525 | 733/1512 | 48.48% | 1.101690 |
| Mean-bias share 0.5; size 0.1 | 548/1116 | 49.10% | 1.139349 | 724/1512 | 47.88% | 1.093474 |
| Mean-bias share 0.5; size 0.25 | 548/1116 | 49.10% | 1.138603 | 724/1512 | 47.88% | 1.094356 |
| Mean-bias share 0.5; size 0.5 | 548/1116 | 49.10% | 1.138086 | 724/1512 | 47.88% | 1.096232 |
| Mean-bias share 0.5; size 0.75 | 548/1116 | 49.10% | 1.138415 | 724/1512 | 47.88% | 1.098801 |
| Mean-bias share 0.5; size 1 | 548/1116 | 49.10% | 1.139967 | 724/1512 | 47.88% | 1.101822 |
| Mean-bias share 0.75; size 0.1 | 547/1116 | 49.01% | 1.139234 | 733/1512 | 48.48% | 1.093505 |
| Mean-bias share 0.75; size 0.25 | 547/1116 | 49.01% | 1.138334 | 733/1512 | 48.48% | 1.094424 |
| Mean-bias share 0.75; size 0.5 | 547/1116 | 49.01% | 1.137555 | 733/1512 | 48.48% | 1.096362 |
| Mean-bias share 0.75; size 0.75 | 547/1116 | 49.01% | 1.137582 | 733/1512 | 48.48% | 1.098960 |
| Mean-bias share 0.75; size 1 | 547/1116 | 49.01% | 1.138741 | 733/1512 | 48.48% | 1.102001 |
| Mean-bias share 1; size 0.1 | 554/1116 | 49.64% | 1.139123 | 730/1512 | 48.28% | 1.093537 |
| Mean-bias share 1; size 0.25 | 554/1116 | 49.64% | 1.138079 | 730/1512 | 48.28% | 1.094499 |
| Mean-bias share 1; size 0.5 | 554/1116 | 49.64% | 1.137102 | 730/1512 | 48.28% | 1.096502 |
| Mean-bias share 1; size 0.75 | 554/1116 | 49.64% | 1.136918 | 730/1512 | 48.28% | 1.099147 |
| Mean-bias share 1; size 1 | 554/1116 | 49.64% | 1.137882 | 730/1512 | 48.28% | 1.102247 |
| SPY-regime bias share 0.25; size 0.1 | 560/1116 | 50.18% | 1.139478 | 736/1512 | 48.68% | 1.093495 |
| Stock/SPY-regime bias share 0.25; size 0.1 | 577/1116 | 51.70% | 1.139224 | 740/1512 | 48.94% | 1.093241 |
| SPY-regime bias share 0.25; size 0.25 | 560/1116 | 50.18% | 1.138981 | 736/1512 | 48.68% | 1.094422 |
| Stock/SPY-regime bias share 0.25; size 0.25 | 577/1116 | 51.70% | 1.138429 | 740/1512 | 48.94% | 1.093813 |
| SPY-regime bias share 0.25; size 0.5 | 560/1116 | 50.18% | 1.139069 | 736/1512 | 48.68% | 1.096568 |
| Stock/SPY-regime bias share 0.25; size 0.5 | 577/1116 | 51.70% | 1.138104 | 740/1512 | 48.94% | 1.095245 |
| SPY-regime bias share 0.25; size 0.75 | 560/1116 | 50.18% | 1.140340 | 736/1512 | 48.68% | 1.099506 |
| Stock/SPY-regime bias share 0.25; size 0.75 | 577/1116 | 51.70% | 1.138969 | 740/1512 | 48.94% | 1.097458 |
| SPY-regime bias share 0.25; size 1 | 560/1116 | 50.18% | 1.142996 | 736/1512 | 48.68% | 1.102922 |
| Stock/SPY-regime bias share 0.25; size 1 | 577/1116 | 51.70% | 1.141490 | 740/1512 | 48.94% | 1.100283 |
| SPY-regime bias share 0.5; size 0.1 | 575/1116 | 51.52% | 1.139371 | 755/1512 | 49.93% | 1.093587 |
| Stock/SPY-regime bias share 0.5; size 0.1 | 578/1116 | 51.79% | 1.138887 | 736/1512 | 48.68% | 1.093072 |
| SPY-regime bias share 0.5; size 0.25 | 575/1116 | 51.52% | 1.138712 | 755/1512 | 49.93% | 1.094783 |
| Stock/SPY-regime bias share 0.5; size 0.25 | 578/1116 | 51.79% | 1.137846 | 736/1512 | 48.68% | 1.093486 |
| SPY-regime bias share 0.5; size 0.5 | 575/1116 | 51.52% | 1.138676 | 755/1512 | 49.93% | 1.097598 |
| Stock/SPY-regime bias share 0.5; size 0.5 | 578/1116 | 51.79% | 1.137526 | 736/1512 | 48.68% | 1.094743 |
| SPY-regime bias share 0.5; size 0.75 | 575/1116 | 51.52% | 1.139962 | 755/1512 | 49.93% | 1.101402 |
| Stock/SPY-regime bias share 0.5; size 0.75 | 578/1116 | 51.79% | 1.139648 | 736/1512 | 48.68% | 1.096967 |
| SPY-regime bias share 0.5; size 1 | 575/1116 | 51.52% | 1.142548 | 755/1512 | 49.93% | 1.105871 |
| Stock/SPY-regime bias share 0.5; size 1 | 578/1116 | 51.79% | 1.144620 | 736/1512 | 48.68% | 1.100098 |
| SPY-regime bias share 0.75; size 0.1 | 583/1116 | 52.24% | 1.139264 | 753/1512 | 49.80% | 1.093686 |
| Stock/SPY-regime bias share 0.75; size 0.1 | 583/1116 | 52.24% | 1.138575 | 744/1512 | 49.21% | 1.092911 |
| SPY-regime bias share 0.75; size 0.25 | 583/1116 | 52.24% | 1.138442 | 753/1512 | 49.80% | 1.095307 |
| Stock/SPY-regime bias share 0.75; size 0.25 | 583/1116 | 52.24% | 1.137387 | 744/1512 | 49.21% | 1.093224 |
| SPY-regime bias share 0.75; size 0.5 | 583/1116 | 52.24% | 1.138321 | 753/1512 | 49.80% | 1.099161 |
| Stock/SPY-regime bias share 0.75; size 0.5 | 583/1116 | 52.24% | 1.138449 | 744/1512 | 49.21% | 1.094594 |
| SPY-regime bias share 0.75; size 0.75 | 583/1116 | 52.24% | 1.139614 | 753/1512 | 49.80% | 1.104225 |
| Stock/SPY-regime bias share 0.75; size 0.75 | 583/1116 | 52.24% | 1.144406 | 744/1512 | 49.21% | 1.097211 |
| SPY-regime bias share 0.75; size 1 | 583/1116 | 52.24% | 1.142193 | 753/1512 | 49.80% | 1.110255 |
| Stock/SPY-regime bias share 0.75; size 1 | 583/1116 | 52.24% | 1.154008 | 744/1512 | 49.21% | 1.101147 |
| SPY-regime bias share 1; size 0.1 | 589/1116 | 52.78% | 1.139157 | 756/1512 | 50.00% | 1.093815 |
| Stock/SPY-regime bias share 1; size 0.1 | 585/1116 | 52.42% | 1.138335 | 753/1512 | 49.80% | 1.092765 |
| SPY-regime bias share 1; size 0.25 | 589/1116 | 52.78% | 1.138185 | 756/1512 | 50.00% | 1.095996 |
| Stock/SPY-regime bias share 1; size 0.25 | 585/1116 | 52.42% | 1.137173 | 753/1512 | 49.80% | 1.093037 |
| SPY-regime bias share 1; size 0.5 | 589/1116 | 52.78% | 1.138012 | 756/1512 | 50.00% | 1.101070 |
| Stock/SPY-regime bias share 1; size 0.5 | 585/1116 | 52.42% | 1.141326 | 753/1512 | 49.80% | 1.094749 |
| SPY-regime bias share 1; size 0.75 | 589/1116 | 52.78% | 1.139300 | 756/1512 | 50.00% | 1.107968 |
| Stock/SPY-regime bias share 1; size 0.75 | 585/1116 | 52.42% | 1.152773 | 753/1512 | 49.80% | 1.098359 |
| SPY-regime bias share 1; size 1 | 589/1116 | 52.78% | 1.142032 | 756/1512 | 50.00% | 1.117153 |
| Stock/SPY-regime bias share 1; size 1 | 585/1116 | 52.42% | 1.168052 | 753/1512 | 49.80% | 1.103602 |
| Recent 5d bias share 0.25; size 0.1 | 576/1116 | 51.61% | 1.139083 | 724/1512 | 47.88% | 1.093872 |
| Recent 5d bias share 0.25; size 0.25 | 576/1116 | 51.61% | 1.138087 | 724/1512 | 47.88% | 1.095412 |
| Recent 5d bias share 0.25; size 0.5 | 576/1116 | 51.61% | 1.138644 | 724/1512 | 47.88% | 1.098821 |
| Recent 5d bias share 0.25; size 0.75 | 576/1116 | 51.61% | 1.141353 | 724/1512 | 47.88% | 1.103002 |
| Recent 5d bias share 0.25; size 1 | 576/1116 | 51.61% | 1.145227 | 724/1512 | 47.88% | 1.107672 |
| Recent 5d bias share 0.5; size 0.1 | 575/1116 | 51.52% | 1.138604 | 725/1512 | 47.95% | 1.094398 |
| Recent 5d bias share 0.5; size 0.25 | 575/1116 | 51.52% | 1.137599 | 725/1512 | 47.95% | 1.097398 |
| Recent 5d bias share 0.5; size 0.5 | 575/1116 | 51.52% | 1.140314 | 725/1512 | 47.95% | 1.104461 |
| Recent 5d bias share 0.5; size 0.75 | 575/1116 | 51.52% | 1.145853 | 725/1512 | 47.95% | 1.112995 |
| Recent 5d bias share 0.5; size 1 | 575/1116 | 51.52% | 1.154009 | 725/1512 | 47.95% | 1.123267 |
| Recent 5d bias share 0.75; size 0.1 | 570/1116 | 51.08% | 1.138226 | 731/1512 | 48.35% | 1.095067 |
| Recent 5d bias share 0.75; size 0.25 | 570/1116 | 51.08% | 1.138053 | 731/1512 | 48.35% | 1.100202 |
| Recent 5d bias share 0.75; size 0.5 | 570/1116 | 51.08% | 1.143592 | 731/1512 | 48.35% | 1.112137 |
| Recent 5d bias share 0.75; size 0.75 | 570/1116 | 51.08% | 1.154659 | 731/1512 | 48.35% | 1.128889 |
| Recent 5d bias share 0.75; size 1 | 570/1116 | 51.08% | 1.171728 | 731/1512 | 48.35% | 1.151553 |
| Recent 5d bias share 1; size 0.1 | 564/1116 | 50.54% | 1.137935 | 728/1512 | 48.15% | 1.095934 |
| Recent 5d bias share 1; size 0.25 | 564/1116 | 50.54% | 1.139095 | 728/1512 | 48.15% | 1.103680 |
| Recent 5d bias share 1; size 0.5 | 564/1116 | 50.54% | 1.148898 | 728/1512 | 48.15% | 1.123076 |
| Recent 5d bias share 1; size 0.75 | 564/1116 | 50.54% | 1.168887 | 728/1512 | 48.15% | 1.152662 |
| Recent 5d bias share 1; size 1 | 564/1116 | 50.54% | 1.197565 | 728/1512 | 48.15% | 1.192283 |
| Recent 10d bias share 0.25; size 0.1 | 577/1116 | 51.70% | 1.139156 | 731/1512 | 48.35% | 1.093639 |
| Recent 10d bias share 0.25; size 0.25 | 577/1116 | 51.70% | 1.138175 | 731/1512 | 48.35% | 1.094761 |
| Recent 10d bias share 0.25; size 0.5 | 577/1116 | 51.70% | 1.138137 | 731/1512 | 48.35% | 1.097096 |
| Recent 10d bias share 0.25; size 0.75 | 577/1116 | 51.70% | 1.139630 | 731/1512 | 48.35% | 1.100019 |
| Recent 10d bias share 0.25; size 1 | 577/1116 | 51.70% | 1.142398 | 731/1512 | 48.35% | 1.103476 |
| Recent 10d bias share 0.5; size 0.1 | 584/1116 | 52.33% | 1.138727 | 726/1512 | 48.02% | 1.093887 |
| Recent 10d bias share 0.5; size 0.25 | 584/1116 | 52.33% | 1.137314 | 726/1512 | 48.02% | 1.095459 |
| Recent 10d bias share 0.5; size 0.5 | 584/1116 | 52.33% | 1.137743 | 726/1512 | 48.02% | 1.098959 |
| Recent 10d bias share 0.5; size 0.75 | 584/1116 | 52.33% | 1.140505 | 726/1512 | 48.02% | 1.103246 |
| Recent 10d bias share 0.5; size 1 | 584/1116 | 52.33% | 1.144566 | 726/1512 | 48.02% | 1.108017 |
| Recent 10d bias share 0.75; size 0.1 | 587/1116 | 52.60% | 1.138317 | 712/1512 | 47.09% | 1.094147 |
| Recent 10d bias share 0.75; size 0.25 | 587/1116 | 52.60% | 1.136828 | 712/1512 | 47.09% | 1.096381 |
| Recent 10d bias share 0.75; size 0.5 | 587/1116 | 52.60% | 1.138512 | 712/1512 | 47.09% | 1.101612 |
| Recent 10d bias share 0.75; size 0.75 | 587/1116 | 52.60% | 1.142936 | 712/1512 | 47.09% | 1.107888 |
| Recent 10d bias share 0.75; size 1 | 587/1116 | 52.60% | 1.150234 | 712/1512 | 47.09% | 1.114931 |
| Recent 10d bias share 1; size 0.1 | 576/1116 | 51.61% | 1.137942 | 725/1512 | 47.95% | 1.094437 |
| Recent 10d bias share 1; size 0.25 | 576/1116 | 51.61% | 1.136782 | 725/1512 | 47.95% | 1.097553 |
| Recent 10d bias share 1; size 0.5 | 576/1116 | 51.61% | 1.139978 | 725/1512 | 47.95% | 1.104897 |
| Recent 10d bias share 1; size 0.75 | 576/1116 | 51.61% | 1.147647 | 725/1512 | 47.95% | 1.113782 |
| Recent 10d bias share 1; size 1 | 576/1116 | 51.61% | 1.159876 | 725/1512 | 47.95% | 1.124651 |
| Recent 20d bias share 0.25; size 0.1 | 574/1116 | 51.43% | 1.139388 | 731/1512 | 48.35% | 1.093639 |
| Recent 20d bias share 0.25; size 0.25 | 574/1116 | 51.43% | 1.138741 | 731/1512 | 48.35% | 1.094761 |
| Recent 20d bias share 0.25; size 0.5 | 574/1116 | 51.43% | 1.138794 | 731/1512 | 48.35% | 1.097096 |
| Recent 20d bias share 0.25; size 0.75 | 574/1116 | 51.43% | 1.140038 | 731/1512 | 48.35% | 1.100019 |
| Recent 20d bias share 0.25; size 1 | 574/1116 | 51.43% | 1.142600 | 731/1512 | 48.35% | 1.103476 |
| Recent 20d bias share 0.5; size 0.1 | 578/1116 | 51.79% | 1.139191 | 726/1512 | 48.02% | 1.093887 |
| Recent 20d bias share 0.5; size 0.25 | 578/1116 | 51.79% | 1.138261 | 726/1512 | 48.02% | 1.095459 |
| Recent 20d bias share 0.5; size 0.5 | 578/1116 | 51.79% | 1.138200 | 726/1512 | 48.02% | 1.098959 |
| Recent 20d bias share 0.5; size 0.75 | 578/1116 | 51.79% | 1.139454 | 726/1512 | 48.02% | 1.103246 |
| Recent 20d bias share 0.5; size 1 | 578/1116 | 51.79% | 1.141980 | 726/1512 | 48.02% | 1.108017 |
| Recent 20d bias share 0.75; size 0.1 | 574/1116 | 51.43% | 1.138995 | 712/1512 | 47.09% | 1.094147 |
| Recent 20d bias share 0.75; size 0.25 | 574/1116 | 51.43% | 1.137818 | 712/1512 | 47.09% | 1.096381 |
| Recent 20d bias share 0.75; size 0.5 | 574/1116 | 51.43% | 1.137702 | 712/1512 | 47.09% | 1.101612 |
| Recent 20d bias share 0.75; size 0.75 | 574/1116 | 51.43% | 1.139274 | 712/1512 | 47.09% | 1.107888 |
| Recent 20d bias share 0.75; size 1 | 574/1116 | 51.43% | 1.141972 | 712/1512 | 47.09% | 1.114931 |
| Recent 20d bias share 1; size 0.1 | 578/1116 | 51.79% | 1.138798 | 725/1512 | 47.95% | 1.094437 |
| Recent 20d bias share 1; size 0.25 | 578/1116 | 51.79% | 1.137442 | 725/1512 | 47.95% | 1.097553 |
| Recent 20d bias share 1; size 0.5 | 578/1116 | 51.79% | 1.137459 | 725/1512 | 47.95% | 1.104897 |
| Recent 20d bias share 1; size 0.75 | 578/1116 | 51.79% | 1.139372 | 725/1512 | 47.95% | 1.113782 |
| Recent 20d bias share 1; size 1 | 578/1116 | 51.79% | 1.142651 | 725/1512 | 47.95% | 1.124651 |
| Recent 40d bias share 0.25; size 0.1 | 546/1116 | 48.92% | 1.139550 | 735/1512 | 48.61% | 1.093427 |
| Recent 40d bias share 0.25; size 0.25 | 546/1116 | 48.92% | 1.139117 | 735/1512 | 48.61% | 1.094249 |
| Recent 40d bias share 0.25; size 0.5 | 546/1116 | 48.92% | 1.139139 | 735/1512 | 48.61% | 1.096063 |
| Recent 40d bias share 0.25; size 0.75 | 546/1116 | 48.92% | 1.140114 | 735/1512 | 48.61% | 1.098589 |
| Recent 40d bias share 0.25; size 1 | 546/1116 | 48.92% | 1.142395 | 735/1512 | 48.61% | 1.101621 |
| Recent 40d bias share 0.5; size 0.1 | 547/1116 | 49.01% | 1.139515 | 731/1512 | 48.35% | 1.093437 |
| Recent 40d bias share 0.5; size 0.25 | 547/1116 | 49.01% | 1.139043 | 731/1512 | 48.35% | 1.094274 |
| Recent 40d bias share 0.5; size 0.5 | 547/1116 | 49.01% | 1.138928 | 731/1512 | 48.35% | 1.096100 |
| Recent 40d bias share 0.5; size 0.75 | 547/1116 | 49.01% | 1.139795 | 731/1512 | 48.35% | 1.098636 |
| Recent 40d bias share 0.5; size 1 | 547/1116 | 49.01% | 1.141880 | 731/1512 | 48.35% | 1.101661 |
| Recent 40d bias share 0.75; size 0.1 | 549/1116 | 49.19% | 1.139484 | 736/1512 | 48.68% | 1.093448 |
| Recent 40d bias share 0.75; size 0.25 | 549/1116 | 49.19% | 1.139007 | 736/1512 | 48.68% | 1.094299 |
| Recent 40d bias share 0.75; size 0.5 | 549/1116 | 49.19% | 1.138912 | 736/1512 | 48.68% | 1.096138 |
| Recent 40d bias share 0.75; size 0.75 | 549/1116 | 49.19% | 1.139740 | 736/1512 | 48.68% | 1.098685 |
| Recent 40d bias share 0.75; size 1 | 549/1116 | 49.19% | 1.141784 | 736/1512 | 48.68% | 1.101706 |
| Recent 40d bias share 1; size 0.1 | 542/1116 | 48.57% | 1.139460 | 733/1512 | 48.48% | 1.093459 |
| Recent 40d bias share 1; size 0.25 | 542/1116 | 48.57% | 1.138986 | 733/1512 | 48.48% | 1.094324 |
| Recent 40d bias share 1; size 0.5 | 542/1116 | 48.57% | 1.139011 | 733/1512 | 48.48% | 1.096176 |
| Recent 40d bias share 1; size 0.75 | 542/1116 | 48.57% | 1.139967 | 733/1512 | 48.48% | 1.098734 |
| Recent 40d bias share 1; size 1 | 542/1116 | 48.57% | 1.142245 | 733/1512 | 48.48% | 1.101751 |
| Weighted-median bias half-life 10; share 0.5; size 0.1 | 570/1116 | 51.08% | 1.139385 | 731/1512 | 48.35% | 1.093789 |
| Weighted-median bias half-life 10; share 0.5; size 0.25 | 570/1116 | 51.08% | 1.138740 | 731/1512 | 48.35% | 1.095168 |
| Weighted-median bias half-life 10; share 0.5; size 0.5 | 570/1116 | 51.08% | 1.138825 | 731/1512 | 48.35% | 1.098157 |
| Weighted-median bias half-life 10; share 0.5; size 0.75 | 570/1116 | 51.08% | 1.140234 | 731/1512 | 48.35% | 1.101798 |
| Weighted-median bias half-life 10; share 0.5; size 1 | 570/1116 | 51.08% | 1.143001 | 731/1512 | 48.35% | 1.105968 |
| Weighted-median bias half-life 10; share 1; size 0.1 | 574/1116 | 51.43% | 1.139186 | 720/1512 | 47.62% | 1.094209 |
| Weighted-median bias half-life 10; share 1; size 0.25 | 574/1116 | 51.43% | 1.138265 | 720/1512 | 47.62% | 1.096624 |
| Weighted-median bias half-life 10; share 1; size 0.5 | 574/1116 | 51.43% | 1.138369 | 720/1512 | 47.62% | 1.102312 |
| Weighted-median bias half-life 10; share 1; size 0.75 | 574/1116 | 51.43% | 1.140057 | 720/1512 | 47.62% | 1.109131 |
| Weighted-median bias half-life 10; share 1; size 1 | 574/1116 | 51.43% | 1.143073 | 720/1512 | 47.62% | 1.116856 |
| Weighted-median bias half-life 20; share 0.5; size 0.1 | 551/1116 | 49.37% | 1.139525 | 729/1512 | 48.21% | 1.093462 |
| Weighted-median bias half-life 20; share 0.5; size 0.25 | 551/1116 | 49.37% | 1.139105 | 729/1512 | 48.21% | 1.094332 |
| Weighted-median bias half-life 20; share 0.5; size 0.5 | 551/1116 | 49.37% | 1.139331 | 729/1512 | 48.21% | 1.096189 |
| Weighted-median bias half-life 20; share 0.5; size 0.75 | 551/1116 | 49.37% | 1.140783 | 729/1512 | 48.21% | 1.098750 |
| Weighted-median bias half-life 20; share 0.5; size 1 | 551/1116 | 49.37% | 1.143742 | 729/1512 | 48.21% | 1.101768 |
| Weighted-median bias half-life 20; share 1; size 0.1 | 564/1116 | 50.54% | 1.139465 | 729/1512 | 48.21% | 1.093513 |
| Weighted-median bias half-life 20; share 1; size 0.25 | 564/1116 | 50.54% | 1.138960 | 729/1512 | 48.21% | 1.094443 |
| Weighted-median bias half-life 20; share 1; size 0.5 | 564/1116 | 50.54% | 1.139263 | 729/1512 | 48.21% | 1.096399 |
| Weighted-median bias half-life 20; share 1; size 0.75 | 564/1116 | 50.54% | 1.140990 | 729/1512 | 48.21% | 1.099007 |
| Weighted-median bias half-life 20; share 1; size 1 | 564/1116 | 50.54% | 1.144182 | 729/1512 | 48.21% | 1.102060 |
| Weighted-median bias half-life 40; share 0.5; size 0.1 | 544/1116 | 48.75% | 1.139602 | 732/1512 | 48.41% | 1.093434 |
| Weighted-median bias half-life 40; share 0.5; size 0.25 | 544/1116 | 48.75% | 1.139306 | 732/1512 | 48.41% | 1.094266 |
| Weighted-median bias half-life 40; share 0.5; size 0.5 | 544/1116 | 48.75% | 1.139659 | 732/1512 | 48.41% | 1.096089 |
| Weighted-median bias half-life 40; share 0.5; size 0.75 | 544/1116 | 48.75% | 1.141179 | 732/1512 | 48.41% | 1.098620 |
| Weighted-median bias half-life 40; share 0.5; size 1 | 544/1116 | 48.75% | 1.144217 | 732/1512 | 48.41% | 1.101647 |
| Weighted-median bias half-life 40; share 1; size 0.1 | 546/1116 | 48.92% | 1.139619 | 734/1512 | 48.54% | 1.093452 |
| Weighted-median bias half-life 40; share 1; size 0.25 | 546/1116 | 48.92% | 1.139362 | 734/1512 | 48.54% | 1.094308 |
| Weighted-median bias half-life 40; share 1; size 0.5 | 546/1116 | 48.92% | 1.139879 | 734/1512 | 48.54% | 1.096152 |
| Weighted-median bias half-life 40; share 1; size 0.75 | 546/1116 | 48.92% | 1.141718 | 734/1512 | 48.54% | 1.098702 |
| Weighted-median bias half-life 40; share 1; size 1 | 546/1116 | 48.92% | 1.145117 | 734/1512 | 48.54% | 1.101723 |
| Weighted-median bias half-life 80; share 0.5; size 0.1 | 544/1116 | 48.75% | 1.139596 | 732/1512 | 48.41% | 1.093434 |
| Weighted-median bias half-life 80; share 0.5; size 0.25 | 544/1116 | 48.75% | 1.139287 | 732/1512 | 48.41% | 1.094266 |
| Weighted-median bias half-life 80; share 0.5; size 0.5 | 544/1116 | 48.75% | 1.139611 | 732/1512 | 48.41% | 1.096089 |
| Weighted-median bias half-life 80; share 0.5; size 0.75 | 544/1116 | 48.75% | 1.141032 | 732/1512 | 48.41% | 1.098620 |
| Weighted-median bias half-life 80; share 0.5; size 1 | 544/1116 | 48.75% | 1.143965 | 732/1512 | 48.41% | 1.101647 |
| Weighted-median bias half-life 80; share 1; size 0.1 | 548/1116 | 49.10% | 1.139607 | 734/1512 | 48.54% | 1.093452 |
| Weighted-median bias half-life 80; share 1; size 0.25 | 548/1116 | 49.10% | 1.139323 | 734/1512 | 48.54% | 1.094308 |
| Weighted-median bias half-life 80; share 1; size 0.5 | 548/1116 | 49.10% | 1.139714 | 734/1512 | 48.54% | 1.096152 |
| Weighted-median bias half-life 80; share 1; size 0.75 | 548/1116 | 49.10% | 1.141323 | 734/1512 | 48.54% | 1.098702 |
| Weighted-median bias half-life 80; share 1; size 1 | 548/1116 | 49.10% | 1.144471 | 734/1512 | 48.54% | 1.101723 |
| Validation-tuned global shrinkage | 547/1116 | 49.01% | 1.144992 | 737/1512 | 48.74% | 1.094224 |
| **Affine slope 0.1 with calibrated intercept** | **605/1116** | **54.21%** | **1.137441** | **777/1512** | **51.39%** | **1.092923** |
| Affine slope 0.25 with calibrated intercept | 601/1116 | 53.85% | 1.136344 | 778/1512 | 51.46% | 1.093877 |
| Affine slope 0.5 with calibrated intercept | 581/1116 | 52.06% | 1.137189 | 771/1512 | 50.99% | 1.095766 |
| Affine slope 0.75 with calibrated intercept | 546/1116 | 48.92% | 1.139906 | 743/1512 | 49.14% | 1.098423 |
| Affine slope 1 with calibrated intercept | 547/1116 | 49.01% | 1.143546 | 737/1512 | 48.74% | 1.101586 |
| Affine slope 1.5 with calibrated intercept | 543/1116 | 48.66% | 1.150107 | 732/1512 | 48.41% | 1.109464 |
| Affine slope 2 with calibrated intercept | 552/1116 | 49.46% | 1.159286 | 725/1512 | 47.95% | 1.118736 |
| CatBoost direction; reversal confidence 0.5; size 0.1 | 576/1116 | 51.61% | 1.139370 | 771/1512 | 50.99% | 1.092671 |
| CatBoost direction; reversal confidence 0.5; size 0.25 | 576/1116 | 51.61% | 1.138624 | 771/1512 | 50.99% | 1.092357 |
| CatBoost direction; reversal confidence 0.5; size 0.5 | 576/1116 | 51.61% | 1.138177 | 771/1512 | 50.99% | 1.092291 |
| CatBoost direction; reversal confidence 0.5; size 0.75 | 576/1116 | 51.61% | 1.138774 | 771/1512 | 50.99% | 1.092986 |
| CatBoost direction; reversal confidence 0.5; size 1 | 576/1116 | 51.61% | 1.140674 | 771/1512 | 50.99% | 1.094208 |
| CatBoost direction; reversal confidence 0.525; size 0.1 | 541/1116 | 48.48% | 1.139519 | 753/1512 | 49.80% | 1.093238 |
| CatBoost direction; reversal confidence 0.525; size 0.25 | 541/1116 | 48.48% | 1.139006 | 753/1512 | 49.80% | 1.093772 |
| CatBoost direction; reversal confidence 0.525; size 0.5 | 541/1116 | 48.48% | 1.138903 | 753/1512 | 49.80% | 1.095121 |
| CatBoost direction; reversal confidence 0.525; size 0.75 | 541/1116 | 48.48% | 1.139807 | 753/1512 | 49.80% | 1.097183 |
| CatBoost direction; reversal confidence 0.525; size 1 | 541/1116 | 48.48% | 1.141989 | 753/1512 | 49.80% | 1.099722 |
| CatBoost direction; reversal confidence 0.55; size 0.1 | 539/1116 | 48.30% | 1.139597 | 743/1512 | 49.14% | 1.093421 |
| CatBoost direction; reversal confidence 0.55; size 0.25 | 539/1116 | 48.30% | 1.139207 | 743/1512 | 49.14% | 1.094236 |
| CatBoost direction; reversal confidence 0.55; size 0.5 | 539/1116 | 48.30% | 1.139340 | 743/1512 | 49.14% | 1.096054 |
| CatBoost direction; reversal confidence 0.55; size 0.75 | 539/1116 | 48.30% | 1.140556 | 743/1512 | 49.14% | 1.098583 |
| CatBoost direction; reversal confidence 0.55; size 1 | 539/1116 | 48.30% | 1.143197 | 743/1512 | 49.14% | 1.101607 |
| CatBoost direction; reversal confidence 0.575; size 0.1 | 538/1116 | 48.21% | 1.139695 | 739/1512 | 48.88% | 1.093410 |
| CatBoost direction; reversal confidence 0.575; size 0.25 | 538/1116 | 48.21% | 1.139511 | 739/1512 | 48.88% | 1.094207 |
| CatBoost direction; reversal confidence 0.575; size 0.5 | 538/1116 | 48.21% | 1.140030 | 739/1512 | 48.88% | 1.095996 |
| CatBoost direction; reversal confidence 0.575; size 0.75 | 538/1116 | 48.21% | 1.141581 | 739/1512 | 48.88% | 1.098496 |
| CatBoost direction; reversal confidence 0.575; size 1 | 538/1116 | 48.21% | 1.144557 | 739/1512 | 48.88% | 1.101492 |
| CatBoost direction; reversal confidence 0.6; size 0.1 | 548/1116 | 49.10% | 1.139583 | 738/1512 | 48.81% | 1.093415 |
| CatBoost direction; reversal confidence 0.6; size 0.25 | 548/1116 | 49.10% | 1.139245 | 738/1512 | 48.81% | 1.094220 |
| CatBoost direction; reversal confidence 0.6; size 0.5 | 548/1116 | 49.10% | 1.139510 | 738/1512 | 48.81% | 1.096022 |
| CatBoost direction; reversal confidence 0.6; size 0.75 | 548/1116 | 49.10% | 1.140807 | 738/1512 | 48.81% | 1.098535 |
| CatBoost direction; reversal confidence 0.6; size 1 | 548/1116 | 49.10% | 1.143528 | 738/1512 | 48.81% | 1.101570 |
| CatBoost direction; reversal confidence 0.65; size 0.1 | 547/1116 | 49.01% | 1.139585 | 737/1512 | 48.74% | 1.093416 |
| CatBoost direction; reversal confidence 0.65; size 0.25 | 547/1116 | 49.01% | 1.139250 | 737/1512 | 48.74% | 1.094224 |
| CatBoost direction; reversal confidence 0.65; size 0.5 | 547/1116 | 49.01% | 1.139519 | 737/1512 | 48.74% | 1.096030 |
| CatBoost direction; reversal confidence 0.65; size 0.75 | 547/1116 | 49.01% | 1.140821 | 737/1512 | 48.74% | 1.098547 |
| CatBoost direction; reversal confidence 0.65; size 1 | 547/1116 | 49.01% | 1.143546 | 737/1512 | 48.74% | 1.101586 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.1 | 578/1116 | 51.79% | 1.140117 | 778/1512 | 51.46% | 1.092766 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.25 | 578/1116 | 51.79% | 1.140596 | 778/1512 | 51.46% | 1.092669 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.5 | 578/1116 | 51.79% | 1.142245 | 778/1512 | 51.46% | 1.093058 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 0.75 | 578/1116 | 51.79% | 1.144905 | 778/1512 | 51.46% | 1.094442 |
| Pooled logistic C=0.1; reversal confidence 0.5; size 1 | 578/1116 | 51.79% | 1.148463 | 778/1512 | 51.46% | 1.096272 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.1 | 572/1116 | 51.25% | 1.139981 | 743/1512 | 49.14% | 1.092872 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.25 | 572/1116 | 51.25% | 1.140292 | 743/1512 | 49.14% | 1.092916 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.5 | 572/1116 | 51.25% | 1.141668 | 743/1512 | 49.14% | 1.093459 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 0.75 | 572/1116 | 51.25% | 1.143970 | 743/1512 | 49.14% | 1.095024 |
| Pooled logistic C=0.1; reversal confidence 0.525; size 1 | 572/1116 | 51.25% | 1.147247 | 743/1512 | 49.14% | 1.097112 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.1 | 550/1116 | 49.28% | 1.139754 | 743/1512 | 49.14% | 1.092857 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.25 | 550/1116 | 49.28% | 1.139694 | 743/1512 | 49.14% | 1.092826 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.5 | 550/1116 | 49.28% | 1.140515 | 743/1512 | 49.14% | 1.093311 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 0.75 | 550/1116 | 49.28% | 1.142302 | 743/1512 | 49.14% | 1.094860 |
| Pooled logistic C=0.1; reversal confidence 0.55; size 1 | 550/1116 | 49.28% | 1.145411 | 743/1512 | 49.14% | 1.096934 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.1 | 539/1116 | 48.30% | 1.139883 | 745/1512 | 49.27% | 1.092870 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.25 | 539/1116 | 48.30% | 1.139951 | 745/1512 | 49.27% | 1.092859 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.5 | 539/1116 | 48.30% | 1.140863 | 745/1512 | 49.27% | 1.093354 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 0.75 | 539/1116 | 48.30% | 1.142808 | 745/1512 | 49.27% | 1.094902 |
| Pooled logistic C=0.1; reversal confidence 0.575; size 1 | 539/1116 | 48.30% | 1.146139 | 745/1512 | 49.27% | 1.096974 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.1 | 546/1116 | 48.92% | 1.139629 | 740/1512 | 48.94% | 1.093278 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.25 | 546/1116 | 48.92% | 1.139360 | 740/1512 | 48.94% | 1.093877 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.5 | 546/1116 | 48.92% | 1.139740 | 740/1512 | 48.94% | 1.095372 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 0.75 | 546/1116 | 48.92% | 1.141152 | 740/1512 | 48.94% | 1.097826 |
| Pooled logistic C=0.1; reversal confidence 0.6; size 1 | 546/1116 | 48.92% | 1.143989 | 740/1512 | 48.94% | 1.100802 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.1 | 547/1116 | 49.01% | 1.139564 | 738/1512 | 48.81% | 1.093303 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.25 | 547/1116 | 49.01% | 1.139196 | 738/1512 | 48.81% | 1.093940 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.5 | 547/1116 | 49.01% | 1.139412 | 738/1512 | 48.81% | 1.095498 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 0.75 | 547/1116 | 49.01% | 1.140660 | 738/1512 | 48.81% | 1.098015 |
| Pooled logistic C=0.1; reversal confidence 0.65; size 1 | 547/1116 | 49.01% | 1.143332 | 738/1512 | 48.81% | 1.101054 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.1 | 571/1116 | 51.16% | 1.140071 | 782/1512 | 51.72% | 1.092703 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.25 | 571/1116 | 51.16% | 1.140494 | 782/1512 | 51.72% | 1.092513 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.5 | 571/1116 | 51.16% | 1.142053 | 782/1512 | 51.72% | 1.092700 |
| Pooled logistic C=1; reversal confidence 0.5; size 0.75 | 571/1116 | 51.16% | 1.144628 | 782/1512 | 51.72% | 1.093799 |
| Pooled logistic C=1; reversal confidence 0.5; size 1 | 571/1116 | 51.16% | 1.148409 | 782/1512 | 51.72% | 1.095400 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.1 | 568/1116 | 50.90% | 1.140357 | 748/1512 | 49.47% | 1.092837 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.25 | 568/1116 | 50.90% | 1.141222 | 748/1512 | 49.47% | 1.092828 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.5 | 568/1116 | 50.90% | 1.143408 | 748/1512 | 49.47% | 1.093283 |
| Pooled logistic C=1; reversal confidence 0.525; size 0.75 | 568/1116 | 50.90% | 1.146582 | 748/1512 | 49.47% | 1.094761 |
| Pooled logistic C=1; reversal confidence 0.525; size 1 | 568/1116 | 50.90% | 1.150758 | 748/1512 | 49.47% | 1.096737 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.1 | 545/1116 | 48.84% | 1.140515 | 750/1512 | 49.60% | 1.092864 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.25 | 545/1116 | 48.84% | 1.141495 | 750/1512 | 49.60% | 1.092843 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.5 | 545/1116 | 48.84% | 1.143767 | 750/1512 | 49.60% | 1.093346 |
| Pooled logistic C=1; reversal confidence 0.55; size 0.75 | 545/1116 | 48.84% | 1.147024 | 750/1512 | 49.60% | 1.094913 |
| Pooled logistic C=1; reversal confidence 0.55; size 1 | 545/1116 | 48.84% | 1.151329 | 750/1512 | 49.60% | 1.097005 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.1 | 534/1116 | 47.85% | 1.140580 | 739/1512 | 48.88% | 1.092860 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.25 | 534/1116 | 47.85% | 1.141617 | 739/1512 | 48.88% | 1.092834 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.5 | 534/1116 | 47.85% | 1.143863 | 739/1512 | 48.88% | 1.093304 |
| Pooled logistic C=1; reversal confidence 0.575; size 0.75 | 534/1116 | 47.85% | 1.147140 | 739/1512 | 48.88% | 1.094799 |
| Pooled logistic C=1; reversal confidence 0.575; size 1 | 534/1116 | 47.85% | 1.151471 | 739/1512 | 48.88% | 1.096815 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.1 | 544/1116 | 48.75% | 1.139812 | 738/1512 | 48.81% | 1.093295 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.25 | 544/1116 | 48.75% | 1.139817 | 738/1512 | 48.81% | 1.093920 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.5 | 544/1116 | 48.75% | 1.140654 | 738/1512 | 48.81% | 1.095458 |
| Pooled logistic C=1; reversal confidence 0.6; size 0.75 | 544/1116 | 48.75% | 1.142522 | 738/1512 | 48.81% | 1.097955 |
| Pooled logistic C=1; reversal confidence 0.6; size 1 | 544/1116 | 48.75% | 1.145816 | 738/1512 | 48.81% | 1.100974 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.1 | 547/1116 | 49.01% | 1.139564 | 738/1512 | 48.81% | 1.093303 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.25 | 547/1116 | 49.01% | 1.139196 | 738/1512 | 48.81% | 1.093940 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.5 | 547/1116 | 49.01% | 1.139412 | 738/1512 | 48.81% | 1.095498 |
| Pooled logistic C=1; reversal confidence 0.65; size 0.75 | 547/1116 | 49.01% | 1.140660 | 738/1512 | 48.81% | 1.098015 |
| Pooled logistic C=1; reversal confidence 0.65; size 1 | 547/1116 | 49.01% | 1.143332 | 738/1512 | 48.81% | 1.101054 |
| Stock logistic; reversal confidence 0.5; size 0.1 | 575/1116 | 51.52% | 1.139476 | 778/1512 | 51.46% | 1.093205 |
| Stock logistic; reversal confidence 0.5; size 0.25 | 575/1116 | 51.52% | 1.139052 | 778/1512 | 51.46% | 1.093731 |
| Stock logistic; reversal confidence 0.5; size 0.5 | 575/1116 | 51.52% | 1.139443 | 778/1512 | 51.46% | 1.095072 |
| Stock logistic; reversal confidence 0.5; size 0.75 | 575/1116 | 51.52% | 1.140841 | 778/1512 | 51.46% | 1.097158 |
| Stock logistic; reversal confidence 0.5; size 1 | 575/1116 | 51.52% | 1.143089 | 778/1512 | 51.46% | 1.099794 |
| Stock logistic; reversal confidence 0.525; size 0.1 | 567/1116 | 50.81% | 1.139695 | 774/1512 | 51.19% | 1.093155 |
| Stock logistic; reversal confidence 0.525; size 0.25 | 567/1116 | 50.81% | 1.139599 | 774/1512 | 51.19% | 1.093605 |
| Stock logistic; reversal confidence 0.525; size 0.5 | 567/1116 | 50.81% | 1.140620 | 774/1512 | 51.19% | 1.094791 |
| Stock logistic; reversal confidence 0.525; size 0.75 | 567/1116 | 50.81% | 1.142426 | 774/1512 | 51.19% | 1.096670 |
| Stock logistic; reversal confidence 0.525; size 1 | 567/1116 | 50.81% | 1.145068 | 774/1512 | 51.19% | 1.099075 |
| Stock logistic; reversal confidence 0.55; size 0.1 | 572/1116 | 51.25% | 1.139703 | 782/1512 | 51.72% | 1.093064 |
| Stock logistic; reversal confidence 0.55; size 0.25 | 572/1116 | 51.25% | 1.139649 | 782/1512 | 51.72% | 1.093374 |
| Stock logistic; reversal confidence 0.55; size 0.5 | 572/1116 | 51.25% | 1.140764 | 782/1512 | 51.72% | 1.094366 |
| Stock logistic; reversal confidence 0.55; size 0.75 | 572/1116 | 51.25% | 1.142788 | 782/1512 | 51.72% | 1.096112 |
| Stock logistic; reversal confidence 0.55; size 1 | 572/1116 | 51.25% | 1.145613 | 782/1512 | 51.72% | 1.098411 |
| Stock logistic; reversal confidence 0.575; size 0.1 | 576/1116 | 51.61% | 1.139515 | 753/1512 | 49.80% | 1.093435 |
| Stock logistic; reversal confidence 0.575; size 0.25 | 576/1116 | 51.61% | 1.139193 | 753/1512 | 49.80% | 1.094234 |
| Stock logistic; reversal confidence 0.575; size 0.5 | 576/1116 | 51.61% | 1.139786 | 753/1512 | 49.80% | 1.095986 |
| Stock logistic; reversal confidence 0.575; size 0.75 | 576/1116 | 51.61% | 1.141304 | 753/1512 | 49.80% | 1.098446 |
| Stock logistic; reversal confidence 0.575; size 1 | 576/1116 | 51.61% | 1.143674 | 753/1512 | 49.80% | 1.101409 |
| Stock logistic; reversal confidence 0.6; size 0.1 | 560/1116 | 50.18% | 1.139306 | 745/1512 | 49.27% | 1.093419 |
| Stock logistic; reversal confidence 0.6; size 0.25 | 560/1116 | 50.18% | 1.138662 | 745/1512 | 49.27% | 1.094192 |
| Stock logistic; reversal confidence 0.6; size 0.5 | 560/1116 | 50.18% | 1.138608 | 745/1512 | 49.27% | 1.095930 |
| Stock logistic; reversal confidence 0.6; size 0.75 | 560/1116 | 50.18% | 1.139541 | 745/1512 | 49.27% | 1.098404 |
| Stock logistic; reversal confidence 0.6; size 1 | 560/1116 | 50.18% | 1.141576 | 745/1512 | 49.27% | 1.101380 |
| Stock logistic; reversal confidence 0.65; size 0.1 | 553/1116 | 49.55% | 1.139886 | 735/1512 | 48.61% | 1.093379 |
| Stock logistic; reversal confidence 0.65; size 0.25 | 553/1116 | 49.55% | 1.140003 | 735/1512 | 48.61% | 1.094130 |
| Stock logistic; reversal confidence 0.65; size 0.5 | 553/1116 | 49.55% | 1.141025 | 735/1512 | 48.61% | 1.095841 |
| Stock logistic; reversal confidence 0.65; size 0.75 | 553/1116 | 49.55% | 1.143080 | 735/1512 | 48.61% | 1.098292 |
| Stock logistic; reversal confidence 0.65; size 1 | 553/1116 | 49.55% | 1.146343 | 735/1512 | 48.61% | 1.101268 |

Best strict qualifier: ('Affine slope 0.1 with calibrated intercept', ((1.1374413065592854, 605, 1116), (1.09292267518065, 777, 1512))).
Pooled CatBoost direction classifier is an added signal in hybrid variants, not the baseline regressor.
No live model was changed.

## Baseline reproducibility and simple controls

Baseline audit: this run refits the named algorithm on the current frozen snapshot, with the application's sorted pool symbols. It does NOT reproduce the older report's later baseline (1.0986 pp MAE, 51.32% direction). The refitted baseline here is 1.101586 pp and 48.74%; do not treat the two reports as identical-baseline replications. The unsorted preliminary run is preserved separately and excluded from winner selection.

| Control / candidate | Earlier direction | Earlier MAE (pp) | Later direction | Later MAE (pp) |
|---|---:|---:|---:|---:|
| Always up (direction only) | 54.03% (603/1116) | Not a magnitude forecast | 51.46% (778/1512) | Not a magnitude forecast |
| Zero-return forecast | 0.18% (2/1116) | 1.140117 | 0.26% (4/1512) | 1.092928 |
| **BEST qualifying variant: 0.10 raw scale + recalibrated offset** | **54.21% (605/1116)** | **1.137441** | **51.39% (777/1512)** | **1.092923** |

The winner beats always-up by two calls earlier and loses by one call later. Its later MAE is only about 0.000005 percentage points below the zero-return control. This is not sufficient evidence of a useful generalizing advantage.

Winner formula: prediction = 0.10 * raw CatBoost return + median_daily(median_stock(actual calibration return - 0.10 * raw calibration return)). This recomputes the offset after scaling; it is not merely multiplying the old corrected forecast by 0.10.

367 distinct configurations were rerun using canonical app pool ordering. The preliminary noncanonical-order pass is retained in preliminary_input_order and is not part of the 367 canonical result rows. The live model and original trained artifact are unchanged.
