# Refinements of 40-session stock-bias weighting / 75% blend / 10% raw

Uses the previous experiment's frozen forecast/data snapshot, SHA256 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. Baseline reproduced exactly. Earlier 2024-11-06–2025-08-08 (1116 forecasts); later 2025-11-05–2026-11-05 (1512 forecasts). Same original six stocks and next-session open-to-close target. No new data downloads, model refits, or live-model changes.

Global bias is the median daily stock-median residual; stock bias is the individual stock median residual at each candidate slope. All corrections, thresholds and group boundaries use pre-evaluation training/calibration rows. Fixed alternatives are selected on reused evaluation dates and are exploratory, not fresh validation. Strict qualifiers must increase correct directions and lower MAE in EACH period; rank qualifiers by total correct calls, then pooled MAE.

Tested 7892 alternatives; 39 strict qualifiers.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| Baseline: 40-session stock weighting, 75% blend, 10% raw | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Zero return | 2/1116 | 0.18% | 1.140117 | 4/1512 | 0.26% | 1.092928 |
| Slope 0.06; half 15; weighted share 0.5; global share 0.35 | 595/1116 | 53.32% | 1.137025 | 804/1512 | 53.17% | 1.091161 |
| Slope 0.06; half 15; weighted share 0.5; global share 0.425 | 597/1116 | 53.49% | 1.136738 | 803/1512 | 53.11% | 1.091060 |
| Slope 0.06; half 15; weighted share 0.5; global share 0.5 | 598/1116 | 53.58% | 1.136528 | 803/1512 | 53.11% | 1.091049 |
| Slope 0.06; half 15; weighted share 0.5; global share 0.575 | 601/1116 | 53.85% | 1.136367 | 787/1512 | 52.05% | 1.091121 |
| Slope 0.06; half 15; weighted share 0.5; global share 0.65 | 604/1116 | 54.12% | 1.136342 | 780/1512 | 51.59% | 1.091276 |
| Slope 0.06; half 15; weighted share 0.6; global share 0.35 | 594/1116 | 53.23% | 1.137299 | 805/1512 | 53.24% | 1.090956 |
| Slope 0.06; half 15; weighted share 0.6; global share 0.425 | 597/1116 | 53.49% | 1.136940 | 804/1512 | 53.17% | 1.090860 |
| Slope 0.06; half 15; weighted share 0.6; global share 0.5 | 591/1116 | 52.96% | 1.136683 | 804/1512 | 53.17% | 1.090862 |
| Slope 0.06; half 15; weighted share 0.6; global share 0.575 | 598/1116 | 53.58% | 1.136506 | 792/1512 | 52.38% | 1.090981 |
| Slope 0.06; half 15; weighted share 0.6; global share 0.65 | 595/1116 | 53.32% | 1.136414 | 782/1512 | 51.72% | 1.091171 |
| Slope 0.06; half 15; weighted share 0.65; global share 0.35 | 591/1116 | 52.96% | 1.137443 | 805/1512 | 53.24% | 1.090857 |
| Slope 0.06; half 15; weighted share 0.65; global share 0.425 | 593/1116 | 53.14% | 1.137068 | 804/1512 | 53.17% | 1.090777 |
| Slope 0.06; half 15; weighted share 0.65; global share 0.5 | 594/1116 | 53.23% | 1.136761 | 806/1512 | 53.31% | 1.090776 |
| Slope 0.06; half 15; weighted share 0.65; global share 0.575 | 592/1116 | 53.05% | 1.136581 | 793/1512 | 52.45% | 1.090914 |
| Slope 0.06; half 15; weighted share 0.65; global share 0.65 | 596/1116 | 53.41% | 1.136463 | 789/1512 | 52.18% | 1.091122 |
| Slope 0.06; half 15; weighted share 0.7; global share 0.35 | 593/1116 | 53.14% | 1.137597 | 805/1512 | 53.24% | 1.090762 |
| Slope 0.06; half 15; weighted share 0.7; global share 0.425 | 589/1116 | 52.78% | 1.137196 | 805/1512 | 53.24% | 1.090696 |
| Slope 0.06; half 15; weighted share 0.7; global share 0.5 | 593/1116 | 53.14% | 1.136854 | 807/1512 | 53.37% | 1.090702 |
| Slope 0.06; half 15; weighted share 0.7; global share 0.575 | 591/1116 | 52.96% | 1.136659 | 793/1512 | 52.45% | 1.090849 |
| Slope 0.06; half 15; weighted share 0.7; global share 0.65 | 596/1116 | 53.41% | 1.136525 | 787/1512 | 52.05% | 1.091076 |
| Slope 0.06; half 15; weighted share 0.75; global share 0.35 | 588/1116 | 52.69% | 1.137751 | 805/1512 | 53.24% | 1.090681 |
| Slope 0.06; half 15; weighted share 0.75; global share 0.425 | 592/1116 | 53.05% | 1.137328 | 805/1512 | 53.24% | 1.090617 |
| Slope 0.06; half 15; weighted share 0.75; global share 0.5 | 587/1116 | 52.60% | 1.136976 | 806/1512 | 53.31% | 1.090646 |
| Slope 0.06; half 15; weighted share 0.75; global share 0.575 | 592/1116 | 53.05% | 1.136739 | 792/1512 | 52.38% | 1.090792 |
| Slope 0.06; half 15; weighted share 0.75; global share 0.65 | 592/1116 | 53.05% | 1.136590 | 792/1512 | 52.38% | 1.091030 |
| Slope 0.06; half 15; weighted share 0.8; global share 0.35 | 588/1116 | 52.69% | 1.137905 | 805/1512 | 53.24% | 1.090602 |
| Slope 0.06; half 15; weighted share 0.8; global share 0.425 | 591/1116 | 52.96% | 1.137463 | 805/1512 | 53.24% | 1.090542 |
| Slope 0.06; half 15; weighted share 0.8; global share 0.5 | 590/1116 | 52.87% | 1.137102 | 806/1512 | 53.31% | 1.090595 |
| Slope 0.06; half 15; weighted share 0.8; global share 0.575 | 592/1116 | 53.05% | 1.136827 | 794/1512 | 52.51% | 1.090739 |
| Slope 0.06; half 15; weighted share 0.8; global share 0.65 | 594/1116 | 53.23% | 1.136656 | 792/1512 | 52.38% | 1.090986 |
| Slope 0.06; half 15; weighted share 0.85; global share 0.35 | 585/1116 | 52.42% | 1.138071 | 805/1512 | 53.24% | 1.090523 |
| Slope 0.06; half 15; weighted share 0.85; global share 0.425 | 588/1116 | 52.69% | 1.137598 | 805/1512 | 53.24% | 1.090479 |
| Slope 0.06; half 15; weighted share 0.85; global share 0.5 | 592/1116 | 53.05% | 1.137230 | 807/1512 | 53.37% | 1.090547 |
| Slope 0.06; half 15; weighted share 0.85; global share 0.575 | 592/1116 | 53.05% | 1.136920 | 795/1512 | 52.58% | 1.090689 |
| Slope 0.06; half 15; weighted share 0.85; global share 0.65 | 598/1116 | 53.58% | 1.136721 | 796/1512 | 52.65% | 1.090944 |
| Slope 0.06; half 15; weighted share 0.9; global share 0.35 | 579/1116 | 51.88% | 1.138264 | 805/1512 | 53.24% | 1.090453 |
| Slope 0.06; half 15; weighted share 0.9; global share 0.425 | 584/1116 | 52.33% | 1.137733 | 805/1512 | 53.24% | 1.090428 |
| Slope 0.06; half 15; weighted share 0.9; global share 0.5 | 594/1116 | 53.23% | 1.137366 | 807/1512 | 53.37% | 1.090502 |
| Slope 0.06; half 15; weighted share 0.9; global share 0.575 | 593/1116 | 53.14% | 1.137033 | 794/1512 | 52.51% | 1.090651 |
| Slope 0.06; half 15; weighted share 0.9; global share 0.65 | 601/1116 | 53.85% | 1.136786 | 795/1512 | 52.58% | 1.090903 |
| Slope 0.06; half 15; weighted share 1; global share 0.35 | 578/1116 | 51.79% | 1.138729 | 805/1512 | 53.24% | 1.090412 |
| Slope 0.06; half 15; weighted share 1; global share 0.425 | 584/1116 | 52.33% | 1.138066 | 805/1512 | 53.24% | 1.090342 |
| Slope 0.06; half 15; weighted share 1; global share 0.5 | 587/1116 | 52.60% | 1.137647 | 807/1512 | 53.37% | 1.090422 |
| Slope 0.06; half 15; weighted share 1; global share 0.575 | 606/1116 | 54.30% | 1.137261 | 794/1512 | 52.51% | 1.090593 |
| Slope 0.06; half 15; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136934 | 795/1512 | 52.58% | 1.090830 |
| Slope 0.06; half 20; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136566 | 805/1512 | 53.24% | 1.091127 |
| Slope 0.06; half 20; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136307 | 802/1512 | 53.04% | 1.091045 |
| Slope 0.06; half 20; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136143 | 804/1512 | 53.17% | 1.091032 |
| Slope 0.06; half 20; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136076 | 783/1512 | 51.79% | 1.091101 |
| Slope 0.06; half 20; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136141 | 780/1512 | 51.59% | 1.091245 |
| Slope 0.06; half 20; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136648 | 804/1512 | 53.17% | 1.090912 |
| Slope 0.06; half 20; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136372 | 805/1512 | 53.24% | 1.090821 |
| Slope 0.06; half 20; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136197 | 805/1512 | 53.24% | 1.090828 |
| Slope 0.06; half 20; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136104 | 786/1512 | 51.98% | 1.090947 |
| Slope 0.06; half 20; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136139 | 781/1512 | 51.65% | 1.091129 |
| Slope 0.06; half 20; weighted share 0.65; global share 0.35 | 598/1116 | 53.58% | 1.136705 | 805/1512 | 53.24% | 1.090807 |
| Slope 0.06; half 20; weighted share 0.65; global share 0.425 | 606/1116 | 54.30% | 1.136420 | 804/1512 | 53.17% | 1.090726 |
| Slope 0.06; half 20; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136230 | 805/1512 | 53.24% | 1.090738 |
| Slope 0.06; half 20; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136124 | 790/1512 | 52.25% | 1.090870 |
| Slope 0.06; half 20; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136138 | 781/1512 | 51.65% | 1.091073 |
| Slope 0.06; half 20; weighted share 0.7; global share 0.35 | 595/1116 | 53.32% | 1.136781 | 805/1512 | 53.24% | 1.090702 |
| Slope 0.06; half 20; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136468 | 804/1512 | 53.17% | 1.090636 |
| Slope 0.06; half 20; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136267 | 806/1512 | 53.31% | 1.090652 |
| Slope 0.06; half 20; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136162 | 794/1512 | 52.51% | 1.090797 |
| Slope 0.06; half 20; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136142 | 790/1512 | 52.25% | 1.091018 |
| Slope 0.06; half 20; weighted share 0.75; global share 0.35 | 595/1116 | 53.32% | 1.136859 | 805/1512 | 53.24% | 1.090599 |
| Slope 0.06; half 20; weighted share 0.75; global share 0.425 | 597/1116 | 53.49% | 1.136516 | 805/1512 | 53.24% | 1.090549 |
| Slope 0.06; half 20; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136319 | 807/1512 | 53.37% | 1.090574 |
| Slope 0.06; half 20; weighted share 0.75; global share 0.575 | 605/1116 | 54.21% | 1.136199 | 793/1512 | 52.45% | 1.090726 |
| Slope 0.06; half 20; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136159 | 788/1512 | 52.12% | 1.090965 |
| Slope 0.06; half 20; weighted share 0.8; global share 0.35 | 587/1116 | 52.60% | 1.136941 | 805/1512 | 53.24% | 1.090505 |
| Slope 0.06; half 20; weighted share 0.8; global share 0.425 | 595/1116 | 53.32% | 1.136580 | 805/1512 | 53.24% | 1.090462 |
| Slope 0.06; half 20; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136375 | 806/1512 | 53.31% | 1.090509 |
| Slope 0.06; half 20; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136240 | 792/1512 | 52.38% | 1.090661 |
| Slope 0.06; half 20; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136178 | 789/1512 | 52.18% | 1.090914 |
| Slope 0.06; half 20; weighted share 0.85; global share 0.35 | 592/1116 | 53.05% | 1.137026 | 805/1512 | 53.24% | 1.090415 |
| Slope 0.06; half 20; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136650 | 805/1512 | 53.24% | 1.090380 |
| Slope 0.06; half 20; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136434 | 806/1512 | 53.31% | 1.090445 |
| Slope 0.06; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136289 | 794/1512 | 52.51% | 1.090599 |
| Slope 0.06; half 20; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136197 | 792/1512 | 52.38% | 1.090864 |
| Slope 0.06; half 20; weighted share 0.9; global share 0.35 | 586/1116 | 52.51% | 1.137115 | 805/1512 | 53.24% | 1.090327 |
| Slope 0.06; half 20; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.136725 | 805/1512 | 53.24% | 1.090306 |
| Slope 0.06; half 20; weighted share 0.9; global share 0.5 | 597/1116 | 53.49% | 1.136493 | 807/1512 | 53.37% | 1.090387 |
| Slope 0.06; half 20; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136339 | 795/1512 | 52.58% | 1.090539 |
| Slope 0.06; half 20; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136228 | 796/1512 | 52.65% | 1.090815 |
| Slope 0.06; half 20; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.137399 | 805/1512 | 53.24% | 1.090181 |
| Slope 0.06; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136906 | 805/1512 | 53.24% | 1.090176 |
| Slope 0.06; half 20; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136638 | 807/1512 | 53.37% | 1.090273 |
| Slope 0.06; half 20; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136439 | 794/1512 | 52.51% | 1.090451 |
| Slope 0.06; half 20; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136305 | 794/1512 | 52.51% | 1.090722 |
| Slope 0.06; half 25; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136680 | 804/1512 | 53.17% | 1.091338 |
| Slope 0.06; half 25; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136401 | 803/1512 | 53.11% | 1.091221 |
| Slope 0.06; half 25; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136268 | 797/1512 | 52.71% | 1.091183 |
| Slope 0.06; half 25; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136215 | 779/1512 | 51.52% | 1.091209 |
| Slope 0.06; half 25; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136252 | 780/1512 | 51.59% | 1.091312 |
| Slope 0.06; half 25; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136785 | 804/1512 | 53.17% | 1.091144 |
| Slope 0.06; half 25; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136484 | 804/1512 | 53.17% | 1.091024 |
| Slope 0.06; half 25; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136302 | 806/1512 | 53.31% | 1.091005 |
| Slope 0.06; half 25; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136239 | 786/1512 | 51.98% | 1.091064 |
| Slope 0.06; half 25; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136272 | 778/1512 | 51.46% | 1.091209 |
| Slope 0.06; half 25; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.136847 | 804/1512 | 53.17% | 1.091054 |
| Slope 0.06; half 25; weighted share 0.65; global share 0.425 | 605/1116 | 54.21% | 1.136540 | 805/1512 | 53.24% | 1.090931 |
| Slope 0.06; half 25; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136332 | 805/1512 | 53.24% | 1.090920 |
| Slope 0.06; half 25; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136259 | 789/1512 | 52.18% | 1.090991 |
| Slope 0.06; half 25; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136283 | 781/1512 | 51.65% | 1.091159 |
| Slope 0.06; half 25; weighted share 0.7; global share 0.35 | 594/1116 | 53.23% | 1.136910 | 805/1512 | 53.24% | 1.090965 |
| Slope 0.06; half 25; weighted share 0.7; global share 0.425 | 597/1116 | 53.49% | 1.136597 | 804/1512 | 53.17% | 1.090854 |
| Slope 0.06; half 25; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136377 | 805/1512 | 53.24% | 1.090842 |
| Slope 0.06; half 25; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136291 | 790/1512 | 52.25% | 1.090923 |
| Slope 0.06; half 25; weighted share 0.7; global share 0.65 | 612/1116 | 54.84% | 1.136293 | 784/1512 | 51.85% | 1.091108 |
| Slope 0.06; half 25; weighted share 0.75; global share 0.35 | 594/1116 | 53.23% | 1.136976 | 805/1512 | 53.24% | 1.090875 |
| Slope 0.06; half 25; weighted share 0.75; global share 0.425 | 597/1116 | 53.49% | 1.136653 | 804/1512 | 53.17% | 1.090780 |
| Slope 0.06; half 25; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136430 | 806/1512 | 53.31% | 1.090764 |
| Slope 0.06; half 25; weighted share 0.75; global share 0.575 | 604/1116 | 54.12% | 1.136324 | 794/1512 | 52.51% | 1.090857 |
| Slope 0.06; half 25; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136309 | 790/1512 | 52.25% | 1.091059 |
| Slope 0.06; half 25; weighted share 0.8; global share 0.35 | 586/1116 | 52.51% | 1.137046 | 805/1512 | 53.24% | 1.090786 |
| Slope 0.06; half 25; weighted share 0.8; global share 0.425 | 595/1116 | 53.32% | 1.136710 | 805/1512 | 53.24% | 1.090707 |
| Slope 0.06; half 25; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136491 | 807/1512 | 53.37% | 1.090692 |
| Slope 0.06; half 25; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136358 | 793/1512 | 52.45% | 1.090791 |
| Slope 0.06; half 25; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136326 | 788/1512 | 52.12% | 1.091011 |
| Slope 0.06; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137137 | 805/1512 | 53.24% | 1.090711 |
| Slope 0.06; half 25; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136767 | 805/1512 | 53.24% | 1.090636 |
| Slope 0.06; half 25; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136556 | 806/1512 | 53.31% | 1.090631 |
| Slope 0.06; half 25; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136409 | 792/1512 | 52.38% | 1.090735 |
| Slope 0.06; half 25; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136343 | 792/1512 | 52.38% | 1.090964 |
| Slope 0.06; half 25; weighted share 0.9; global share 0.35 | 585/1116 | 52.42% | 1.137230 | 805/1512 | 53.24% | 1.090636 |
| Slope 0.06; half 25; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.136830 | 805/1512 | 53.24% | 1.090565 |
| Slope 0.06; half 25; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136622 | 806/1512 | 53.31% | 1.090575 |
| Slope 0.06; half 25; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136461 | 794/1512 | 52.51% | 1.090679 |
| Slope 0.06; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136368 | 794/1512 | 52.51% | 1.090918 |
| Slope 0.06; half 25; weighted share 1; global share 0.35 | 582/1116 | 52.15% | 1.137472 | 805/1512 | 53.24% | 1.090493 |
| Slope 0.06; half 25; weighted share 1; global share 0.425 | 591/1116 | 52.96% | 1.136981 | 805/1512 | 53.24% | 1.090438 |
| Slope 0.06; half 25; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136755 | 807/1512 | 53.37% | 1.090466 |
| Slope 0.06; half 25; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136567 | 795/1512 | 52.58% | 1.090579 |
| Slope 0.06; half 25; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136431 | 796/1512 | 52.65% | 1.090826 |
| Slope 0.06; half 30; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136782 | 804/1512 | 53.17% | 1.091354 |
| Slope 0.06; half 30; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136511 | 803/1512 | 53.11% | 1.091235 |
| Slope 0.06; half 30; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136374 | 797/1512 | 52.71% | 1.091194 |
| Slope 0.06; half 30; weighted share 0.5; global share 0.575 | 609/1116 | 54.57% | 1.136299 | 779/1512 | 51.52% | 1.091217 |
| Slope 0.06; half 30; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136313 | 780/1512 | 51.59% | 1.091315 |
| Slope 0.06; half 30; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136875 | 804/1512 | 53.17% | 1.091164 |
| Slope 0.06; half 30; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136595 | 804/1512 | 53.17% | 1.091040 |
| Slope 0.06; half 30; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136420 | 806/1512 | 53.31% | 1.091018 |
| Slope 0.06; half 30; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136333 | 786/1512 | 51.98% | 1.091074 |
| Slope 0.06; half 30; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136342 | 778/1512 | 51.46% | 1.091212 |
| Slope 0.06; half 30; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.136923 | 804/1512 | 53.17% | 1.091076 |
| Slope 0.06; half 30; weighted share 0.65; global share 0.425 | 605/1116 | 54.21% | 1.136637 | 805/1512 | 53.24% | 1.090948 |
| Slope 0.06; half 30; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136450 | 805/1512 | 53.24% | 1.090934 |
| Slope 0.06; half 30; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136358 | 789/1512 | 52.18% | 1.091002 |
| Slope 0.06; half 30; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136357 | 781/1512 | 51.65% | 1.091162 |
| Slope 0.06; half 30; weighted share 0.7; global share 0.35 | 594/1116 | 53.23% | 1.136970 | 805/1512 | 53.24% | 1.090988 |
| Slope 0.06; half 30; weighted share 0.7; global share 0.425 | 597/1116 | 53.49% | 1.136679 | 804/1512 | 53.17% | 1.090873 |
| Slope 0.06; half 30; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136487 | 805/1512 | 53.24% | 1.090857 |
| Slope 0.06; half 30; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136391 | 790/1512 | 52.25% | 1.090934 |
| Slope 0.06; half 30; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136373 | 784/1512 | 51.85% | 1.091112 |
| Slope 0.06; half 30; weighted share 0.75; global share 0.35 | 594/1116 | 53.23% | 1.137021 | 805/1512 | 53.24% | 1.090900 |
| Slope 0.06; half 30; weighted share 0.75; global share 0.425 | 597/1116 | 53.49% | 1.136721 | 804/1512 | 53.17% | 1.090800 |
| Slope 0.06; half 30; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136528 | 806/1512 | 53.31% | 1.090780 |
| Slope 0.06; half 30; weighted share 0.75; global share 0.575 | 603/1116 | 54.03% | 1.136424 | 794/1512 | 52.51% | 1.090867 |
| Slope 0.06; half 30; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136392 | 790/1512 | 52.25% | 1.091064 |
| Slope 0.06; half 30; weighted share 0.8; global share 0.35 | 592/1116 | 53.05% | 1.137081 | 805/1512 | 53.24% | 1.090813 |
| Slope 0.06; half 30; weighted share 0.8; global share 0.425 | 595/1116 | 53.32% | 1.136764 | 805/1512 | 53.24% | 1.090727 |
| Slope 0.06; half 30; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136576 | 807/1512 | 53.37% | 1.090709 |
| Slope 0.06; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136457 | 793/1512 | 52.45% | 1.090801 |
| Slope 0.06; half 30; weighted share 0.8; global share 0.65 | 607/1116 | 54.39% | 1.136411 | 788/1512 | 52.12% | 1.091016 |
| Slope 0.06; half 30; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137159 | 805/1512 | 53.24% | 1.090739 |
| Slope 0.06; half 30; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136811 | 805/1512 | 53.24% | 1.090657 |
| Slope 0.06; half 30; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136630 | 806/1512 | 53.31% | 1.090649 |
| Slope 0.06; half 30; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136500 | 792/1512 | 52.38% | 1.090745 |
| Slope 0.06; half 30; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136430 | 792/1512 | 52.38% | 1.090969 |
| Slope 0.06; half 30; weighted share 0.9; global share 0.35 | 594/1116 | 53.23% | 1.137237 | 805/1512 | 53.24% | 1.090665 |
| Slope 0.06; half 30; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136864 | 805/1512 | 53.24% | 1.090587 |
| Slope 0.06; half 30; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136687 | 806/1512 | 53.31% | 1.090594 |
| Slope 0.06; half 30; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136546 | 794/1512 | 52.51% | 1.090689 |
| Slope 0.06; half 30; weighted share 0.9; global share 0.65 | 595/1116 | 53.32% | 1.136457 | 794/1512 | 52.51% | 1.090923 |
| Slope 0.06; half 30; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.137409 | 805/1512 | 53.24% | 1.090524 |
| Slope 0.06; half 30; weighted share 1; global share 0.425 | 595/1116 | 53.32% | 1.136995 | 805/1512 | 53.24% | 1.090462 |
| Slope 0.06; half 30; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136803 | 807/1512 | 53.37% | 1.090487 |
| Slope 0.06; half 30; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136647 | 795/1512 | 52.58% | 1.090590 |
| Slope 0.06; half 30; weighted share 1; global share 0.65 | 595/1116 | 53.32% | 1.136518 | 796/1512 | 52.65% | 1.090832 |
| Slope 0.06; half 35; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136842 | 803/1512 | 53.11% | 1.091478 |
| Slope 0.06; half 35; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136537 | 801/1512 | 52.98% | 1.091352 |
| Slope 0.06; half 35; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136398 | 800/1512 | 52.91% | 1.091288 |
| Slope 0.06; half 35; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136307 | 775/1512 | 51.26% | 1.091295 |
| Slope 0.06; half 35; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.136254 | 778/1512 | 51.46% | 1.091367 |
| Slope 0.06; half 35; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136927 | 805/1512 | 53.24% | 1.091294 |
| Slope 0.06; half 35; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136614 | 802/1512 | 53.04% | 1.091170 |
| Slope 0.06; half 35; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136440 | 803/1512 | 53.11% | 1.091131 |
| Slope 0.06; half 35; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136319 | 788/1512 | 52.12% | 1.091167 |
| Slope 0.06; half 35; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.136272 | 781/1512 | 51.65% | 1.091274 |
| Slope 0.06; half 35; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.136970 | 804/1512 | 53.17% | 1.091217 |
| Slope 0.06; half 35; weighted share 0.65; global share 0.425 | 605/1116 | 54.21% | 1.136653 | 804/1512 | 53.17% | 1.091084 |
| Slope 0.06; half 35; weighted share 0.65; global share 0.5 | 609/1116 | 54.57% | 1.136469 | 807/1512 | 53.37% | 1.091054 |
| Slope 0.06; half 35; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136328 | 786/1512 | 51.98% | 1.091102 |
| Slope 0.06; half 35; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136281 | 778/1512 | 51.46% | 1.091229 |
| Slope 0.06; half 35; weighted share 0.7; global share 0.35 | 594/1116 | 53.23% | 1.137014 | 804/1512 | 53.17% | 1.091140 |
| Slope 0.06; half 35; weighted share 0.7; global share 0.425 | 597/1116 | 53.49% | 1.136693 | 805/1512 | 53.24% | 1.091005 |
| Slope 0.06; half 35; weighted share 0.7; global share 0.5 | 605/1116 | 54.21% | 1.136505 | 805/1512 | 53.24% | 1.090980 |
| Slope 0.06; half 35; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136346 | 789/1512 | 52.18% | 1.091042 |
| Slope 0.06; half 35; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136291 | 781/1512 | 51.65% | 1.091184 |
| Slope 0.06; half 35; weighted share 0.75; global share 0.35 | 594/1116 | 53.23% | 1.137057 | 805/1512 | 53.24% | 1.091062 |
| Slope 0.06; half 35; weighted share 0.75; global share 0.425 | 596/1116 | 53.41% | 1.136733 | 804/1512 | 53.17% | 1.090939 |
| Slope 0.06; half 35; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136540 | 805/1512 | 53.24% | 1.090912 |
| Slope 0.06; half 35; weighted share 0.75; global share 0.575 | 606/1116 | 54.30% | 1.136364 | 790/1512 | 52.25% | 1.090983 |
| Slope 0.06; half 35; weighted share 0.75; global share 0.65 | 606/1116 | 54.30% | 1.136301 | 781/1512 | 51.65% | 1.091141 |
| Slope 0.06; half 35; weighted share 0.8; global share 0.35 | 592/1116 | 53.05% | 1.137105 | 805/1512 | 53.24% | 1.090985 |
| Slope 0.06; half 35; weighted share 0.8; global share 0.425 | 594/1116 | 53.23% | 1.136774 | 804/1512 | 53.17% | 1.090875 |
| Slope 0.06; half 35; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136576 | 806/1512 | 53.31% | 1.090844 |
| Slope 0.06; half 35; weighted share 0.8; global share 0.575 | 601/1116 | 53.85% | 1.136382 | 794/1512 | 52.51% | 1.090924 |
| Slope 0.06; half 35; weighted share 0.8; global share 0.65 | 605/1116 | 54.21% | 1.136311 | 791/1512 | 52.31% | 1.091098 |
| Slope 0.06; half 35; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137172 | 805/1512 | 53.24% | 1.090911 |
| Slope 0.06; half 35; weighted share 0.85; global share 0.425 | 593/1116 | 53.14% | 1.136819 | 805/1512 | 53.24% | 1.090813 |
| Slope 0.06; half 35; weighted share 0.85; global share 0.5 | 597/1116 | 53.49% | 1.136612 | 807/1512 | 53.37% | 1.090780 |
| Slope 0.06; half 35; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136410 | 793/1512 | 52.45% | 1.090867 |
| Slope 0.06; half 35; weighted share 0.85; global share 0.65 | 597/1116 | 53.49% | 1.136322 | 790/1512 | 52.25% | 1.091057 |
| Slope 0.06; half 35; weighted share 0.9; global share 0.35 | 593/1116 | 53.14% | 1.137240 | 805/1512 | 53.24% | 1.090847 |
| Slope 0.06; half 35; weighted share 0.9; global share 0.425 | 595/1116 | 53.32% | 1.136863 | 805/1512 | 53.24% | 1.090752 |
| Slope 0.06; half 35; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136652 | 806/1512 | 53.31% | 1.090732 |
| Slope 0.06; half 35; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136441 | 792/1512 | 52.38% | 1.090815 |
| Slope 0.06; half 35; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136340 | 786/1512 | 51.98% | 1.091016 |
| Slope 0.06; half 35; weighted share 1; global share 0.35 | 592/1116 | 53.05% | 1.137381 | 805/1512 | 53.24% | 1.090726 |
| Slope 0.06; half 35; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136967 | 805/1512 | 53.24% | 1.090630 |
| Slope 0.06; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136731 | 806/1512 | 53.31% | 1.090640 |
| Slope 0.06; half 35; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136512 | 794/1512 | 52.51% | 1.090719 |
| Slope 0.06; half 35; weighted share 1; global share 0.65 | 594/1116 | 53.23% | 1.136381 | 793/1512 | 52.45% | 1.090934 |
| Slope 0.06; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136929 | 803/1512 | 53.11% | 1.091478 |
| Slope 0.06; half 40; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136596 | 801/1512 | 52.98% | 1.091352 |
| Slope 0.06; half 40; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136443 | 800/1512 | 52.91% | 1.091288 |
| Slope 0.06; half 40; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136336 | 775/1512 | 51.26% | 1.091295 |
| Slope 0.06; half 40; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.136262 | 778/1512 | 51.46% | 1.091367 |
| Slope 0.06; half 40; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136964 | 805/1512 | 53.24% | 1.091294 |
| Slope 0.06; half 40; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136634 | 802/1512 | 53.04% | 1.091170 |
| Slope 0.06; half 40; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136456 | 803/1512 | 53.11% | 1.091131 |
| Slope 0.06; half 40; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136329 | 788/1512 | 52.12% | 1.091167 |
| Slope 0.06; half 40; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136281 | 781/1512 | 51.65% | 1.091274 |
| Slope 0.06; half 40; weighted share 0.65; global share 0.35 | 607/1116 | 54.39% | 1.136989 | 804/1512 | 53.17% | 1.091217 |
| Slope 0.06; half 40; weighted share 0.65; global share 0.425 | 608/1116 | 54.48% | 1.136657 | 804/1512 | 53.17% | 1.091084 |
| Slope 0.06; half 40; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136465 | 807/1512 | 53.37% | 1.091054 |
| Slope 0.06; half 40; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136336 | 786/1512 | 51.98% | 1.091102 |
| Slope 0.06; half 40; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136290 | 778/1512 | 51.46% | 1.091229 |
| Slope 0.06; half 40; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.137014 | 804/1512 | 53.17% | 1.091140 |
| Slope 0.06; half 40; weighted share 0.7; global share 0.425 | 608/1116 | 54.48% | 1.136682 | 805/1512 | 53.24% | 1.091005 |
| Slope 0.06; half 40; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136493 | 805/1512 | 53.24% | 1.090980 |
| Slope 0.06; half 40; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136347 | 789/1512 | 52.18% | 1.091042 |
| Slope 0.06; half 40; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136301 | 781/1512 | 51.65% | 1.091184 |
| Slope 0.06; half 40; weighted share 0.75; global share 0.35 | 606/1116 | 54.30% | 1.137040 | 805/1512 | 53.24% | 1.091062 |
| Slope 0.06; half 40; weighted share 0.75; global share 0.425 | 607/1116 | 54.39% | 1.136718 | 804/1512 | 53.17% | 1.090939 |
| Slope 0.06; half 40; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136527 | 805/1512 | 53.24% | 1.090912 |
| Slope 0.06; half 40; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136365 | 790/1512 | 52.25% | 1.090983 |
| Slope 0.06; half 40; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136312 | 781/1512 | 51.65% | 1.091141 |
| Slope 0.06; half 40; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.137087 | 805/1512 | 53.24% | 1.090985 |
| Slope 0.06; half 40; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136758 | 804/1512 | 53.17% | 1.090875 |
| Slope 0.06; half 40; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.136562 | 806/1512 | 53.31% | 1.090844 |
| Slope 0.06; half 40; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136383 | 794/1512 | 52.51% | 1.090924 |
| Slope 0.06; half 40; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.136323 | 791/1512 | 52.31% | 1.091098 |
| Slope 0.06; half 40; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.137134 | 805/1512 | 53.24% | 1.090911 |
| Slope 0.06; half 40; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136801 | 805/1512 | 53.24% | 1.090813 |
| Slope 0.06; half 40; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136597 | 807/1512 | 53.37% | 1.090780 |
| Slope 0.06; half 40; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.136401 | 793/1512 | 52.45% | 1.090867 |
| Slope 0.06; half 40; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.136334 | 790/1512 | 52.25% | 1.091057 |
| Slope 0.06; half 40; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137196 | 805/1512 | 53.24% | 1.090847 |
| Slope 0.06; half 40; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136845 | 805/1512 | 53.24% | 1.090752 |
| Slope 0.06; half 40; weighted share 0.9; global share 0.5 | 608/1116 | 54.48% | 1.136636 | 806/1512 | 53.31% | 1.090732 |
| Slope 0.06; half 40; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136428 | 792/1512 | 52.38% | 1.090815 |
| Slope 0.06; half 40; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136345 | 786/1512 | 51.98% | 1.091016 |
| Slope 0.06; half 40; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.137326 | 805/1512 | 53.24% | 1.090726 |
| Slope 0.06; half 40; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136934 | 805/1512 | 53.24% | 1.090630 |
| Slope 0.06; half 40; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136713 | 806/1512 | 53.31% | 1.090640 |
| Slope 0.06; half 40; weighted share 1; global share 0.575 | 606/1116 | 54.30% | 1.136497 | 794/1512 | 52.51% | 1.090719 |
| Slope 0.06; half 40; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136382 | 793/1512 | 52.45% | 1.090934 |
| Slope 0.06; half 45; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136681 | 785/1512 | 51.92% | 1.092461 |
| Slope 0.06; half 45; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136435 | 785/1512 | 51.92% | 1.092220 |
| Slope 0.06; half 45; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136351 | 787/1512 | 52.05% | 1.092042 |
| Slope 0.06; half 45; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136285 | 775/1512 | 51.26% | 1.091929 |
| Slope 0.06; half 45; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.136264 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 45; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136618 | 785/1512 | 51.92% | 1.092438 |
| Slope 0.06; half 45; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136393 | 785/1512 | 51.92% | 1.092205 |
| Slope 0.06; half 45; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136311 | 787/1512 | 52.05% | 1.092030 |
| Slope 0.06; half 45; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136253 | 775/1512 | 51.26% | 1.091921 |
| Slope 0.06; half 45; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136257 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 45; weighted share 0.65; global share 0.35 | 607/1116 | 54.39% | 1.136593 | 785/1512 | 51.92% | 1.092427 |
| Slope 0.06; half 45; weighted share 0.65; global share 0.425 | 608/1116 | 54.48% | 1.136372 | 785/1512 | 51.92% | 1.092197 |
| Slope 0.06; half 45; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136291 | 787/1512 | 52.05% | 1.092024 |
| Slope 0.06; half 45; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136247 | 775/1512 | 51.26% | 1.091919 |
| Slope 0.06; half 45; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136253 | 777/1512 | 51.39% | 1.091894 |
| Slope 0.06; half 45; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136569 | 785/1512 | 51.92% | 1.092416 |
| Slope 0.06; half 45; weighted share 0.7; global share 0.425 | 608/1116 | 54.48% | 1.136353 | 785/1512 | 51.92% | 1.092189 |
| Slope 0.06; half 45; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136282 | 787/1512 | 52.05% | 1.092018 |
| Slope 0.06; half 45; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136241 | 775/1512 | 51.26% | 1.091917 |
| Slope 0.06; half 45; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136252 | 777/1512 | 51.39% | 1.091897 |
| Slope 0.06; half 45; weighted share 0.75; global share 0.35 | 606/1116 | 54.30% | 1.136544 | 785/1512 | 51.92% | 1.092406 |
| Slope 0.06; half 45; weighted share 0.75; global share 0.425 | 607/1116 | 54.39% | 1.136345 | 785/1512 | 51.92% | 1.092181 |
| Slope 0.06; half 45; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136277 | 787/1512 | 52.05% | 1.092012 |
| Slope 0.06; half 45; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136235 | 775/1512 | 51.26% | 1.091915 |
| Slope 0.06; half 45; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136252 | 777/1512 | 51.39% | 1.091900 |
| Slope 0.06; half 45; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136541 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.06; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136342 | 785/1512 | 51.92% | 1.092173 |
| Slope 0.06; half 45; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.136273 | 787/1512 | 52.05% | 1.092008 |
| Slope 0.06; half 45; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136229 | 775/1512 | 51.26% | 1.091914 |
| Slope 0.06; half 45; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.136253 | 777/1512 | 51.39% | 1.091902 |
| Slope 0.06; half 45; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136538 | 785/1512 | 51.92% | 1.092388 |
| Slope 0.06; half 45; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136342 | 785/1512 | 51.92% | 1.092165 |
| Slope 0.06; half 45; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136271 | 787/1512 | 52.05% | 1.092004 |
| Slope 0.06; half 45; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.136223 | 775/1512 | 51.26% | 1.091912 |
| Slope 0.06; half 45; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.136254 | 777/1512 | 51.39% | 1.091905 |
| Slope 0.06; half 45; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.136536 | 785/1512 | 51.92% | 1.092379 |
| Slope 0.06; half 45; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136342 | 785/1512 | 51.92% | 1.092157 |
| Slope 0.06; half 45; weighted share 0.9; global share 0.5 | 608/1116 | 54.48% | 1.136272 | 787/1512 | 52.05% | 1.092000 |
| Slope 0.06; half 45; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136217 | 775/1512 | 51.26% | 1.091910 |
| Slope 0.06; half 45; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136254 | 777/1512 | 51.39% | 1.091908 |
| Slope 0.06; half 45; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.136531 | 785/1512 | 51.92% | 1.092361 |
| Slope 0.06; half 45; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136343 | 785/1512 | 51.92% | 1.092142 |
| Slope 0.06; half 45; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136273 | 787/1512 | 52.05% | 1.091992 |
| Slope 0.06; half 45; weighted share 1; global share 0.575 | 606/1116 | 54.30% | 1.136215 | 775/1512 | 51.26% | 1.091907 |
| Slope 0.06; half 45; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136256 | 777/1512 | 51.39% | 1.091916 |
| Slope 0.06; half 50; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136681 | 785/1512 | 51.92% | 1.092461 |
| Slope 0.06; half 50; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136435 | 785/1512 | 51.92% | 1.092220 |
| Slope 0.06; half 50; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136351 | 787/1512 | 52.05% | 1.092042 |
| Slope 0.06; half 50; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136285 | 775/1512 | 51.26% | 1.091929 |
| Slope 0.06; half 50; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.136264 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 50; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136618 | 785/1512 | 51.92% | 1.092438 |
| Slope 0.06; half 50; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136393 | 785/1512 | 51.92% | 1.092205 |
| Slope 0.06; half 50; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136311 | 787/1512 | 52.05% | 1.092030 |
| Slope 0.06; half 50; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136253 | 775/1512 | 51.26% | 1.091921 |
| Slope 0.06; half 50; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136257 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 50; weighted share 0.65; global share 0.35 | 607/1116 | 54.39% | 1.136593 | 785/1512 | 51.92% | 1.092427 |
| Slope 0.06; half 50; weighted share 0.65; global share 0.425 | 608/1116 | 54.48% | 1.136372 | 785/1512 | 51.92% | 1.092197 |
| Slope 0.06; half 50; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136291 | 787/1512 | 52.05% | 1.092024 |
| Slope 0.06; half 50; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136247 | 775/1512 | 51.26% | 1.091919 |
| Slope 0.06; half 50; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136253 | 777/1512 | 51.39% | 1.091894 |
| Slope 0.06; half 50; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136569 | 785/1512 | 51.92% | 1.092416 |
| Slope 0.06; half 50; weighted share 0.7; global share 0.425 | 608/1116 | 54.48% | 1.136353 | 785/1512 | 51.92% | 1.092189 |
| Slope 0.06; half 50; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136282 | 787/1512 | 52.05% | 1.092018 |
| Slope 0.06; half 50; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136241 | 775/1512 | 51.26% | 1.091917 |
| Slope 0.06; half 50; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136252 | 777/1512 | 51.39% | 1.091897 |
| Slope 0.06; half 50; weighted share 0.75; global share 0.35 | 606/1116 | 54.30% | 1.136544 | 785/1512 | 51.92% | 1.092406 |
| Slope 0.06; half 50; weighted share 0.75; global share 0.425 | 607/1116 | 54.39% | 1.136345 | 785/1512 | 51.92% | 1.092181 |
| Slope 0.06; half 50; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136277 | 787/1512 | 52.05% | 1.092012 |
| Slope 0.06; half 50; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136235 | 775/1512 | 51.26% | 1.091915 |
| Slope 0.06; half 50; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136252 | 777/1512 | 51.39% | 1.091900 |
| Slope 0.06; half 50; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136541 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.06; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136342 | 785/1512 | 51.92% | 1.092173 |
| Slope 0.06; half 50; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.136273 | 787/1512 | 52.05% | 1.092008 |
| Slope 0.06; half 50; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136229 | 775/1512 | 51.26% | 1.091914 |
| Slope 0.06; half 50; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.136253 | 777/1512 | 51.39% | 1.091902 |
| Slope 0.06; half 50; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136538 | 785/1512 | 51.92% | 1.092388 |
| Slope 0.06; half 50; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136342 | 785/1512 | 51.92% | 1.092165 |
| Slope 0.06; half 50; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136271 | 787/1512 | 52.05% | 1.092004 |
| Slope 0.06; half 50; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.136223 | 775/1512 | 51.26% | 1.091912 |
| Slope 0.06; half 50; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.136254 | 777/1512 | 51.39% | 1.091905 |
| Slope 0.06; half 50; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.136536 | 785/1512 | 51.92% | 1.092379 |
| Slope 0.06; half 50; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136342 | 785/1512 | 51.92% | 1.092157 |
| Slope 0.06; half 50; weighted share 0.9; global share 0.5 | 608/1116 | 54.48% | 1.136272 | 787/1512 | 52.05% | 1.092000 |
| Slope 0.06; half 50; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136217 | 775/1512 | 51.26% | 1.091910 |
| Slope 0.06; half 50; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136254 | 777/1512 | 51.39% | 1.091908 |
| Slope 0.06; half 50; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.136531 | 785/1512 | 51.92% | 1.092361 |
| Slope 0.06; half 50; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136343 | 785/1512 | 51.92% | 1.092142 |
| Slope 0.06; half 50; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136273 | 787/1512 | 52.05% | 1.091992 |
| Slope 0.06; half 50; weighted share 1; global share 0.575 | 606/1116 | 54.30% | 1.136215 | 775/1512 | 51.26% | 1.091907 |
| Slope 0.06; half 50; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136256 | 777/1512 | 51.39% | 1.091916 |
| Slope 0.06; half 60; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136641 | 785/1512 | 51.92% | 1.092461 |
| Slope 0.06; half 60; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136390 | 785/1512 | 51.92% | 1.092220 |
| Slope 0.06; half 60; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136302 | 787/1512 | 52.05% | 1.092042 |
| Slope 0.06; half 60; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136243 | 775/1512 | 51.26% | 1.091929 |
| Slope 0.06; half 60; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.136227 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 60; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136570 | 785/1512 | 51.92% | 1.092438 |
| Slope 0.06; half 60; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136338 | 785/1512 | 51.92% | 1.092205 |
| Slope 0.06; half 60; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136252 | 787/1512 | 52.05% | 1.092030 |
| Slope 0.06; half 60; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136203 | 775/1512 | 51.26% | 1.091921 |
| Slope 0.06; half 60; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136212 | 777/1512 | 51.39% | 1.091893 |
| Slope 0.06; half 60; weighted share 0.65; global share 0.35 | 607/1116 | 54.39% | 1.136541 | 785/1512 | 51.92% | 1.092427 |
| Slope 0.06; half 60; weighted share 0.65; global share 0.425 | 608/1116 | 54.48% | 1.136312 | 785/1512 | 51.92% | 1.092197 |
| Slope 0.06; half 60; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136227 | 787/1512 | 52.05% | 1.092024 |
| Slope 0.06; half 60; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136193 | 775/1512 | 51.26% | 1.091919 |
| Slope 0.06; half 60; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.136204 | 777/1512 | 51.39% | 1.091894 |
| Slope 0.06; half 60; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136513 | 785/1512 | 51.92% | 1.092416 |
| Slope 0.06; half 60; weighted share 0.7; global share 0.425 | 608/1116 | 54.48% | 1.136288 | 785/1512 | 51.92% | 1.092189 |
| Slope 0.06; half 60; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136213 | 787/1512 | 52.05% | 1.092018 |
| Slope 0.06; half 60; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136182 | 775/1512 | 51.26% | 1.091917 |
| Slope 0.06; half 60; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136198 | 777/1512 | 51.39% | 1.091897 |
| Slope 0.06; half 60; weighted share 0.75; global share 0.35 | 606/1116 | 54.30% | 1.136484 | 785/1512 | 51.92% | 1.092406 |
| Slope 0.06; half 60; weighted share 0.75; global share 0.425 | 607/1116 | 54.39% | 1.136276 | 785/1512 | 51.92% | 1.092181 |
| Slope 0.06; half 60; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136203 | 787/1512 | 52.05% | 1.092012 |
| Slope 0.06; half 60; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136172 | 775/1512 | 51.26% | 1.091915 |
| Slope 0.06; half 60; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.136193 | 777/1512 | 51.39% | 1.091900 |
| Slope 0.06; half 60; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136477 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.06; half 60; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136267 | 785/1512 | 51.92% | 1.092173 |
| Slope 0.06; half 60; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.136195 | 787/1512 | 52.05% | 1.092008 |
| Slope 0.06; half 60; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136162 | 775/1512 | 51.26% | 1.091914 |
| Slope 0.06; half 60; weighted share 0.8; global share 0.65 | 607/1116 | 54.39% | 1.136188 | 777/1512 | 51.39% | 1.091902 |
| Slope 0.06; half 60; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136470 | 785/1512 | 51.92% | 1.092388 |
| Slope 0.06; half 60; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136262 | 785/1512 | 51.92% | 1.092165 |
| Slope 0.06; half 60; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136187 | 787/1512 | 52.05% | 1.092004 |
| Slope 0.06; half 60; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.136152 | 775/1512 | 51.26% | 1.091912 |
| Slope 0.06; half 60; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.136183 | 777/1512 | 51.39% | 1.091905 |
| Slope 0.06; half 60; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.136464 | 785/1512 | 51.92% | 1.092379 |
| Slope 0.06; half 60; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136257 | 785/1512 | 51.92% | 1.092157 |
| Slope 0.06; half 60; weighted share 0.9; global share 0.5 | 608/1116 | 54.48% | 1.136183 | 787/1512 | 52.05% | 1.092000 |
| Slope 0.06; half 60; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136141 | 775/1512 | 51.26% | 1.091910 |
| Slope 0.06; half 60; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136178 | 777/1512 | 51.39% | 1.091908 |
| Slope 0.06; half 60; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.136451 | 785/1512 | 51.92% | 1.092361 |
| Slope 0.06; half 60; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136248 | 785/1512 | 51.92% | 1.092142 |
| Slope 0.06; half 60; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136175 | 787/1512 | 52.05% | 1.091992 |
| Slope 0.06; half 60; weighted share 1; global share 0.575 | 606/1116 | 54.30% | 1.136128 | 775/1512 | 51.26% | 1.091907 |
| Slope 0.06; half 60; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136169 | 777/1512 | 51.39% | 1.091916 |
| Slope 0.06; half 80; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136261 | 785/1512 | 51.92% | 1.092535 |
| Slope 0.06; half 80; weighted share 0.5; global share 0.425 | 607/1116 | 54.39% | 1.136070 | 785/1512 | 51.92% | 1.092286 |
| Slope 0.06; half 80; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136021 | 787/1512 | 52.05% | 1.092092 |
| Slope 0.06; half 80; weighted share 0.5; global share 0.575 | 606/1116 | 54.30% | 1.136008 | 775/1512 | 51.26% | 1.091969 |
| Slope 0.06; half 80; weighted share 0.5; global share 0.65 | 603/1116 | 54.03% | 1.136045 | 777/1512 | 51.39% | 1.091913 |
| Slope 0.06; half 80; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136103 | 785/1512 | 51.92% | 1.092527 |
| Slope 0.06; half 80; weighted share 0.6; global share 0.425 | 606/1116 | 54.30% | 1.135941 | 785/1512 | 51.92% | 1.092283 |
| Slope 0.06; half 80; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.135913 | 787/1512 | 52.05% | 1.092090 |
| Slope 0.06; half 80; weighted share 0.6; global share 0.575 | 607/1116 | 54.39% | 1.135918 | 775/1512 | 51.26% | 1.091970 |
| Slope 0.06; half 80; weighted share 0.6; global share 0.65 | 603/1116 | 54.03% | 1.135994 | 777/1512 | 51.39% | 1.091917 |
| Slope 0.06; half 80; weighted share 0.65; global share 0.35 | 605/1116 | 54.21% | 1.136032 | 785/1512 | 51.92% | 1.092523 |
| Slope 0.06; half 80; weighted share 0.65; global share 0.425 | 606/1116 | 54.30% | 1.135878 | 785/1512 | 51.92% | 1.092282 |
| Slope 0.06; half 80; weighted share 0.65; global share 0.5 | 609/1116 | 54.57% | 1.135859 | 787/1512 | 52.05% | 1.092089 |
| Slope 0.06; half 80; weighted share 0.65; global share 0.575 | 606/1116 | 54.30% | 1.135882 | 775/1512 | 51.26% | 1.091971 |
| Slope 0.06; half 80; weighted share 0.65; global share 0.65 | 603/1116 | 54.03% | 1.135968 | 777/1512 | 51.39% | 1.091919 |
| Slope 0.06; half 80; weighted share 0.7; global share 0.35 | 605/1116 | 54.21% | 1.135962 | 785/1512 | 51.92% | 1.092519 |
| Slope 0.06; half 80; weighted share 0.7; global share 0.425 | 606/1116 | 54.30% | 1.135816 | 785/1512 | 51.92% | 1.092281 |
| Slope 0.06; half 80; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.135815 | 787/1512 | 52.05% | 1.092088 |
| Slope 0.06; half 80; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.135846 | 775/1512 | 51.26% | 1.091973 |
| Slope 0.06; half 80; weighted share 0.7; global share 0.65 | 603/1116 | 54.03% | 1.135942 | 777/1512 | 51.39% | 1.091924 |
| Slope 0.06; half 80; weighted share 0.75; global share 0.35 | 605/1116 | 54.21% | 1.135891 | 785/1512 | 51.92% | 1.092517 |
| Slope 0.06; half 80; weighted share 0.75; global share 0.425 | 606/1116 | 54.30% | 1.135765 | 785/1512 | 51.92% | 1.092279 |
| Slope 0.06; half 80; weighted share 0.75; global share 0.5 | 608/1116 | 54.48% | 1.135774 | 787/1512 | 52.05% | 1.092086 |
| Slope 0.06; half 80; weighted share 0.75; global share 0.575 | 606/1116 | 54.30% | 1.135811 | 775/1512 | 51.26% | 1.091975 |
| Slope 0.06; half 80; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.135917 | 777/1512 | 51.39% | 1.091928 |
| Slope 0.06; half 80; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.135841 | 785/1512 | 51.92% | 1.092516 |
| Slope 0.06; half 80; weighted share 0.8; global share 0.425 | 606/1116 | 54.30% | 1.135719 | 785/1512 | 51.92% | 1.092278 |
| Slope 0.06; half 80; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.135733 | 787/1512 | 52.05% | 1.092087 |
| Slope 0.06; half 80; weighted share 0.8; global share 0.575 | 606/1116 | 54.30% | 1.135775 | 775/1512 | 51.26% | 1.091977 |
| Slope 0.06; half 80; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.135891 | 777/1512 | 51.39% | 1.091932 |
| Slope 0.06; half 80; weighted share 0.85; global share 0.35 | 605/1116 | 54.21% | 1.135793 | 785/1512 | 51.92% | 1.092514 |
| Slope 0.06; half 80; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.135676 | 785/1512 | 51.92% | 1.092277 |
| Slope 0.06; half 80; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.135694 | 787/1512 | 52.05% | 1.092088 |
| Slope 0.06; half 80; weighted share 0.85; global share 0.575 | 606/1116 | 54.30% | 1.135740 | 775/1512 | 51.26% | 1.091979 |
| Slope 0.06; half 80; weighted share 0.85; global share 0.65 | 603/1116 | 54.03% | 1.135865 | 777/1512 | 51.39% | 1.091936 |
| Slope 0.06; half 80; weighted share 0.9; global share 0.35 | 605/1116 | 54.21% | 1.135744 | 785/1512 | 51.92% | 1.092513 |
| Slope 0.06; half 80; weighted share 0.9; global share 0.425 | 606/1116 | 54.30% | 1.135633 | 785/1512 | 51.92% | 1.092275 |
| Slope 0.06; half 80; weighted share 0.9; global share 0.5 | 608/1116 | 54.48% | 1.135657 | 787/1512 | 52.05% | 1.092088 |
| Slope 0.06; half 80; weighted share 0.9; global share 0.575 | 605/1116 | 54.21% | 1.135706 | 775/1512 | 51.26% | 1.091981 |
| Slope 0.06; half 80; weighted share 0.9; global share 0.65 | 603/1116 | 54.03% | 1.135840 | 777/1512 | 51.39% | 1.091940 |
| Slope 0.06; half 80; weighted share 1; global share 0.35 | 605/1116 | 54.21% | 1.135646 | 785/1512 | 51.92% | 1.092510 |
| Slope 0.06; half 80; weighted share 1; global share 0.425 | 606/1116 | 54.30% | 1.135548 | 785/1512 | 51.92% | 1.092272 |
| Slope 0.06; half 80; weighted share 1; global share 0.5 | 608/1116 | 54.48% | 1.135584 | 787/1512 | 52.05% | 1.092090 |
| Slope 0.06; half 80; weighted share 1; global share 0.575 | 605/1116 | 54.21% | 1.135644 | 775/1512 | 51.26% | 1.091985 |
| Slope 0.06; half 80; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.135789 | 777/1512 | 51.39% | 1.091951 |
| Slope 0.075; half 15; weighted share 0.5; global share 0.35 | 597/1116 | 53.49% | 1.136985 | 805/1512 | 53.24% | 1.091224 |
| Slope 0.075; half 15; weighted share 0.5; global share 0.425 | 593/1116 | 53.14% | 1.136686 | 802/1512 | 53.04% | 1.091123 |
| Slope 0.075; half 15; weighted share 0.5; global share 0.5 | 599/1116 | 53.67% | 1.136478 | 802/1512 | 53.04% | 1.091112 |
| Slope 0.075; half 15; weighted share 0.5; global share 0.575 | 598/1116 | 53.58% | 1.136312 | 786/1512 | 51.98% | 1.091186 |
| Slope 0.075; half 15; weighted share 0.5; global share 0.65 | 606/1116 | 54.30% | 1.136299 | 777/1512 | 51.39% | 1.091345 |
| Slope 0.075; half 15; weighted share 0.6; global share 0.35 | 593/1116 | 53.14% | 1.137255 | 805/1512 | 53.24% | 1.091019 |
| Slope 0.075; half 15; weighted share 0.6; global share 0.425 | 596/1116 | 53.41% | 1.136881 | 803/1512 | 53.11% | 1.090918 |
| Slope 0.075; half 15; weighted share 0.6; global share 0.5 | 593/1116 | 53.14% | 1.136629 | 803/1512 | 53.11% | 1.090924 |
| Slope 0.075; half 15; weighted share 0.6; global share 0.575 | 599/1116 | 53.67% | 1.136450 | 785/1512 | 51.92% | 1.091050 |
| Slope 0.075; half 15; weighted share 0.6; global share 0.65 | 597/1116 | 53.49% | 1.136360 | 781/1512 | 51.65% | 1.091246 |
| Slope 0.075; half 15; weighted share 0.65; global share 0.35 | 591/1116 | 52.96% | 1.137401 | 805/1512 | 53.24% | 1.090921 |
| Slope 0.075; half 15; weighted share 0.65; global share 0.425 | 597/1116 | 53.49% | 1.137006 | 804/1512 | 53.17% | 1.090836 |
| Slope 0.075; half 15; weighted share 0.65; global share 0.5 | 593/1116 | 53.14% | 1.136713 | 802/1512 | 53.04% | 1.090841 |
| Slope 0.075; half 15; weighted share 0.65; global share 0.575 | 596/1116 | 53.41% | 1.136523 | 787/1512 | 52.05% | 1.090983 |
| Slope 0.075; half 15; weighted share 0.65; global share 0.65 | 596/1116 | 53.41% | 1.136407 | 788/1512 | 52.12% | 1.091201 |
| Slope 0.075; half 15; weighted share 0.7; global share 0.35 | 592/1116 | 53.05% | 1.137551 | 806/1512 | 53.31% | 1.090828 |
| Slope 0.075; half 15; weighted share 0.7; global share 0.425 | 590/1116 | 52.87% | 1.137134 | 803/1512 | 53.11% | 1.090758 |
| Slope 0.075; half 15; weighted share 0.7; global share 0.5 | 596/1116 | 53.41% | 1.136799 | 804/1512 | 53.17% | 1.090770 |
| Slope 0.075; half 15; weighted share 0.7; global share 0.575 | 590/1116 | 52.87% | 1.136601 | 791/1512 | 52.31% | 1.090919 |
| Slope 0.075; half 15; weighted share 0.7; global share 0.65 | 597/1116 | 53.49% | 1.136468 | 785/1512 | 51.92% | 1.091157 |
| Slope 0.075; half 15; weighted share 0.75; global share 0.35 | 586/1116 | 52.51% | 1.137700 | 806/1512 | 53.31% | 1.090750 |
| Slope 0.075; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.137267 | 803/1512 | 53.11% | 1.090680 |
| Slope 0.075; half 15; weighted share 0.75; global share 0.5 | 593/1116 | 53.14% | 1.136910 | 805/1512 | 53.24% | 1.090709 |
| Slope 0.075; half 15; weighted share 0.75; global share 0.575 | 594/1116 | 53.23% | 1.136685 | 790/1512 | 52.25% | 1.090860 |
| Slope 0.075; half 15; weighted share 0.75; global share 0.65 | 596/1116 | 53.41% | 1.136533 | 784/1512 | 51.85% | 1.091114 |
| Slope 0.075; half 15; weighted share 0.8; global share 0.35 | 589/1116 | 52.78% | 1.137852 | 806/1512 | 53.31% | 1.090673 |
| Slope 0.075; half 15; weighted share 0.8; global share 0.425 | 592/1116 | 53.05% | 1.137399 | 804/1512 | 53.17% | 1.090610 |
| Slope 0.075; half 15; weighted share 0.8; global share 0.5 | 588/1116 | 52.69% | 1.137031 | 805/1512 | 53.24% | 1.090658 |
| Slope 0.075; half 15; weighted share 0.8; global share 0.575 | 592/1116 | 53.05% | 1.136772 | 789/1512 | 52.18% | 1.090810 |
| Slope 0.075; half 15; weighted share 0.8; global share 0.65 | 593/1116 | 53.14% | 1.136597 | 794/1512 | 52.51% | 1.091072 |
| Slope 0.075; half 15; weighted share 0.85; global share 0.35 | 587/1116 | 52.60% | 1.138020 | 806/1512 | 53.31% | 1.090599 |
| Slope 0.075; half 15; weighted share 0.85; global share 0.425 | 585/1116 | 52.42% | 1.137531 | 804/1512 | 53.17% | 1.090552 |
| Slope 0.075; half 15; weighted share 0.85; global share 0.5 | 592/1116 | 53.05% | 1.137162 | 804/1512 | 53.17% | 1.090611 |
| Slope 0.075; half 15; weighted share 0.85; global share 0.575 | 593/1116 | 53.14% | 1.136864 | 791/1512 | 52.31% | 1.090764 |
| Slope 0.075; half 15; weighted share 0.85; global share 0.65 | 594/1116 | 53.23% | 1.136661 | 792/1512 | 52.38% | 1.091031 |
| Slope 0.075; half 15; weighted share 0.9; global share 0.35 | 581/1116 | 52.06% | 1.138215 | 806/1512 | 53.31% | 1.090534 |
| Slope 0.075; half 15; weighted share 0.9; global share 0.425 | 588/1116 | 52.69% | 1.137667 | 804/1512 | 53.17% | 1.090501 |
| Slope 0.075; half 15; weighted share 0.9; global share 0.5 | 594/1116 | 53.23% | 1.137297 | 804/1512 | 53.17% | 1.090570 |
| Slope 0.075; half 15; weighted share 0.9; global share 0.575 | 590/1116 | 52.87% | 1.136964 | 791/1512 | 52.31% | 1.090726 |
| Slope 0.075; half 15; weighted share 0.9; global share 0.65 | 595/1116 | 53.32% | 1.136734 | 795/1512 | 52.58% | 1.090990 |
| Slope 0.075; half 15; weighted share 1; global share 0.35 | 581/1116 | 52.06% | 1.138666 | 806/1512 | 53.31% | 1.090489 |
| Slope 0.075; half 15; weighted share 1; global share 0.425 | 584/1116 | 52.33% | 1.137992 | 804/1512 | 53.17% | 1.090421 |
| Slope 0.075; half 15; weighted share 1; global share 0.5 | 585/1116 | 52.42% | 1.137577 | 805/1512 | 53.24% | 1.090496 |
| Slope 0.075; half 15; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.137191 | 791/1512 | 52.31% | 1.090671 |
| Slope 0.075; half 15; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136883 | 794/1512 | 52.51% | 1.090916 |
| Slope 0.075; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136540 | 805/1512 | 53.24% | 1.091188 |
| Slope 0.075; half 20; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136263 | 802/1512 | 53.04% | 1.091104 |
| Slope 0.075; half 20; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136102 | 798/1512 | 52.78% | 1.091090 |
| Slope 0.075; half 20; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136031 | 782/1512 | 51.72% | 1.091161 |
| Slope 0.075; half 20; weighted share 0.5; global share 0.65 | 608/1116 | 54.48% | 1.136099 | 778/1512 | 51.46% | 1.091310 |
| Slope 0.075; half 20; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136625 | 805/1512 | 53.24% | 1.090967 |
| Slope 0.075; half 20; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136336 | 803/1512 | 53.11% | 1.090880 |
| Slope 0.075; half 20; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136154 | 804/1512 | 53.17% | 1.090887 |
| Slope 0.075; half 20; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136053 | 779/1512 | 51.52% | 1.091007 |
| Slope 0.075; half 20; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136096 | 779/1512 | 51.52% | 1.091198 |
| Slope 0.075; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136677 | 805/1512 | 53.24% | 1.090863 |
| Slope 0.075; half 20; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136382 | 804/1512 | 53.17% | 1.090779 |
| Slope 0.075; half 20; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136189 | 803/1512 | 53.11% | 1.090796 |
| Slope 0.075; half 20; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136078 | 789/1512 | 52.18% | 1.090931 |
| Slope 0.075; half 20; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136095 | 782/1512 | 51.72% | 1.091144 |
| Slope 0.075; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136753 | 805/1512 | 53.24% | 1.090758 |
| Slope 0.075; half 20; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136429 | 804/1512 | 53.17% | 1.090689 |
| Slope 0.075; half 20; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136231 | 802/1512 | 53.04% | 1.090710 |
| Slope 0.075; half 20; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136114 | 788/1512 | 52.12% | 1.090860 |
| Slope 0.075; half 20; weighted share 0.7; global share 0.65 | 612/1116 | 54.84% | 1.136094 | 789/1512 | 52.18% | 1.091091 |
| Slope 0.075; half 20; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.136833 | 806/1512 | 53.31% | 1.090656 |
| Slope 0.075; half 20; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136476 | 803/1512 | 53.11% | 1.090602 |
| Slope 0.075; half 20; weighted share 0.75; global share 0.5 | 599/1116 | 53.67% | 1.136277 | 804/1512 | 53.17% | 1.090630 |
| Slope 0.075; half 20; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136151 | 791/1512 | 52.31% | 1.090789 |
| Slope 0.075; half 20; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136110 | 787/1512 | 52.05% | 1.091039 |
| Slope 0.075; half 20; weighted share 0.8; global share 0.35 | 590/1116 | 52.87% | 1.136914 | 806/1512 | 53.31% | 1.090563 |
| Slope 0.075; half 20; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136536 | 803/1512 | 53.11% | 1.090516 |
| Slope 0.075; half 20; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136330 | 805/1512 | 53.24% | 1.090560 |
| Slope 0.075; half 20; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136198 | 790/1512 | 52.25% | 1.090722 |
| Slope 0.075; half 20; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.136128 | 784/1512 | 51.85% | 1.090989 |
| Slope 0.075; half 20; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.136994 | 806/1512 | 53.31% | 1.090472 |
| Slope 0.075; half 20; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136609 | 804/1512 | 53.17% | 1.090436 |
| Slope 0.075; half 20; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136388 | 805/1512 | 53.24% | 1.090497 |
| Slope 0.075; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136246 | 789/1512 | 52.18% | 1.090662 |
| Slope 0.075; half 20; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136150 | 793/1512 | 52.45% | 1.090941 |
| Slope 0.075; half 20; weighted share 0.9; global share 0.35 | 589/1116 | 52.78% | 1.137084 | 806/1512 | 53.31% | 1.090385 |
| Slope 0.075; half 20; weighted share 0.9; global share 0.425 | 592/1116 | 53.05% | 1.136683 | 804/1512 | 53.17% | 1.090363 |
| Slope 0.075; half 20; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136445 | 804/1512 | 53.17% | 1.090440 |
| Slope 0.075; half 20; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136295 | 790/1512 | 52.25% | 1.090604 |
| Slope 0.075; half 20; weighted share 0.9; global share 0.65 | 601/1116 | 53.85% | 1.136185 | 791/1512 | 52.31% | 1.090892 |
| Slope 0.075; half 20; weighted share 1; global share 0.35 | 584/1116 | 52.33% | 1.137361 | 806/1512 | 53.31% | 1.090235 |
| Slope 0.075; half 20; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136850 | 804/1512 | 53.17% | 1.090235 |
| Slope 0.075; half 20; weighted share 1; global share 0.5 | 593/1116 | 53.14% | 1.136590 | 804/1512 | 53.17% | 1.090325 |
| Slope 0.075; half 20; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136393 | 792/1512 | 52.38% | 1.090512 |
| Slope 0.075; half 20; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136269 | 795/1512 | 52.58% | 1.090795 |
| Slope 0.075; half 25; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136675 | 803/1512 | 53.11% | 1.091398 |
| Slope 0.075; half 25; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136367 | 803/1512 | 53.11% | 1.091281 |
| Slope 0.075; half 25; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136225 | 793/1512 | 52.45% | 1.091237 |
| Slope 0.075; half 25; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136172 | 779/1512 | 51.52% | 1.091265 |
| Slope 0.075; half 25; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136211 | 781/1512 | 51.65% | 1.091373 |
| Slope 0.075; half 25; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136783 | 806/1512 | 53.31% | 1.091200 |
| Slope 0.075; half 25; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136458 | 801/1512 | 52.98% | 1.091081 |
| Slope 0.075; half 25; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136257 | 802/1512 | 53.04% | 1.091058 |
| Slope 0.075; half 25; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136195 | 783/1512 | 51.79% | 1.091120 |
| Slope 0.075; half 25; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.136230 | 777/1512 | 51.39% | 1.091268 |
| Slope 0.075; half 25; weighted share 0.65; global share 0.35 | 598/1116 | 53.58% | 1.136844 | 805/1512 | 53.24% | 1.091110 |
| Slope 0.075; half 25; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136513 | 803/1512 | 53.11% | 1.090988 |
| Slope 0.075; half 25; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136297 | 804/1512 | 53.17% | 1.090971 |
| Slope 0.075; half 25; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136211 | 781/1512 | 51.65% | 1.091049 |
| Slope 0.075; half 25; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136240 | 781/1512 | 51.65% | 1.091218 |
| Slope 0.075; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136908 | 805/1512 | 53.24% | 1.091020 |
| Slope 0.075; half 25; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136569 | 804/1512 | 53.17% | 1.090905 |
| Slope 0.075; half 25; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136345 | 803/1512 | 53.11% | 1.090893 |
| Slope 0.075; half 25; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136241 | 790/1512 | 52.25% | 1.090982 |
| Slope 0.075; half 25; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136251 | 784/1512 | 51.85% | 1.091168 |
| Slope 0.075; half 25; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.136977 | 805/1512 | 53.24% | 1.090931 |
| Slope 0.075; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136625 | 804/1512 | 53.17% | 1.090830 |
| Slope 0.075; half 25; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136398 | 803/1512 | 53.11% | 1.090815 |
| Slope 0.075; half 25; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136273 | 788/1512 | 52.12% | 1.090916 |
| Slope 0.075; half 25; weighted share 0.75; global share 0.65 | 609/1116 | 54.57% | 1.136267 | 790/1512 | 52.25% | 1.091118 |
| Slope 0.075; half 25; weighted share 0.8; global share 0.35 | 590/1116 | 52.87% | 1.137045 | 806/1512 | 53.31% | 1.090845 |
| Slope 0.075; half 25; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136683 | 803/1512 | 53.11% | 1.090756 |
| Slope 0.075; half 25; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136453 | 804/1512 | 53.17% | 1.090743 |
| Slope 0.075; half 25; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136316 | 791/1512 | 52.31% | 1.090851 |
| Slope 0.075; half 25; weighted share 0.8; global share 0.65 | 604/1116 | 54.12% | 1.136283 | 787/1512 | 52.05% | 1.091070 |
| Slope 0.075; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137129 | 806/1512 | 53.31% | 1.090767 |
| Slope 0.075; half 25; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136745 | 803/1512 | 53.11% | 1.090686 |
| Slope 0.075; half 25; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136515 | 805/1512 | 53.24% | 1.090677 |
| Slope 0.075; half 25; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136368 | 790/1512 | 52.25% | 1.090789 |
| Slope 0.075; half 25; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136300 | 784/1512 | 51.85% | 1.091024 |
| Slope 0.075; half 25; weighted share 0.9; global share 0.35 | 589/1116 | 52.78% | 1.137225 | 806/1512 | 53.31% | 1.090692 |
| Slope 0.075; half 25; weighted share 0.9; global share 0.425 | 591/1116 | 52.96% | 1.136807 | 804/1512 | 53.17% | 1.090615 |
| Slope 0.075; half 25; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136580 | 805/1512 | 53.24% | 1.090622 |
| Slope 0.075; half 25; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136420 | 789/1512 | 52.18% | 1.090733 |
| Slope 0.075; half 25; weighted share 0.9; global share 0.65 | 601/1116 | 53.85% | 1.136319 | 791/1512 | 52.31% | 1.090978 |
| Slope 0.075; half 25; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.137468 | 806/1512 | 53.31% | 1.090548 |
| Slope 0.075; half 25; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136949 | 804/1512 | 53.17% | 1.090490 |
| Slope 0.075; half 25; weighted share 1; global share 0.5 | 594/1116 | 53.23% | 1.136718 | 804/1512 | 53.17% | 1.090513 |
| Slope 0.075; half 25; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136523 | 791/1512 | 52.31% | 1.090631 |
| Slope 0.075; half 25; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136391 | 792/1512 | 52.38% | 1.090885 |
| Slope 0.075; half 30; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136786 | 803/1512 | 53.11% | 1.091413 |
| Slope 0.075; half 30; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136486 | 803/1512 | 53.11% | 1.091293 |
| Slope 0.075; half 30; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136339 | 793/1512 | 52.45% | 1.091246 |
| Slope 0.075; half 30; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136262 | 779/1512 | 51.52% | 1.091273 |
| Slope 0.075; half 30; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136277 | 781/1512 | 51.65% | 1.091375 |
| Slope 0.075; half 30; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136880 | 806/1512 | 53.31% | 1.091217 |
| Slope 0.075; half 30; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136570 | 801/1512 | 52.98% | 1.091095 |
| Slope 0.075; half 30; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136385 | 802/1512 | 53.04% | 1.091070 |
| Slope 0.075; half 30; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136297 | 783/1512 | 51.79% | 1.091129 |
| Slope 0.075; half 30; weighted share 0.6; global share 0.65 | 606/1116 | 54.30% | 1.136306 | 777/1512 | 51.39% | 1.091271 |
| Slope 0.075; half 30; weighted share 0.65; global share 0.35 | 598/1116 | 53.58% | 1.136927 | 805/1512 | 53.24% | 1.091129 |
| Slope 0.075; half 30; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136613 | 803/1512 | 53.11% | 1.091003 |
| Slope 0.075; half 30; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136420 | 804/1512 | 53.17% | 1.090983 |
| Slope 0.075; half 30; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136318 | 781/1512 | 51.65% | 1.091058 |
| Slope 0.075; half 30; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.136321 | 781/1512 | 51.65% | 1.091221 |
| Slope 0.075; half 30; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136977 | 805/1512 | 53.24% | 1.091041 |
| Slope 0.075; half 30; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136655 | 804/1512 | 53.17% | 1.090921 |
| Slope 0.075; half 30; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136458 | 803/1512 | 53.11% | 1.090906 |
| Slope 0.075; half 30; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136349 | 790/1512 | 52.25% | 1.090991 |
| Slope 0.075; half 30; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136339 | 784/1512 | 51.85% | 1.091171 |
| Slope 0.075; half 30; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137032 | 805/1512 | 53.24% | 1.090953 |
| Slope 0.075; half 30; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136698 | 804/1512 | 53.17% | 1.090847 |
| Slope 0.075; half 30; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136498 | 803/1512 | 53.11% | 1.090829 |
| Slope 0.075; half 30; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136382 | 788/1512 | 52.12% | 1.090925 |
| Slope 0.075; half 30; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136357 | 790/1512 | 52.25% | 1.091122 |
| Slope 0.075; half 30; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137091 | 806/1512 | 53.31% | 1.090869 |
| Slope 0.075; half 30; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136744 | 803/1512 | 53.11% | 1.090774 |
| Slope 0.075; half 30; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136542 | 804/1512 | 53.17% | 1.090758 |
| Slope 0.075; half 30; weighted share 0.8; global share 0.575 | 597/1116 | 53.49% | 1.136418 | 791/1512 | 52.31% | 1.090859 |
| Slope 0.075; half 30; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.136376 | 787/1512 | 52.05% | 1.091075 |
| Slope 0.075; half 30; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137167 | 806/1512 | 53.31% | 1.090792 |
| Slope 0.075; half 30; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136797 | 803/1512 | 53.11% | 1.090704 |
| Slope 0.075; half 30; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136594 | 805/1512 | 53.24% | 1.090693 |
| Slope 0.075; half 30; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136463 | 790/1512 | 52.25% | 1.090799 |
| Slope 0.075; half 30; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136395 | 784/1512 | 51.85% | 1.091028 |
| Slope 0.075; half 30; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137250 | 806/1512 | 53.31% | 1.090718 |
| Slope 0.075; half 30; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136850 | 804/1512 | 53.17% | 1.090635 |
| Slope 0.075; half 30; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136651 | 805/1512 | 53.24% | 1.090638 |
| Slope 0.075; half 30; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136510 | 789/1512 | 52.18% | 1.090743 |
| Slope 0.075; half 30; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136417 | 791/1512 | 52.31% | 1.090982 |
| Slope 0.075; half 30; weighted share 1; global share 0.35 | 593/1116 | 53.14% | 1.137421 | 806/1512 | 53.31% | 1.090576 |
| Slope 0.075; half 30; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136975 | 804/1512 | 53.17% | 1.090512 |
| Slope 0.075; half 30; weighted share 1; global share 0.5 | 595/1116 | 53.32% | 1.136773 | 804/1512 | 53.17% | 1.090530 |
| Slope 0.075; half 30; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136611 | 791/1512 | 52.31% | 1.090641 |
| Slope 0.075; half 30; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136484 | 792/1512 | 52.38% | 1.090890 |
| Slope 0.075; half 35; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136820 | 804/1512 | 53.17% | 1.091538 |
| Slope 0.075; half 35; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136503 | 800/1512 | 52.91% | 1.091411 |
| Slope 0.075; half 35; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.136360 | 796/1512 | 52.65% | 1.091340 |
| Slope 0.075; half 35; weighted share 0.5; global share 0.575 | 609/1116 | 54.57% | 1.136273 | 775/1512 | 51.26% | 1.091350 |
| Slope 0.075; half 35; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136218 | 779/1512 | 51.52% | 1.091428 |
| Slope 0.075; half 35; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136905 | 805/1512 | 53.24% | 1.091352 |
| Slope 0.075; half 35; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136583 | 802/1512 | 53.04% | 1.091227 |
| Slope 0.075; half 35; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136401 | 802/1512 | 53.04% | 1.091183 |
| Slope 0.075; half 35; weighted share 0.6; global share 0.575 | 607/1116 | 54.39% | 1.136284 | 787/1512 | 52.05% | 1.091221 |
| Slope 0.075; half 35; weighted share 0.6; global share 0.65 | 606/1116 | 54.30% | 1.136235 | 777/1512 | 51.39% | 1.091333 |
| Slope 0.075; half 35; weighted share 0.65; global share 0.35 | 598/1116 | 53.58% | 1.136948 | 806/1512 | 53.31% | 1.091273 |
| Slope 0.075; half 35; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136624 | 801/1512 | 52.98% | 1.091141 |
| Slope 0.075; half 35; weighted share 0.65; global share 0.5 | 609/1116 | 54.57% | 1.136436 | 802/1512 | 53.04% | 1.091106 |
| Slope 0.075; half 35; weighted share 0.65; global share 0.575 | 607/1116 | 54.39% | 1.136290 | 783/1512 | 51.79% | 1.091158 |
| Slope 0.075; half 35; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.136245 | 779/1512 | 51.52% | 1.091288 |
| Slope 0.075; half 35; weighted share 0.7; global share 0.35 | 595/1116 | 53.32% | 1.136990 | 805/1512 | 53.24% | 1.091196 |
| Slope 0.075; half 35; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136664 | 803/1512 | 53.11% | 1.091061 |
| Slope 0.075; half 35; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136471 | 804/1512 | 53.17% | 1.091030 |
| Slope 0.075; half 35; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136306 | 782/1512 | 51.72% | 1.091098 |
| Slope 0.075; half 35; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136255 | 782/1512 | 51.72% | 1.091242 |
| Slope 0.075; half 35; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137033 | 805/1512 | 53.24% | 1.091119 |
| Slope 0.075; half 35; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136705 | 804/1512 | 53.17% | 1.090990 |
| Slope 0.075; half 35; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136507 | 803/1512 | 53.11% | 1.090962 |
| Slope 0.075; half 35; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136324 | 790/1512 | 52.25% | 1.091039 |
| Slope 0.075; half 35; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136265 | 783/1512 | 51.79% | 1.091198 |
| Slope 0.075; half 35; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137081 | 805/1512 | 53.24% | 1.091042 |
| Slope 0.075; half 35; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136747 | 804/1512 | 53.17% | 1.090926 |
| Slope 0.075; half 35; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136542 | 802/1512 | 53.04% | 1.090894 |
| Slope 0.075; half 35; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136345 | 788/1512 | 52.12% | 1.090980 |
| Slope 0.075; half 35; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136275 | 789/1512 | 52.18% | 1.091155 |
| Slope 0.075; half 35; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137146 | 806/1512 | 53.31% | 1.090968 |
| Slope 0.075; half 35; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136793 | 803/1512 | 53.11% | 1.090864 |
| Slope 0.075; half 35; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136580 | 804/1512 | 53.17% | 1.090831 |
| Slope 0.075; half 35; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136375 | 791/1512 | 52.31% | 1.090922 |
| Slope 0.075; half 35; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136285 | 786/1512 | 51.98% | 1.091114 |
| Slope 0.075; half 35; weighted share 0.9; global share 0.35 | 595/1116 | 53.32% | 1.137213 | 806/1512 | 53.31% | 1.090905 |
| Slope 0.075; half 35; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136838 | 803/1512 | 53.11% | 1.090802 |
| Slope 0.075; half 35; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136619 | 805/1512 | 53.24% | 1.090778 |
| Slope 0.075; half 35; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136407 | 790/1512 | 52.25% | 1.090867 |
| Slope 0.075; half 35; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.136298 | 784/1512 | 51.85% | 1.091072 |
| Slope 0.075; half 35; weighted share 1; global share 0.35 | 592/1116 | 53.05% | 1.137351 | 806/1512 | 53.31% | 1.090783 |
| Slope 0.075; half 35; weighted share 1; global share 0.425 | 596/1116 | 53.41% | 1.136939 | 804/1512 | 53.17% | 1.090683 |
| Slope 0.075; half 35; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136698 | 804/1512 | 53.17% | 1.090684 |
| Slope 0.075; half 35; weighted share 1; global share 0.575 | 594/1116 | 53.23% | 1.136478 | 789/1512 | 52.18% | 1.090770 |
| Slope 0.075; half 35; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136340 | 793/1512 | 52.45% | 1.090990 |
| Slope 0.075; half 40; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136906 | 804/1512 | 53.17% | 1.091538 |
| Slope 0.075; half 40; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136555 | 800/1512 | 52.91% | 1.091411 |
| Slope 0.075; half 40; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136410 | 796/1512 | 52.65% | 1.091340 |
| Slope 0.075; half 40; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136303 | 775/1512 | 51.26% | 1.091350 |
| Slope 0.075; half 40; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136232 | 779/1512 | 51.52% | 1.091428 |
| Slope 0.075; half 40; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136937 | 805/1512 | 53.24% | 1.091352 |
| Slope 0.075; half 40; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136601 | 802/1512 | 53.04% | 1.091227 |
| Slope 0.075; half 40; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136416 | 802/1512 | 53.04% | 1.091183 |
| Slope 0.075; half 40; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.136293 | 787/1512 | 52.05% | 1.091221 |
| Slope 0.075; half 40; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.136241 | 777/1512 | 51.39% | 1.091333 |
| Slope 0.075; half 40; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136961 | 806/1512 | 53.31% | 1.091273 |
| Slope 0.075; half 40; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136624 | 801/1512 | 52.98% | 1.091141 |
| Slope 0.075; half 40; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136424 | 802/1512 | 53.04% | 1.091106 |
| Slope 0.075; half 40; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136296 | 783/1512 | 51.79% | 1.091158 |
| Slope 0.075; half 40; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.136251 | 779/1512 | 51.52% | 1.091288 |
| Slope 0.075; half 40; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136985 | 805/1512 | 53.24% | 1.091196 |
| Slope 0.075; half 40; weighted share 0.7; global share 0.425 | 609/1116 | 54.57% | 1.136649 | 803/1512 | 53.11% | 1.091061 |
| Slope 0.075; half 40; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136450 | 804/1512 | 53.17% | 1.091030 |
| Slope 0.075; half 40; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136302 | 782/1512 | 51.72% | 1.091098 |
| Slope 0.075; half 40; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136261 | 782/1512 | 51.72% | 1.091242 |
| Slope 0.075; half 40; weighted share 0.75; global share 0.35 | 607/1116 | 54.39% | 1.137010 | 805/1512 | 53.24% | 1.091119 |
| Slope 0.075; half 40; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136679 | 804/1512 | 53.17% | 1.090990 |
| Slope 0.075; half 40; weighted share 0.75; global share 0.5 | 609/1116 | 54.57% | 1.136484 | 803/1512 | 53.11% | 1.090962 |
| Slope 0.075; half 40; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.136318 | 790/1512 | 52.25% | 1.091039 |
| Slope 0.075; half 40; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.136272 | 783/1512 | 51.79% | 1.091198 |
| Slope 0.075; half 40; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.137050 | 805/1512 | 53.24% | 1.091042 |
| Slope 0.075; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136720 | 804/1512 | 53.17% | 1.090926 |
| Slope 0.075; half 40; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136518 | 802/1512 | 53.04% | 1.090894 |
| Slope 0.075; half 40; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136335 | 788/1512 | 52.12% | 1.090980 |
| Slope 0.075; half 40; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.136282 | 789/1512 | 52.18% | 1.091155 |
| Slope 0.075; half 40; weighted share 0.85; global share 0.35 | 599/1116 | 53.67% | 1.137097 | 806/1512 | 53.31% | 1.090968 |
| Slope 0.075; half 40; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136763 | 803/1512 | 53.11% | 1.090864 |
| Slope 0.075; half 40; weighted share 0.85; global share 0.5 | 610/1116 | 54.66% | 1.136554 | 804/1512 | 53.17% | 1.090831 |
| Slope 0.075; half 40; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136353 | 791/1512 | 52.31% | 1.090922 |
| Slope 0.075; half 40; weighted share 0.85; global share 0.65 | 609/1116 | 54.57% | 1.136293 | 786/1512 | 51.98% | 1.091114 |
| Slope 0.075; half 40; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.137153 | 806/1512 | 53.31% | 1.090905 |
| Slope 0.075; half 40; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136807 | 803/1512 | 53.11% | 1.090802 |
| Slope 0.075; half 40; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136592 | 805/1512 | 53.24% | 1.090778 |
| Slope 0.075; half 40; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136384 | 790/1512 | 52.25% | 1.090867 |
| Slope 0.075; half 40; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136303 | 784/1512 | 51.85% | 1.091072 |
| Slope 0.075; half 40; weighted share 1; global share 0.35 | 595/1116 | 53.32% | 1.137284 | 806/1512 | 53.31% | 1.090783 |
| Slope 0.075; half 40; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136894 | 804/1512 | 53.17% | 1.090683 |
| Slope 0.075; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136668 | 804/1512 | 53.17% | 1.090684 |
| Slope 0.075; half 40; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136452 | 789/1512 | 52.18% | 1.090770 |
| Slope 0.075; half 40; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.136334 | 793/1512 | 52.45% | 1.090990 |
| Slope 0.075; half 45; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136664 | 786/1512 | 51.98% | 1.092532 |
| Slope 0.075; half 45; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136405 | 784/1512 | 51.85% | 1.092287 |
| Slope 0.075; half 45; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136330 | 785/1512 | 51.92% | 1.092103 |
| Slope 0.075; half 45; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136261 | 772/1512 | 51.06% | 1.091988 |
| Slope 0.075; half 45; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136235 | 776/1512 | 51.32% | 1.091957 |
| Slope 0.075; half 45; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136598 | 786/1512 | 51.98% | 1.092511 |
| Slope 0.075; half 45; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136366 | 784/1512 | 51.85% | 1.092273 |
| Slope 0.075; half 45; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136289 | 785/1512 | 51.92% | 1.092092 |
| Slope 0.075; half 45; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.136227 | 772/1512 | 51.06% | 1.091983 |
| Slope 0.075; half 45; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136224 | 776/1512 | 51.32% | 1.091959 |
| Slope 0.075; half 45; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136573 | 786/1512 | 51.98% | 1.092501 |
| Slope 0.075; half 45; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136347 | 784/1512 | 51.85% | 1.092266 |
| Slope 0.075; half 45; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136269 | 785/1512 | 51.92% | 1.092087 |
| Slope 0.075; half 45; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136218 | 772/1512 | 51.06% | 1.091982 |
| Slope 0.075; half 45; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136223 | 776/1512 | 51.32% | 1.091963 |
| Slope 0.075; half 45; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136549 | 786/1512 | 51.98% | 1.092490 |
| Slope 0.075; half 45; weighted share 0.7; global share 0.425 | 609/1116 | 54.57% | 1.136328 | 784/1512 | 51.85% | 1.092259 |
| Slope 0.075; half 45; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136254 | 785/1512 | 51.92% | 1.092082 |
| Slope 0.075; half 45; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136212 | 772/1512 | 51.06% | 1.091981 |
| Slope 0.075; half 45; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136223 | 776/1512 | 51.32% | 1.091966 |
| Slope 0.075; half 45; weighted share 0.75; global share 0.35 | 607/1116 | 54.39% | 1.136524 | 786/1512 | 51.98% | 1.092482 |
| Slope 0.075; half 45; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136315 | 784/1512 | 51.85% | 1.092252 |
| Slope 0.075; half 45; weighted share 0.75; global share 0.5 | 609/1116 | 54.57% | 1.136247 | 785/1512 | 51.92% | 1.092076 |
| Slope 0.075; half 45; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.136205 | 772/1512 | 51.06% | 1.091980 |
| Slope 0.075; half 45; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136223 | 776/1512 | 51.32% | 1.091969 |
| Slope 0.075; half 45; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136516 | 786/1512 | 51.98% | 1.092474 |
| Slope 0.075; half 45; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136313 | 784/1512 | 51.85% | 1.092245 |
| Slope 0.075; half 45; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136239 | 785/1512 | 51.92% | 1.092072 |
| Slope 0.075; half 45; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136199 | 772/1512 | 51.06% | 1.091979 |
| Slope 0.075; half 45; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136224 | 776/1512 | 51.32% | 1.091972 |
| Slope 0.075; half 45; weighted share 0.85; global share 0.35 | 599/1116 | 53.67% | 1.136513 | 786/1512 | 51.98% | 1.092466 |
| Slope 0.075; half 45; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136313 | 784/1512 | 51.85% | 1.092238 |
| Slope 0.075; half 45; weighted share 0.85; global share 0.5 | 610/1116 | 54.66% | 1.136236 | 785/1512 | 51.92% | 1.092069 |
| Slope 0.075; half 45; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136192 | 772/1512 | 51.06% | 1.091978 |
| Slope 0.075; half 45; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136224 | 776/1512 | 51.32% | 1.091975 |
| Slope 0.075; half 45; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.136510 | 786/1512 | 51.98% | 1.092458 |
| Slope 0.075; half 45; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136314 | 784/1512 | 51.85% | 1.092231 |
| Slope 0.075; half 45; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136237 | 785/1512 | 51.92% | 1.092065 |
| Slope 0.075; half 45; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136188 | 772/1512 | 51.06% | 1.091977 |
| Slope 0.075; half 45; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136224 | 776/1512 | 51.32% | 1.091978 |
| Slope 0.075; half 45; weighted share 1; global share 0.35 | 595/1116 | 53.32% | 1.136507 | 786/1512 | 51.98% | 1.092442 |
| Slope 0.075; half 45; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136315 | 784/1512 | 51.85% | 1.092217 |
| Slope 0.075; half 45; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136237 | 785/1512 | 51.92% | 1.092060 |
| Slope 0.075; half 45; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136185 | 772/1512 | 51.06% | 1.091975 |
| Slope 0.075; half 45; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.136226 | 776/1512 | 51.32% | 1.091987 |
| Slope 0.075; half 50; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136664 | 786/1512 | 51.98% | 1.092532 |
| Slope 0.075; half 50; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136405 | 784/1512 | 51.85% | 1.092287 |
| Slope 0.075; half 50; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136330 | 785/1512 | 51.92% | 1.092103 |
| Slope 0.075; half 50; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136261 | 772/1512 | 51.06% | 1.091988 |
| Slope 0.075; half 50; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136235 | 776/1512 | 51.32% | 1.091957 |
| Slope 0.075; half 50; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136598 | 786/1512 | 51.98% | 1.092511 |
| Slope 0.075; half 50; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136366 | 784/1512 | 51.85% | 1.092273 |
| Slope 0.075; half 50; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136289 | 785/1512 | 51.92% | 1.092092 |
| Slope 0.075; half 50; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.136227 | 772/1512 | 51.06% | 1.091983 |
| Slope 0.075; half 50; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136224 | 776/1512 | 51.32% | 1.091959 |
| Slope 0.075; half 50; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136573 | 786/1512 | 51.98% | 1.092501 |
| Slope 0.075; half 50; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136347 | 784/1512 | 51.85% | 1.092266 |
| Slope 0.075; half 50; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136269 | 785/1512 | 51.92% | 1.092087 |
| Slope 0.075; half 50; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136218 | 772/1512 | 51.06% | 1.091982 |
| Slope 0.075; half 50; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136223 | 776/1512 | 51.32% | 1.091963 |
| Slope 0.075; half 50; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136549 | 786/1512 | 51.98% | 1.092490 |
| Slope 0.075; half 50; weighted share 0.7; global share 0.425 | 609/1116 | 54.57% | 1.136328 | 784/1512 | 51.85% | 1.092259 |
| Slope 0.075; half 50; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136254 | 785/1512 | 51.92% | 1.092082 |
| Slope 0.075; half 50; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136212 | 772/1512 | 51.06% | 1.091981 |
| Slope 0.075; half 50; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136223 | 776/1512 | 51.32% | 1.091966 |
| Slope 0.075; half 50; weighted share 0.75; global share 0.35 | 607/1116 | 54.39% | 1.136524 | 786/1512 | 51.98% | 1.092482 |
| Slope 0.075; half 50; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136315 | 784/1512 | 51.85% | 1.092252 |
| Slope 0.075; half 50; weighted share 0.75; global share 0.5 | 609/1116 | 54.57% | 1.136247 | 785/1512 | 51.92% | 1.092076 |
| Slope 0.075; half 50; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.136205 | 772/1512 | 51.06% | 1.091980 |
| Slope 0.075; half 50; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136223 | 776/1512 | 51.32% | 1.091969 |
| Slope 0.075; half 50; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136516 | 786/1512 | 51.98% | 1.092474 |
| Slope 0.075; half 50; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136313 | 784/1512 | 51.85% | 1.092245 |
| Slope 0.075; half 50; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136239 | 785/1512 | 51.92% | 1.092072 |
| Slope 0.075; half 50; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136199 | 772/1512 | 51.06% | 1.091979 |
| Slope 0.075; half 50; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136224 | 776/1512 | 51.32% | 1.091972 |
| Slope 0.075; half 50; weighted share 0.85; global share 0.35 | 599/1116 | 53.67% | 1.136513 | 786/1512 | 51.98% | 1.092466 |
| Slope 0.075; half 50; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136313 | 784/1512 | 51.85% | 1.092238 |
| Slope 0.075; half 50; weighted share 0.85; global share 0.5 | 610/1116 | 54.66% | 1.136236 | 785/1512 | 51.92% | 1.092069 |
| Slope 0.075; half 50; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136192 | 772/1512 | 51.06% | 1.091978 |
| Slope 0.075; half 50; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136224 | 776/1512 | 51.32% | 1.091975 |
| Slope 0.075; half 50; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.136510 | 786/1512 | 51.98% | 1.092458 |
| Slope 0.075; half 50; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136314 | 784/1512 | 51.85% | 1.092231 |
| Slope 0.075; half 50; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136237 | 785/1512 | 51.92% | 1.092065 |
| Slope 0.075; half 50; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136188 | 772/1512 | 51.06% | 1.091977 |
| Slope 0.075; half 50; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136224 | 776/1512 | 51.32% | 1.091978 |
| Slope 0.075; half 50; weighted share 1; global share 0.35 | 595/1116 | 53.32% | 1.136507 | 786/1512 | 51.98% | 1.092442 |
| Slope 0.075; half 50; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136315 | 784/1512 | 51.85% | 1.092217 |
| Slope 0.075; half 50; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136237 | 785/1512 | 51.92% | 1.092060 |
| Slope 0.075; half 50; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136185 | 772/1512 | 51.06% | 1.091975 |
| Slope 0.075; half 50; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.136226 | 776/1512 | 51.32% | 1.091987 |
| Slope 0.075; half 60; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136618 | 786/1512 | 51.98% | 1.092532 |
| Slope 0.075; half 60; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136357 | 784/1512 | 51.85% | 1.092287 |
| Slope 0.075; half 60; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136277 | 785/1512 | 51.92% | 1.092103 |
| Slope 0.075; half 60; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136217 | 772/1512 | 51.06% | 1.091988 |
| Slope 0.075; half 60; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136195 | 776/1512 | 51.32% | 1.091957 |
| Slope 0.075; half 60; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136542 | 786/1512 | 51.98% | 1.092511 |
| Slope 0.075; half 60; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136307 | 784/1512 | 51.85% | 1.092273 |
| Slope 0.075; half 60; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136226 | 785/1512 | 51.92% | 1.092092 |
| Slope 0.075; half 60; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.136173 | 772/1512 | 51.06% | 1.091983 |
| Slope 0.075; half 60; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136176 | 776/1512 | 51.32% | 1.091959 |
| Slope 0.075; half 60; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136513 | 786/1512 | 51.98% | 1.092501 |
| Slope 0.075; half 60; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136282 | 784/1512 | 51.85% | 1.092266 |
| Slope 0.075; half 60; weighted share 0.65; global share 0.5 | 610/1116 | 54.66% | 1.136201 | 785/1512 | 51.92% | 1.092087 |
| Slope 0.075; half 60; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136160 | 772/1512 | 51.06% | 1.091982 |
| Slope 0.075; half 60; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136169 | 776/1512 | 51.32% | 1.091963 |
| Slope 0.075; half 60; weighted share 0.7; global share 0.35 | 607/1116 | 54.39% | 1.136484 | 786/1512 | 51.98% | 1.092490 |
| Slope 0.075; half 60; weighted share 0.7; global share 0.425 | 609/1116 | 54.57% | 1.136257 | 784/1512 | 51.85% | 1.092259 |
| Slope 0.075; half 60; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136180 | 785/1512 | 51.92% | 1.092082 |
| Slope 0.075; half 60; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136149 | 772/1512 | 51.06% | 1.091981 |
| Slope 0.075; half 60; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136164 | 776/1512 | 51.32% | 1.091966 |
| Slope 0.075; half 60; weighted share 0.75; global share 0.35 | 607/1116 | 54.39% | 1.136455 | 786/1512 | 51.98% | 1.092482 |
| Slope 0.075; half 60; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136238 | 784/1512 | 51.85% | 1.092252 |
| Slope 0.075; half 60; weighted share 0.75; global share 0.5 | 609/1116 | 54.57% | 1.136168 | 785/1512 | 51.92% | 1.092076 |
| Slope 0.075; half 60; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.136138 | 772/1512 | 51.06% | 1.091980 |
| Slope 0.075; half 60; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.136159 | 776/1512 | 51.32% | 1.091969 |
| Slope 0.075; half 60; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136442 | 786/1512 | 51.98% | 1.092474 |
| Slope 0.075; half 60; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136229 | 784/1512 | 51.85% | 1.092245 |
| Slope 0.075; half 60; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136155 | 785/1512 | 51.92% | 1.092072 |
| Slope 0.075; half 60; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136127 | 772/1512 | 51.06% | 1.091979 |
| Slope 0.075; half 60; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136154 | 776/1512 | 51.32% | 1.091972 |
| Slope 0.075; half 60; weighted share 0.85; global share 0.35 | 599/1116 | 53.67% | 1.136434 | 786/1512 | 51.98% | 1.092466 |
| Slope 0.075; half 60; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136224 | 784/1512 | 51.85% | 1.092238 |
| Slope 0.075; half 60; weighted share 0.85; global share 0.5 | 610/1116 | 54.66% | 1.136147 | 785/1512 | 51.92% | 1.092069 |
| Slope 0.075; half 60; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136116 | 772/1512 | 51.06% | 1.091978 |
| Slope 0.075; half 60; weighted share 0.85; global share 0.65 | 609/1116 | 54.57% | 1.136148 | 776/1512 | 51.32% | 1.091975 |
| Slope 0.075; half 60; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.136427 | 786/1512 | 51.98% | 1.092458 |
| Slope 0.075; half 60; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136218 | 784/1512 | 51.85% | 1.092231 |
| Slope 0.075; half 60; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136142 | 785/1512 | 51.92% | 1.092065 |
| Slope 0.075; half 60; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136106 | 772/1512 | 51.06% | 1.091977 |
| Slope 0.075; half 60; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.136143 | 776/1512 | 51.32% | 1.091978 |
| Slope 0.075; half 60; weighted share 1; global share 0.35 | 595/1116 | 53.32% | 1.136415 | 786/1512 | 51.98% | 1.092442 |
| Slope 0.075; half 60; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136207 | 784/1512 | 51.85% | 1.092217 |
| Slope 0.075; half 60; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136132 | 785/1512 | 51.92% | 1.092060 |
| Slope 0.075; half 60; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136091 | 772/1512 | 51.06% | 1.091975 |
| Slope 0.075; half 60; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136134 | 776/1512 | 51.32% | 1.091987 |
| Slope 0.075; half 80; weighted share 0.5; global share 0.35 | 602/1116 | 53.94% | 1.136251 | 786/1512 | 51.98% | 1.092605 |
| Slope 0.075; half 80; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136049 | 784/1512 | 51.85% | 1.092351 |
| Slope 0.075; half 80; weighted share 0.5; global share 0.5 | 608/1116 | 54.48% | 1.136004 | 785/1512 | 51.92% | 1.092152 |
| Slope 0.075; half 80; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.135988 | 772/1512 | 51.06% | 1.092027 |
| Slope 0.075; half 80; weighted share 0.5; global share 0.65 | 605/1116 | 54.21% | 1.136021 | 776/1512 | 51.32% | 1.091978 |
| Slope 0.075; half 80; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136089 | 786/1512 | 51.98% | 1.092599 |
| Slope 0.075; half 80; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.135925 | 784/1512 | 51.85% | 1.092350 |
| Slope 0.075; half 80; weighted share 0.6; global share 0.5 | 608/1116 | 54.48% | 1.135898 | 785/1512 | 51.92% | 1.092151 |
| Slope 0.075; half 80; weighted share 0.6; global share 0.575 | 607/1116 | 54.39% | 1.135895 | 772/1512 | 51.06% | 1.092029 |
| Slope 0.075; half 80; weighted share 0.6; global share 0.65 | 604/1116 | 54.12% | 1.135967 | 776/1512 | 51.32% | 1.091984 |
| Slope 0.075; half 80; weighted share 0.65; global share 0.35 | 606/1116 | 54.30% | 1.136017 | 786/1512 | 51.98% | 1.092596 |
| Slope 0.075; half 80; weighted share 0.65; global share 0.425 | 609/1116 | 54.57% | 1.135864 | 784/1512 | 51.85% | 1.092349 |
| Slope 0.075; half 80; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.135845 | 785/1512 | 51.92% | 1.092150 |
| Slope 0.075; half 80; weighted share 0.65; global share 0.575 | 607/1116 | 54.39% | 1.135857 | 772/1512 | 51.06% | 1.092032 |
| Slope 0.075; half 80; weighted share 0.65; global share 0.65 | 603/1116 | 54.03% | 1.135942 | 776/1512 | 51.32% | 1.091989 |
| Slope 0.075; half 80; weighted share 0.7; global share 0.35 | 606/1116 | 54.30% | 1.135945 | 786/1512 | 51.98% | 1.092592 |
| Slope 0.075; half 80; weighted share 0.7; global share 0.425 | 609/1116 | 54.57% | 1.135802 | 784/1512 | 51.85% | 1.092349 |
| Slope 0.075; half 80; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.135797 | 785/1512 | 51.92% | 1.092150 |
| Slope 0.075; half 80; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.135823 | 772/1512 | 51.06% | 1.092034 |
| Slope 0.075; half 80; weighted share 0.7; global share 0.65 | 602/1116 | 53.94% | 1.135916 | 776/1512 | 51.32% | 1.091993 |
| Slope 0.075; half 80; weighted share 0.75; global share 0.35 | 607/1116 | 54.39% | 1.135874 | 786/1512 | 51.98% | 1.092591 |
| Slope 0.075; half 80; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.135746 | 784/1512 | 51.85% | 1.092348 |
| Slope 0.075; half 80; weighted share 0.75; global share 0.5 | 609/1116 | 54.57% | 1.135757 | 785/1512 | 51.92% | 1.092149 |
| Slope 0.075; half 80; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.135789 | 772/1512 | 51.06% | 1.092037 |
| Slope 0.075; half 80; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.135891 | 776/1512 | 51.32% | 1.091998 |
| Slope 0.075; half 80; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.135820 | 786/1512 | 51.98% | 1.092590 |
| Slope 0.075; half 80; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.135700 | 784/1512 | 51.85% | 1.092347 |
| Slope 0.075; half 80; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.135717 | 785/1512 | 51.92% | 1.092150 |
| Slope 0.075; half 80; weighted share 0.8; global share 0.575 | 608/1116 | 54.48% | 1.135755 | 772/1512 | 51.06% | 1.092039 |
| Slope 0.075; half 80; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.135865 | 776/1512 | 51.32% | 1.092003 |
| Slope 0.075; half 80; weighted share 0.85; global share 0.35 | 607/1116 | 54.39% | 1.135771 | 786/1512 | 51.98% | 1.092590 |
| Slope 0.075; half 80; weighted share 0.85; global share 0.425 | 609/1116 | 54.57% | 1.135658 | 784/1512 | 51.85% | 1.092346 |
| Slope 0.075; half 80; weighted share 0.85; global share 0.5 | 609/1116 | 54.57% | 1.135678 | 785/1512 | 51.92% | 1.092151 |
| Slope 0.075; half 80; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.135721 | 772/1512 | 51.06% | 1.092042 |
| Slope 0.075; half 80; weighted share 0.85; global share 0.65 | 603/1116 | 54.03% | 1.135840 | 776/1512 | 51.32% | 1.092007 |
| Slope 0.075; half 80; weighted share 0.9; global share 0.35 | 606/1116 | 54.30% | 1.135723 | 786/1512 | 51.98% | 1.092589 |
| Slope 0.075; half 80; weighted share 0.9; global share 0.425 | 609/1116 | 54.57% | 1.135616 | 784/1512 | 51.85% | 1.092346 |
| Slope 0.075; half 80; weighted share 0.9; global share 0.5 | 609/1116 | 54.57% | 1.135642 | 785/1512 | 51.92% | 1.092152 |
| Slope 0.075; half 80; weighted share 0.9; global share 0.575 | 608/1116 | 54.48% | 1.135687 | 772/1512 | 51.06% | 1.092044 |
| Slope 0.075; half 80; weighted share 0.9; global share 0.65 | 603/1116 | 54.03% | 1.135814 | 776/1512 | 51.32% | 1.092012 |
| Slope 0.075; half 80; weighted share 1; global share 0.35 | 607/1116 | 54.39% | 1.135628 | 786/1512 | 51.98% | 1.092587 |
| Slope 0.075; half 80; weighted share 1; global share 0.425 | 609/1116 | 54.57% | 1.135532 | 784/1512 | 51.85% | 1.092344 |
| Slope 0.075; half 80; weighted share 1; global share 0.5 | 609/1116 | 54.57% | 1.135570 | 785/1512 | 51.92% | 1.092156 |
| Slope 0.075; half 80; weighted share 1; global share 0.575 | 607/1116 | 54.39% | 1.135626 | 772/1512 | 51.06% | 1.092049 |
| Slope 0.075; half 80; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.135765 | 776/1512 | 51.32% | 1.092024 |
| Slope 0.085; half 15; weighted share 0.5; global share 0.35 | 597/1116 | 53.49% | 1.136951 | 805/1512 | 53.24% | 1.091272 |
| Slope 0.085; half 15; weighted share 0.5; global share 0.425 | 596/1116 | 53.41% | 1.136644 | 803/1512 | 53.11% | 1.091168 |
| Slope 0.085; half 15; weighted share 0.5; global share 0.5 | 597/1116 | 53.49% | 1.136439 | 803/1512 | 53.11% | 1.091154 |
| Slope 0.085; half 15; weighted share 0.5; global share 0.575 | 598/1116 | 53.58% | 1.136271 | 788/1512 | 52.12% | 1.091233 |
| Slope 0.085; half 15; weighted share 0.5; global share 0.65 | 602/1116 | 53.94% | 1.136266 | 776/1512 | 51.32% | 1.091394 |
| Slope 0.085; half 15; weighted share 0.6; global share 0.35 | 594/1116 | 53.23% | 1.137222 | 806/1512 | 53.31% | 1.091065 |
| Slope 0.085; half 15; weighted share 0.6; global share 0.425 | 595/1116 | 53.32% | 1.136837 | 804/1512 | 53.17% | 1.090964 |
| Slope 0.085; half 15; weighted share 0.6; global share 0.5 | 593/1116 | 53.14% | 1.136593 | 804/1512 | 53.17% | 1.090966 |
| Slope 0.085; half 15; weighted share 0.6; global share 0.575 | 598/1116 | 53.58% | 1.136409 | 789/1512 | 52.18% | 1.091096 |
| Slope 0.085; half 15; weighted share 0.6; global share 0.65 | 594/1116 | 53.23% | 1.136320 | 782/1512 | 51.72% | 1.091298 |
| Slope 0.085; half 15; weighted share 0.65; global share 0.35 | 595/1116 | 53.32% | 1.137368 | 805/1512 | 53.24% | 1.090967 |
| Slope 0.085; half 15; weighted share 0.65; global share 0.425 | 597/1116 | 53.49% | 1.136961 | 805/1512 | 53.24% | 1.090882 |
| Slope 0.085; half 15; weighted share 0.65; global share 0.5 | 594/1116 | 53.23% | 1.136677 | 803/1512 | 53.11% | 1.090886 |
| Slope 0.085; half 15; weighted share 0.65; global share 0.575 | 597/1116 | 53.49% | 1.136482 | 791/1512 | 52.31% | 1.091030 |
| Slope 0.085; half 15; weighted share 0.65; global share 0.65 | 595/1116 | 53.32% | 1.136367 | 788/1512 | 52.12% | 1.091255 |
| Slope 0.085; half 15; weighted share 0.7; global share 0.35 | 592/1116 | 53.05% | 1.137516 | 805/1512 | 53.24% | 1.090877 |
| Slope 0.085; half 15; weighted share 0.7; global share 0.425 | 592/1116 | 53.05% | 1.137092 | 805/1512 | 53.24% | 1.090804 |
| Slope 0.085; half 15; weighted share 0.7; global share 0.5 | 594/1116 | 53.23% | 1.136764 | 802/1512 | 53.04% | 1.090816 |
| Slope 0.085; half 15; weighted share 0.7; global share 0.575 | 594/1116 | 53.23% | 1.136563 | 791/1512 | 52.31% | 1.090967 |
| Slope 0.085; half 15; weighted share 0.7; global share 0.65 | 596/1116 | 53.41% | 1.136429 | 787/1512 | 52.05% | 1.091212 |
| Slope 0.085; half 15; weighted share 0.75; global share 0.35 | 589/1116 | 52.78% | 1.137664 | 806/1512 | 53.31% | 1.090800 |
| Slope 0.085; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.137223 | 804/1512 | 53.17% | 1.090728 |
| Slope 0.085; half 15; weighted share 0.75; global share 0.5 | 595/1116 | 53.32% | 1.136867 | 804/1512 | 53.17% | 1.090753 |
| Slope 0.085; half 15; weighted share 0.75; global share 0.575 | 593/1116 | 53.14% | 1.136648 | 793/1512 | 52.45% | 1.090909 |
| Slope 0.085; half 15; weighted share 0.75; global share 0.65 | 594/1116 | 53.23% | 1.136493 | 784/1512 | 51.85% | 1.091169 |
| Slope 0.085; half 15; weighted share 0.8; global share 0.35 | 588/1116 | 52.69% | 1.137817 | 806/1512 | 53.31% | 1.090725 |
| Slope 0.085; half 15; weighted share 0.8; global share 0.425 | 590/1116 | 52.87% | 1.137354 | 804/1512 | 53.17% | 1.090661 |
| Slope 0.085; half 15; weighted share 0.8; global share 0.5 | 591/1116 | 52.96% | 1.136985 | 805/1512 | 53.24% | 1.090702 |
| Slope 0.085; half 15; weighted share 0.8; global share 0.575 | 595/1116 | 53.32% | 1.136734 | 792/1512 | 52.38% | 1.090862 |
| Slope 0.085; half 15; weighted share 0.8; global share 0.65 | 592/1116 | 53.05% | 1.136557 | 789/1512 | 52.18% | 1.091129 |
| Slope 0.085; half 15; weighted share 0.85; global share 0.35 | 584/1116 | 52.33% | 1.137990 | 806/1512 | 53.31% | 1.090655 |
| Slope 0.085; half 15; weighted share 0.85; global share 0.425 | 589/1116 | 52.78% | 1.137485 | 804/1512 | 53.17% | 1.090606 |
| Slope 0.085; half 15; weighted share 0.85; global share 0.5 | 590/1116 | 52.87% | 1.137116 | 805/1512 | 53.24% | 1.090655 |
| Slope 0.085; half 15; weighted share 0.85; global share 0.575 | 594/1116 | 53.23% | 1.136825 | 791/1512 | 52.31% | 1.090818 |
| Slope 0.085; half 15; weighted share 0.85; global share 0.65 | 593/1116 | 53.14% | 1.136627 | 793/1512 | 52.45% | 1.091088 |
| Slope 0.085; half 15; weighted share 0.9; global share 0.35 | 582/1116 | 52.15% | 1.138184 | 806/1512 | 53.31% | 1.090591 |
| Slope 0.085; half 15; weighted share 0.9; global share 0.425 | 588/1116 | 52.69% | 1.137624 | 805/1512 | 53.24% | 1.090557 |
| Slope 0.085; half 15; weighted share 0.9; global share 0.5 | 590/1116 | 52.87% | 1.137249 | 804/1512 | 53.17% | 1.090616 |
| Slope 0.085; half 15; weighted share 0.9; global share 0.575 | 591/1116 | 52.96% | 1.136917 | 793/1512 | 52.45% | 1.090781 |
| Slope 0.085; half 15; weighted share 0.9; global share 0.65 | 596/1116 | 53.41% | 1.136701 | 793/1512 | 52.45% | 1.091048 |
| Slope 0.085; half 15; weighted share 1; global share 0.35 | 582/1116 | 52.15% | 1.138628 | 806/1512 | 53.31% | 1.090543 |
| Slope 0.085; half 15; weighted share 1; global share 0.425 | 586/1116 | 52.51% | 1.137947 | 805/1512 | 53.24% | 1.090480 |
| Slope 0.085; half 15; weighted share 1; global share 0.5 | 586/1116 | 52.51% | 1.137531 | 804/1512 | 53.17% | 1.090549 |
| Slope 0.085; half 15; weighted share 1; global share 0.575 | 592/1116 | 53.05% | 1.137145 | 794/1512 | 52.51% | 1.090725 |
| Slope 0.085; half 15; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136851 | 794/1512 | 52.51% | 1.090974 |
| Slope 0.085; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136519 | 803/1512 | 53.11% | 1.091231 |
| Slope 0.085; half 20; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136228 | 804/1512 | 53.17% | 1.091149 |
| Slope 0.085; half 20; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136069 | 798/1512 | 52.78% | 1.091131 |
| Slope 0.085; half 20; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.135998 | 782/1512 | 51.72% | 1.091204 |
| Slope 0.085; half 20; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136068 | 778/1512 | 51.46% | 1.091357 |
| Slope 0.085; half 20; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136604 | 806/1512 | 53.31% | 1.091006 |
| Slope 0.085; half 20; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136306 | 802/1512 | 53.04% | 1.090924 |
| Slope 0.085; half 20; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136121 | 801/1512 | 52.98% | 1.090928 |
| Slope 0.085; half 20; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.136016 | 781/1512 | 51.65% | 1.091049 |
| Slope 0.085; half 20; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136064 | 780/1512 | 51.59% | 1.091246 |
| Slope 0.085; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136654 | 805/1512 | 53.24% | 1.090901 |
| Slope 0.085; half 20; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136353 | 804/1512 | 53.17% | 1.090823 |
| Slope 0.085; half 20; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136160 | 803/1512 | 53.11% | 1.090835 |
| Slope 0.085; half 20; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136044 | 786/1512 | 51.98% | 1.090974 |
| Slope 0.085; half 20; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136063 | 783/1512 | 51.79% | 1.091193 |
| Slope 0.085; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136734 | 805/1512 | 53.24% | 1.090797 |
| Slope 0.085; half 20; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136399 | 805/1512 | 53.24% | 1.090730 |
| Slope 0.085; half 20; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136204 | 803/1512 | 53.11% | 1.090749 |
| Slope 0.085; half 20; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136080 | 790/1512 | 52.25% | 1.090904 |
| Slope 0.085; half 20; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136064 | 786/1512 | 51.98% | 1.091140 |
| Slope 0.085; half 20; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.136814 | 805/1512 | 53.24% | 1.090696 |
| Slope 0.085; half 20; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136445 | 805/1512 | 53.24% | 1.090642 |
| Slope 0.085; half 20; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136250 | 803/1512 | 53.11% | 1.090670 |
| Slope 0.085; half 20; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136122 | 791/1512 | 52.31% | 1.090835 |
| Slope 0.085; half 20; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136075 | 786/1512 | 51.98% | 1.091088 |
| Slope 0.085; half 20; weighted share 0.8; global share 0.35 | 590/1116 | 52.87% | 1.136894 | 806/1512 | 53.31% | 1.090604 |
| Slope 0.085; half 20; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136507 | 804/1512 | 53.17% | 1.090557 |
| Slope 0.085; half 20; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136298 | 804/1512 | 53.17% | 1.090597 |
| Slope 0.085; half 20; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136168 | 794/1512 | 52.51% | 1.090767 |
| Slope 0.085; half 20; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136093 | 784/1512 | 51.85% | 1.091040 |
| Slope 0.085; half 20; weighted share 0.85; global share 0.35 | 589/1116 | 52.78% | 1.136974 | 806/1512 | 53.31% | 1.090513 |
| Slope 0.085; half 20; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136580 | 804/1512 | 53.17% | 1.090478 |
| Slope 0.085; half 20; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136355 | 805/1512 | 53.24% | 1.090532 |
| Slope 0.085; half 20; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136216 | 792/1512 | 52.38% | 1.090707 |
| Slope 0.085; half 20; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136122 | 788/1512 | 52.12% | 1.090991 |
| Slope 0.085; half 20; weighted share 0.9; global share 0.35 | 590/1116 | 52.87% | 1.137063 | 806/1512 | 53.31% | 1.090425 |
| Slope 0.085; half 20; weighted share 0.9; global share 0.425 | 593/1116 | 53.14% | 1.136655 | 804/1512 | 53.17% | 1.090406 |
| Slope 0.085; half 20; weighted share 0.9; global share 0.5 | 593/1116 | 53.14% | 1.136413 | 805/1512 | 53.24% | 1.090475 |
| Slope 0.085; half 20; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136265 | 791/1512 | 52.31% | 1.090650 |
| Slope 0.085; half 20; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136160 | 793/1512 | 52.45% | 1.090943 |
| Slope 0.085; half 20; weighted share 1; global share 0.35 | 585/1116 | 52.42% | 1.137341 | 806/1512 | 53.31% | 1.090273 |
| Slope 0.085; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136817 | 805/1512 | 53.24% | 1.090278 |
| Slope 0.085; half 20; weighted share 1; global share 0.5 | 590/1116 | 52.87% | 1.136558 | 804/1512 | 53.17% | 1.090365 |
| Slope 0.085; half 20; weighted share 1; global share 0.575 | 595/1116 | 53.32% | 1.136362 | 793/1512 | 52.45% | 1.090555 |
| Slope 0.085; half 20; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136247 | 795/1512 | 52.58% | 1.090847 |
| Slope 0.085; half 25; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136668 | 804/1512 | 53.17% | 1.091440 |
| Slope 0.085; half 25; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136344 | 802/1512 | 53.04% | 1.091325 |
| Slope 0.085; half 25; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136202 | 793/1512 | 52.45% | 1.091274 |
| Slope 0.085; half 25; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136144 | 780/1512 | 51.59% | 1.091304 |
| Slope 0.085; half 25; weighted share 0.5; global share 0.65 | 608/1116 | 54.48% | 1.136185 | 778/1512 | 51.46% | 1.091414 |
| Slope 0.085; half 25; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136775 | 805/1512 | 53.24% | 1.091238 |
| Slope 0.085; half 25; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136440 | 803/1512 | 53.11% | 1.091123 |
| Slope 0.085; half 25; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136234 | 801/1512 | 52.98% | 1.091095 |
| Slope 0.085; half 25; weighted share 0.6; global share 0.575 | 615/1116 | 55.11% | 1.136164 | 783/1512 | 51.79% | 1.091160 |
| Slope 0.085; half 25; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136199 | 778/1512 | 51.46% | 1.091309 |
| Slope 0.085; half 25; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136837 | 806/1512 | 53.31% | 1.091149 |
| Slope 0.085; half 25; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136496 | 803/1512 | 53.11% | 1.091031 |
| Slope 0.085; half 25; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136280 | 804/1512 | 53.17% | 1.091007 |
| Slope 0.085; half 25; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136180 | 782/1512 | 51.72% | 1.091089 |
| Slope 0.085; half 25; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.136208 | 783/1512 | 51.79% | 1.091258 |
| Slope 0.085; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136905 | 805/1512 | 53.24% | 1.091059 |
| Slope 0.085; half 25; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136552 | 804/1512 | 53.17% | 1.090943 |
| Slope 0.085; half 25; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136329 | 803/1512 | 53.11% | 1.090927 |
| Slope 0.085; half 25; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136205 | 788/1512 | 52.12% | 1.091023 |
| Slope 0.085; half 25; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136221 | 784/1512 | 51.85% | 1.091207 |
| Slope 0.085; half 25; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.136973 | 805/1512 | 53.24% | 1.090969 |
| Slope 0.085; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136608 | 805/1512 | 53.24% | 1.090867 |
| Slope 0.085; half 25; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136382 | 802/1512 | 53.04% | 1.090849 |
| Slope 0.085; half 25; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136241 | 789/1512 | 52.18% | 1.090957 |
| Slope 0.085; half 25; weighted share 0.75; global share 0.65 | 606/1116 | 54.30% | 1.136237 | 790/1512 | 52.25% | 1.091157 |
| Slope 0.085; half 25; weighted share 0.8; global share 0.35 | 590/1116 | 52.87% | 1.137041 | 805/1512 | 53.24% | 1.090886 |
| Slope 0.085; half 25; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136669 | 805/1512 | 53.24% | 1.090794 |
| Slope 0.085; half 25; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136436 | 803/1512 | 53.11% | 1.090778 |
| Slope 0.085; half 25; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136287 | 790/1512 | 52.25% | 1.090891 |
| Slope 0.085; half 25; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136253 | 787/1512 | 52.05% | 1.091110 |
| Slope 0.085; half 25; weighted share 0.85; global share 0.35 | 589/1116 | 52.78% | 1.137123 | 806/1512 | 53.31% | 1.090807 |
| Slope 0.085; half 25; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136731 | 804/1512 | 53.17% | 1.090723 |
| Slope 0.085; half 25; weighted share 0.85; global share 0.5 | 597/1116 | 53.49% | 1.136492 | 804/1512 | 53.17% | 1.090710 |
| Slope 0.085; half 25; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136339 | 793/1512 | 52.45% | 1.090827 |
| Slope 0.085; half 25; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136270 | 784/1512 | 51.85% | 1.091065 |
| Slope 0.085; half 25; weighted share 0.9; global share 0.35 | 590/1116 | 52.87% | 1.137219 | 806/1512 | 53.31% | 1.090731 |
| Slope 0.085; half 25; weighted share 0.9; global share 0.425 | 592/1116 | 53.05% | 1.136793 | 804/1512 | 53.17% | 1.090652 |
| Slope 0.085; half 25; weighted share 0.9; global share 0.5 | 592/1116 | 53.05% | 1.136557 | 805/1512 | 53.24% | 1.090655 |
| Slope 0.085; half 25; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136391 | 792/1512 | 52.38% | 1.090770 |
| Slope 0.085; half 25; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136293 | 788/1512 | 52.12% | 1.091019 |
| Slope 0.085; half 25; weighted share 1; global share 0.35 | 584/1116 | 52.33% | 1.137469 | 806/1512 | 53.31% | 1.090587 |
| Slope 0.085; half 25; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136934 | 805/1512 | 53.24% | 1.090530 |
| Slope 0.085; half 25; weighted share 1; global share 0.5 | 589/1116 | 52.78% | 1.136697 | 804/1512 | 53.17% | 1.090545 |
| Slope 0.085; half 25; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136494 | 792/1512 | 52.38% | 1.090669 |
| Slope 0.085; half 25; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136364 | 792/1512 | 52.38% | 1.090927 |
| Slope 0.085; half 30; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136783 | 804/1512 | 53.17% | 1.091453 |
| Slope 0.085; half 30; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136468 | 802/1512 | 53.04% | 1.091336 |
| Slope 0.085; half 30; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136321 | 793/1512 | 52.45% | 1.091282 |
| Slope 0.085; half 30; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136239 | 780/1512 | 51.59% | 1.091311 |
| Slope 0.085; half 30; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136254 | 778/1512 | 51.46% | 1.091417 |
| Slope 0.085; half 30; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136876 | 805/1512 | 53.24% | 1.091254 |
| Slope 0.085; half 30; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136554 | 803/1512 | 53.11% | 1.091136 |
| Slope 0.085; half 30; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136367 | 801/1512 | 52.98% | 1.091105 |
| Slope 0.085; half 30; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136271 | 783/1512 | 51.79% | 1.091167 |
| Slope 0.085; half 30; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.136278 | 778/1512 | 51.46% | 1.091312 |
| Slope 0.085; half 30; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136925 | 806/1512 | 53.31% | 1.091166 |
| Slope 0.085; half 30; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136597 | 803/1512 | 53.11% | 1.091045 |
| Slope 0.085; half 30; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136404 | 804/1512 | 53.17% | 1.091018 |
| Slope 0.085; half 30; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136291 | 782/1512 | 51.72% | 1.091097 |
| Slope 0.085; half 30; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.136295 | 783/1512 | 51.79% | 1.091261 |
| Slope 0.085; half 30; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136980 | 805/1512 | 53.24% | 1.091078 |
| Slope 0.085; half 30; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136641 | 804/1512 | 53.17% | 1.090958 |
| Slope 0.085; half 30; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136442 | 803/1512 | 53.11% | 1.090939 |
| Slope 0.085; half 30; weighted share 0.7; global share 0.575 | 605/1116 | 54.21% | 1.136319 | 788/1512 | 52.12% | 1.091031 |
| Slope 0.085; half 30; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136313 | 784/1512 | 51.85% | 1.091211 |
| Slope 0.085; half 30; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137035 | 805/1512 | 53.24% | 1.090989 |
| Slope 0.085; half 30; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136684 | 805/1512 | 53.24% | 1.090883 |
| Slope 0.085; half 30; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136484 | 802/1512 | 53.04% | 1.090861 |
| Slope 0.085; half 30; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136352 | 789/1512 | 52.18% | 1.090965 |
| Slope 0.085; half 30; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.136332 | 790/1512 | 52.25% | 1.091160 |
| Slope 0.085; half 30; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137095 | 805/1512 | 53.24% | 1.090907 |
| Slope 0.085; half 30; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136734 | 805/1512 | 53.24% | 1.090810 |
| Slope 0.085; half 30; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136527 | 803/1512 | 53.11% | 1.090791 |
| Slope 0.085; half 30; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136391 | 790/1512 | 52.25% | 1.090899 |
| Slope 0.085; half 30; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136352 | 787/1512 | 52.05% | 1.091114 |
| Slope 0.085; half 30; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137172 | 806/1512 | 53.31% | 1.090829 |
| Slope 0.085; half 30; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136788 | 804/1512 | 53.17% | 1.090740 |
| Slope 0.085; half 30; weighted share 0.85; global share 0.5 | 597/1116 | 53.49% | 1.136574 | 804/1512 | 53.17% | 1.090723 |
| Slope 0.085; half 30; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136437 | 793/1512 | 52.45% | 1.090836 |
| Slope 0.085; half 30; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136371 | 784/1512 | 51.85% | 1.091068 |
| Slope 0.085; half 30; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137257 | 806/1512 | 53.31% | 1.090755 |
| Slope 0.085; half 30; weighted share 0.9; global share 0.425 | 595/1116 | 53.32% | 1.136842 | 804/1512 | 53.17% | 1.090670 |
| Slope 0.085; half 30; weighted share 0.9; global share 0.5 | 592/1116 | 53.05% | 1.136633 | 805/1512 | 53.24% | 1.090669 |
| Slope 0.085; half 30; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136485 | 792/1512 | 52.38% | 1.090779 |
| Slope 0.085; half 30; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136394 | 788/1512 | 52.12% | 1.091022 |
| Slope 0.085; half 30; weighted share 1; global share 0.35 | 594/1116 | 53.23% | 1.137429 | 806/1512 | 53.31% | 1.090612 |
| Slope 0.085; half 30; weighted share 1; global share 0.425 | 597/1116 | 53.49% | 1.136972 | 805/1512 | 53.24% | 1.090549 |
| Slope 0.085; half 30; weighted share 1; global share 0.5 | 596/1116 | 53.41% | 1.136758 | 804/1512 | 53.17% | 1.090561 |
| Slope 0.085; half 30; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136587 | 792/1512 | 52.38% | 1.090677 |
| Slope 0.085; half 30; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136460 | 792/1512 | 52.38% | 1.090931 |
| Slope 0.085; half 35; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136799 | 804/1512 | 53.17% | 1.091579 |
| Slope 0.085; half 35; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136482 | 800/1512 | 52.91% | 1.091454 |
| Slope 0.085; half 35; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136339 | 796/1512 | 52.65% | 1.091377 |
| Slope 0.085; half 35; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136248 | 778/1512 | 51.46% | 1.091388 |
| Slope 0.085; half 35; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136196 | 780/1512 | 51.59% | 1.091469 |
| Slope 0.085; half 35; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136883 | 805/1512 | 53.24% | 1.091395 |
| Slope 0.085; half 35; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136564 | 803/1512 | 53.11% | 1.091269 |
| Slope 0.085; half 35; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136381 | 803/1512 | 53.11% | 1.091218 |
| Slope 0.085; half 35; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136259 | 787/1512 | 52.05% | 1.091260 |
| Slope 0.085; half 35; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136208 | 776/1512 | 51.32% | 1.091374 |
| Slope 0.085; half 35; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136927 | 805/1512 | 53.24% | 1.091312 |
| Slope 0.085; half 35; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136605 | 802/1512 | 53.04% | 1.091183 |
| Slope 0.085; half 35; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136417 | 801/1512 | 52.98% | 1.091141 |
| Slope 0.085; half 35; weighted share 0.65; global share 0.575 | 608/1116 | 54.48% | 1.136264 | 787/1512 | 52.05% | 1.091197 |
| Slope 0.085; half 35; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136218 | 777/1512 | 51.39% | 1.091328 |
| Slope 0.085; half 35; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136973 | 806/1512 | 53.31% | 1.091235 |
| Slope 0.085; half 35; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136646 | 803/1512 | 53.11% | 1.091103 |
| Slope 0.085; half 35; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136452 | 804/1512 | 53.17% | 1.091065 |
| Slope 0.085; half 35; weighted share 0.7; global share 0.575 | 603/1116 | 54.03% | 1.136276 | 782/1512 | 51.72% | 1.091137 |
| Slope 0.085; half 35; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136229 | 783/1512 | 51.79% | 1.091282 |
| Slope 0.085; half 35; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137019 | 805/1512 | 53.24% | 1.091158 |
| Slope 0.085; half 35; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136687 | 804/1512 | 53.17% | 1.091028 |
| Slope 0.085; half 35; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136488 | 803/1512 | 53.11% | 1.090995 |
| Slope 0.085; half 35; weighted share 0.75; global share 0.575 | 599/1116 | 53.67% | 1.136294 | 788/1512 | 52.12% | 1.091078 |
| Slope 0.085; half 35; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.136239 | 786/1512 | 51.98% | 1.091237 |
| Slope 0.085; half 35; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137069 | 805/1512 | 53.24% | 1.091081 |
| Slope 0.085; half 35; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136730 | 805/1512 | 53.24% | 1.090963 |
| Slope 0.085; half 35; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136524 | 802/1512 | 53.04% | 1.090927 |
| Slope 0.085; half 35; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136319 | 789/1512 | 52.18% | 1.091019 |
| Slope 0.085; half 35; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136250 | 789/1512 | 52.18% | 1.091195 |
| Slope 0.085; half 35; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137134 | 805/1512 | 53.24% | 1.091009 |
| Slope 0.085; half 35; weighted share 0.85; global share 0.425 | 596/1116 | 53.41% | 1.136776 | 805/1512 | 53.24% | 1.090902 |
| Slope 0.085; half 35; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136562 | 803/1512 | 53.11% | 1.090866 |
| Slope 0.085; half 35; weighted share 0.85; global share 0.575 | 596/1116 | 53.41% | 1.136350 | 790/1512 | 52.25% | 1.090960 |
| Slope 0.085; half 35; weighted share 0.85; global share 0.65 | 603/1116 | 54.03% | 1.136260 | 785/1512 | 51.92% | 1.091153 |
| Slope 0.085; half 35; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137204 | 806/1512 | 53.31% | 1.090945 |
| Slope 0.085; half 35; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136821 | 804/1512 | 53.17% | 1.090840 |
| Slope 0.085; half 35; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136601 | 804/1512 | 53.17% | 1.090811 |
| Slope 0.085; half 35; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136383 | 794/1512 | 52.51% | 1.090903 |
| Slope 0.085; half 35; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136270 | 785/1512 | 51.92% | 1.091112 |
| Slope 0.085; half 35; weighted share 1; global share 0.35 | 594/1116 | 53.23% | 1.137345 | 806/1512 | 53.31% | 1.090823 |
| Slope 0.085; half 35; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136921 | 804/1512 | 53.17% | 1.090723 |
| Slope 0.085; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136681 | 805/1512 | 53.24% | 1.090715 |
| Slope 0.085; half 35; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136455 | 791/1512 | 52.31% | 1.090806 |
| Slope 0.085; half 35; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136312 | 794/1512 | 52.51% | 1.091029 |
| Slope 0.085; half 40; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136883 | 804/1512 | 53.17% | 1.091579 |
| Slope 0.085; half 40; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136531 | 800/1512 | 52.91% | 1.091454 |
| Slope 0.085; half 40; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136391 | 796/1512 | 52.65% | 1.091377 |
| Slope 0.085; half 40; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136278 | 778/1512 | 51.46% | 1.091388 |
| Slope 0.085; half 40; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136212 | 780/1512 | 51.59% | 1.091469 |
| Slope 0.085; half 40; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136913 | 805/1512 | 53.24% | 1.091395 |
| Slope 0.085; half 40; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136579 | 803/1512 | 53.11% | 1.091269 |
| Slope 0.085; half 40; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136393 | 803/1512 | 53.11% | 1.091218 |
| Slope 0.085; half 40; weighted share 0.6; global share 0.575 | 609/1116 | 54.57% | 1.136268 | 787/1512 | 52.05% | 1.091260 |
| Slope 0.085; half 40; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136211 | 776/1512 | 51.32% | 1.091374 |
| Slope 0.085; half 40; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136938 | 805/1512 | 53.24% | 1.091312 |
| Slope 0.085; half 40; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136603 | 802/1512 | 53.04% | 1.091183 |
| Slope 0.085; half 40; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136403 | 801/1512 | 52.98% | 1.091141 |
| Slope 0.085; half 40; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136268 | 787/1512 | 52.05% | 1.091197 |
| Slope 0.085; half 40; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136221 | 777/1512 | 51.39% | 1.091328 |
| Slope 0.085; half 40; weighted share 0.7; global share 0.35 | 608/1116 | 54.48% | 1.136964 | 806/1512 | 53.31% | 1.091235 |
| Slope 0.085; half 40; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136628 | 803/1512 | 53.11% | 1.091103 |
| Slope 0.085; half 40; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.136426 | 804/1512 | 53.17% | 1.091065 |
| Slope 0.085; half 40; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136274 | 782/1512 | 51.72% | 1.091137 |
| Slope 0.085; half 40; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136232 | 783/1512 | 51.79% | 1.091282 |
| Slope 0.085; half 40; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136991 | 805/1512 | 53.24% | 1.091158 |
| Slope 0.085; half 40; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136654 | 804/1512 | 53.17% | 1.091028 |
| Slope 0.085; half 40; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136459 | 803/1512 | 53.11% | 1.090995 |
| Slope 0.085; half 40; weighted share 0.75; global share 0.575 | 608/1116 | 54.48% | 1.136284 | 788/1512 | 52.12% | 1.091078 |
| Slope 0.085; half 40; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136243 | 786/1512 | 51.98% | 1.091237 |
| Slope 0.085; half 40; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.137030 | 805/1512 | 53.24% | 1.091081 |
| Slope 0.085; half 40; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.136695 | 805/1512 | 53.24% | 1.090963 |
| Slope 0.085; half 40; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136493 | 802/1512 | 53.04% | 1.090927 |
| Slope 0.085; half 40; weighted share 0.8; global share 0.575 | 608/1116 | 54.48% | 1.136302 | 789/1512 | 52.18% | 1.091019 |
| Slope 0.085; half 40; weighted share 0.8; global share 0.65 | 611/1116 | 54.75% | 1.136253 | 789/1512 | 52.18% | 1.091195 |
| Slope 0.085; half 40; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.137078 | 805/1512 | 53.24% | 1.091009 |
| Slope 0.085; half 40; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136738 | 805/1512 | 53.24% | 1.090902 |
| Slope 0.085; half 40; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136529 | 803/1512 | 53.11% | 1.090866 |
| Slope 0.085; half 40; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136322 | 790/1512 | 52.25% | 1.090960 |
| Slope 0.085; half 40; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136264 | 785/1512 | 51.92% | 1.091153 |
| Slope 0.085; half 40; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137133 | 806/1512 | 53.31% | 1.090945 |
| Slope 0.085; half 40; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136782 | 804/1512 | 53.17% | 1.090840 |
| Slope 0.085; half 40; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136567 | 804/1512 | 53.17% | 1.090811 |
| Slope 0.085; half 40; weighted share 0.9; global share 0.575 | 606/1116 | 54.30% | 1.136354 | 794/1512 | 52.51% | 1.090903 |
| Slope 0.085; half 40; weighted share 0.9; global share 0.65 | 611/1116 | 54.75% | 1.136275 | 785/1512 | 51.92% | 1.091112 |
| Slope 0.085; half 40; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.137266 | 806/1512 | 53.31% | 1.090823 |
| Slope 0.085; half 40; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136869 | 804/1512 | 53.17% | 1.090723 |
| Slope 0.085; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136642 | 805/1512 | 53.24% | 1.090715 |
| Slope 0.085; half 40; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136423 | 791/1512 | 52.31% | 1.090806 |
| Slope 0.085; half 40; weighted share 1; global share 0.65 | 608/1116 | 54.48% | 1.136301 | 794/1512 | 52.51% | 1.091029 |
| Slope 0.085; half 45; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136647 | 786/1512 | 51.98% | 1.092581 |
| Slope 0.085; half 45; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136394 | 785/1512 | 51.92% | 1.092336 |
| Slope 0.085; half 45; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136321 | 785/1512 | 51.92% | 1.092144 |
| Slope 0.085; half 45; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136248 | 774/1512 | 51.19% | 1.092030 |
| Slope 0.085; half 45; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136213 | 776/1512 | 51.32% | 1.092000 |
| Slope 0.085; half 45; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136581 | 786/1512 | 51.98% | 1.092562 |
| Slope 0.085; half 45; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136352 | 785/1512 | 51.92% | 1.092323 |
| Slope 0.085; half 45; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136281 | 785/1512 | 51.92% | 1.092134 |
| Slope 0.085; half 45; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136214 | 774/1512 | 51.19% | 1.092027 |
| Slope 0.085; half 45; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136200 | 776/1512 | 51.32% | 1.092005 |
| Slope 0.085; half 45; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136558 | 786/1512 | 51.98% | 1.092552 |
| Slope 0.085; half 45; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136334 | 785/1512 | 51.92% | 1.092317 |
| Slope 0.085; half 45; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136261 | 785/1512 | 51.92% | 1.092129 |
| Slope 0.085; half 45; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136202 | 774/1512 | 51.19% | 1.092026 |
| Slope 0.085; half 45; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136201 | 776/1512 | 51.32% | 1.092009 |
| Slope 0.085; half 45; weighted share 0.7; global share 0.35 | 608/1116 | 54.48% | 1.136536 | 786/1512 | 51.98% | 1.092542 |
| Slope 0.085; half 45; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136316 | 785/1512 | 51.92% | 1.092310 |
| Slope 0.085; half 45; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.136243 | 785/1512 | 51.92% | 1.092124 |
| Slope 0.085; half 45; weighted share 0.7; global share 0.575 | 608/1116 | 54.48% | 1.136196 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 45; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136201 | 776/1512 | 51.32% | 1.092012 |
| Slope 0.085; half 45; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136515 | 786/1512 | 51.98% | 1.092534 |
| Slope 0.085; half 45; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136300 | 785/1512 | 51.92% | 1.092304 |
| Slope 0.085; half 45; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136236 | 785/1512 | 51.92% | 1.092120 |
| Slope 0.085; half 45; weighted share 0.75; global share 0.575 | 609/1116 | 54.57% | 1.136190 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 45; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136202 | 776/1512 | 51.32% | 1.092016 |
| Slope 0.085; half 45; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136506 | 786/1512 | 51.98% | 1.092527 |
| Slope 0.085; half 45; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.136298 | 785/1512 | 51.92% | 1.092297 |
| Slope 0.085; half 45; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136229 | 785/1512 | 51.92% | 1.092116 |
| Slope 0.085; half 45; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136184 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 45; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136202 | 776/1512 | 51.32% | 1.092019 |
| Slope 0.085; half 45; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092519 |
| Slope 0.085; half 45; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136299 | 785/1512 | 51.92% | 1.092290 |
| Slope 0.085; half 45; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136224 | 785/1512 | 51.92% | 1.092113 |
| Slope 0.085; half 45; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136177 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 45; weighted share 0.85; global share 0.65 | 613/1116 | 54.93% | 1.136203 | 776/1512 | 51.32% | 1.092023 |
| Slope 0.085; half 45; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092512 |
| Slope 0.085; half 45; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136300 | 785/1512 | 51.92% | 1.092284 |
| Slope 0.085; half 45; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136222 | 785/1512 | 51.92% | 1.092110 |
| Slope 0.085; half 45; weighted share 0.9; global share 0.575 | 606/1116 | 54.30% | 1.136174 | 774/1512 | 51.19% | 1.092023 |
| Slope 0.085; half 45; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136203 | 776/1512 | 51.32% | 1.092026 |
| Slope 0.085; half 45; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.136506 | 786/1512 | 51.98% | 1.092497 |
| Slope 0.085; half 45; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136301 | 785/1512 | 51.92% | 1.092271 |
| Slope 0.085; half 45; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136224 | 785/1512 | 51.92% | 1.092106 |
| Slope 0.085; half 45; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136172 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 45; weighted share 1; global share 0.65 | 609/1116 | 54.57% | 1.136206 | 776/1512 | 51.32% | 1.092035 |
| Slope 0.085; half 50; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136647 | 786/1512 | 51.98% | 1.092581 |
| Slope 0.085; half 50; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136394 | 785/1512 | 51.92% | 1.092336 |
| Slope 0.085; half 50; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136321 | 785/1512 | 51.92% | 1.092144 |
| Slope 0.085; half 50; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136248 | 774/1512 | 51.19% | 1.092030 |
| Slope 0.085; half 50; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136213 | 776/1512 | 51.32% | 1.092000 |
| Slope 0.085; half 50; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136581 | 786/1512 | 51.98% | 1.092562 |
| Slope 0.085; half 50; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136352 | 785/1512 | 51.92% | 1.092323 |
| Slope 0.085; half 50; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136281 | 785/1512 | 51.92% | 1.092134 |
| Slope 0.085; half 50; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136214 | 774/1512 | 51.19% | 1.092027 |
| Slope 0.085; half 50; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136200 | 776/1512 | 51.32% | 1.092005 |
| Slope 0.085; half 50; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136558 | 786/1512 | 51.98% | 1.092552 |
| Slope 0.085; half 50; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136334 | 785/1512 | 51.92% | 1.092317 |
| Slope 0.085; half 50; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136261 | 785/1512 | 51.92% | 1.092129 |
| Slope 0.085; half 50; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136202 | 774/1512 | 51.19% | 1.092026 |
| Slope 0.085; half 50; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136201 | 776/1512 | 51.32% | 1.092009 |
| Slope 0.085; half 50; weighted share 0.7; global share 0.35 | 608/1116 | 54.48% | 1.136536 | 786/1512 | 51.98% | 1.092542 |
| Slope 0.085; half 50; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136316 | 785/1512 | 51.92% | 1.092310 |
| Slope 0.085; half 50; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.136243 | 785/1512 | 51.92% | 1.092124 |
| Slope 0.085; half 50; weighted share 0.7; global share 0.575 | 608/1116 | 54.48% | 1.136196 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 50; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136201 | 776/1512 | 51.32% | 1.092012 |
| Slope 0.085; half 50; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136515 | 786/1512 | 51.98% | 1.092534 |
| Slope 0.085; half 50; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136300 | 785/1512 | 51.92% | 1.092304 |
| Slope 0.085; half 50; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136236 | 785/1512 | 51.92% | 1.092120 |
| Slope 0.085; half 50; weighted share 0.75; global share 0.575 | 609/1116 | 54.57% | 1.136190 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 50; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136202 | 776/1512 | 51.32% | 1.092016 |
| Slope 0.085; half 50; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136506 | 786/1512 | 51.98% | 1.092527 |
| Slope 0.085; half 50; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.136298 | 785/1512 | 51.92% | 1.092297 |
| Slope 0.085; half 50; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136229 | 785/1512 | 51.92% | 1.092116 |
| Slope 0.085; half 50; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136184 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 50; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136202 | 776/1512 | 51.32% | 1.092019 |
| Slope 0.085; half 50; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092519 |
| Slope 0.085; half 50; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136299 | 785/1512 | 51.92% | 1.092290 |
| Slope 0.085; half 50; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136224 | 785/1512 | 51.92% | 1.092113 |
| Slope 0.085; half 50; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136177 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 50; weighted share 0.85; global share 0.65 | 613/1116 | 54.93% | 1.136203 | 776/1512 | 51.32% | 1.092023 |
| Slope 0.085; half 50; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092512 |
| Slope 0.085; half 50; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136300 | 785/1512 | 51.92% | 1.092284 |
| Slope 0.085; half 50; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136222 | 785/1512 | 51.92% | 1.092110 |
| Slope 0.085; half 50; weighted share 0.9; global share 0.575 | 606/1116 | 54.30% | 1.136174 | 774/1512 | 51.19% | 1.092023 |
| Slope 0.085; half 50; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136203 | 776/1512 | 51.32% | 1.092026 |
| Slope 0.085; half 50; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.136506 | 786/1512 | 51.98% | 1.092497 |
| Slope 0.085; half 50; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136301 | 785/1512 | 51.92% | 1.092271 |
| Slope 0.085; half 50; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136224 | 785/1512 | 51.92% | 1.092106 |
| Slope 0.085; half 50; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136172 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 50; weighted share 1; global share 0.65 | 609/1116 | 54.57% | 1.136206 | 776/1512 | 51.32% | 1.092035 |
| Slope 0.085; half 60; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136597 | 786/1512 | 51.98% | 1.092581 |
| Slope 0.085; half 60; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136342 | 785/1512 | 51.92% | 1.092336 |
| Slope 0.085; half 60; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136266 | 785/1512 | 51.92% | 1.092144 |
| Slope 0.085; half 60; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136201 | 774/1512 | 51.19% | 1.092030 |
| Slope 0.085; half 60; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136172 | 776/1512 | 51.32% | 1.092000 |
| Slope 0.085; half 60; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136521 | 786/1512 | 51.98% | 1.092562 |
| Slope 0.085; half 60; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136288 | 785/1512 | 51.92% | 1.092323 |
| Slope 0.085; half 60; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136215 | 785/1512 | 51.92% | 1.092134 |
| Slope 0.085; half 60; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136158 | 774/1512 | 51.19% | 1.092027 |
| Slope 0.085; half 60; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136150 | 776/1512 | 51.32% | 1.092005 |
| Slope 0.085; half 60; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136493 | 786/1512 | 51.98% | 1.092552 |
| Slope 0.085; half 60; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136263 | 785/1512 | 51.92% | 1.092317 |
| Slope 0.085; half 60; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136189 | 785/1512 | 51.92% | 1.092129 |
| Slope 0.085; half 60; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136141 | 774/1512 | 51.19% | 1.092026 |
| Slope 0.085; half 60; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136145 | 776/1512 | 51.32% | 1.092009 |
| Slope 0.085; half 60; weighted share 0.7; global share 0.35 | 608/1116 | 54.48% | 1.136466 | 786/1512 | 51.98% | 1.092542 |
| Slope 0.085; half 60; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136238 | 785/1512 | 51.92% | 1.092310 |
| Slope 0.085; half 60; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.136166 | 785/1512 | 51.92% | 1.092124 |
| Slope 0.085; half 60; weighted share 0.7; global share 0.575 | 608/1116 | 54.48% | 1.136130 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 60; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136139 | 776/1512 | 51.32% | 1.092012 |
| Slope 0.085; half 60; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136440 | 786/1512 | 51.98% | 1.092534 |
| Slope 0.085; half 60; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136216 | 785/1512 | 51.92% | 1.092304 |
| Slope 0.085; half 60; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136153 | 785/1512 | 51.92% | 1.092120 |
| Slope 0.085; half 60; weighted share 0.75; global share 0.575 | 609/1116 | 54.57% | 1.136120 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 60; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136134 | 776/1512 | 51.32% | 1.092016 |
| Slope 0.085; half 60; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136425 | 786/1512 | 51.98% | 1.092527 |
| Slope 0.085; half 60; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.136208 | 785/1512 | 51.92% | 1.092297 |
| Slope 0.085; half 60; weighted share 0.8; global share 0.5 | 611/1116 | 54.75% | 1.136140 | 785/1512 | 51.92% | 1.092116 |
| Slope 0.085; half 60; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136109 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 60; weighted share 0.8; global share 0.65 | 611/1116 | 54.75% | 1.136129 | 776/1512 | 51.32% | 1.092019 |
| Slope 0.085; half 60; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.136420 | 786/1512 | 51.98% | 1.092519 |
| Slope 0.085; half 60; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136202 | 785/1512 | 51.92% | 1.092290 |
| Slope 0.085; half 60; weighted share 0.85; global share 0.5 | 609/1116 | 54.57% | 1.136130 | 785/1512 | 51.92% | 1.092113 |
| Slope 0.085; half 60; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136098 | 774/1512 | 51.19% | 1.092024 |
| Slope 0.085; half 60; weighted share 0.85; global share 0.65 | 611/1116 | 54.75% | 1.136124 | 776/1512 | 51.32% | 1.092023 |
| Slope 0.085; half 60; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136415 | 786/1512 | 51.98% | 1.092512 |
| Slope 0.085; half 60; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136197 | 785/1512 | 51.92% | 1.092284 |
| Slope 0.085; half 60; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136123 | 785/1512 | 51.92% | 1.092110 |
| Slope 0.085; half 60; weighted share 0.9; global share 0.575 | 606/1116 | 54.30% | 1.136088 | 774/1512 | 51.19% | 1.092023 |
| Slope 0.085; half 60; weighted share 0.9; global share 0.65 | 610/1116 | 54.66% | 1.136118 | 776/1512 | 51.32% | 1.092026 |
| Slope 0.085; half 60; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.136406 | 786/1512 | 51.98% | 1.092497 |
| Slope 0.085; half 60; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136186 | 785/1512 | 51.92% | 1.092271 |
| Slope 0.085; half 60; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136114 | 785/1512 | 51.92% | 1.092106 |
| Slope 0.085; half 60; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136074 | 774/1512 | 51.19% | 1.092025 |
| Slope 0.085; half 60; weighted share 1; global share 0.65 | 606/1116 | 54.30% | 1.136110 | 776/1512 | 51.32% | 1.092035 |
| Slope 0.085; half 80; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136241 | 786/1512 | 51.98% | 1.092654 |
| Slope 0.085; half 80; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136040 | 785/1512 | 51.92% | 1.092399 |
| Slope 0.085; half 80; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136000 | 785/1512 | 51.92% | 1.092192 |
| Slope 0.085; half 80; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.135976 | 774/1512 | 51.19% | 1.092067 |
| Slope 0.085; half 80; weighted share 0.5; global share 0.65 | 608/1116 | 54.48% | 1.136003 | 776/1512 | 51.32% | 1.092022 |
| Slope 0.085; half 80; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136078 | 786/1512 | 51.98% | 1.092649 |
| Slope 0.085; half 80; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.135917 | 785/1512 | 51.92% | 1.092399 |
| Slope 0.085; half 80; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.135895 | 785/1512 | 51.92% | 1.092192 |
| Slope 0.085; half 80; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.135886 | 774/1512 | 51.19% | 1.092070 |
| Slope 0.085; half 80; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.135947 | 776/1512 | 51.32% | 1.092030 |
| Slope 0.085; half 80; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136008 | 786/1512 | 51.98% | 1.092646 |
| Slope 0.085; half 80; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.135856 | 785/1512 | 51.92% | 1.092398 |
| Slope 0.085; half 80; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.135843 | 785/1512 | 51.92% | 1.092192 |
| Slope 0.085; half 80; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.135847 | 774/1512 | 51.19% | 1.092073 |
| Slope 0.085; half 80; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.135922 | 776/1512 | 51.32% | 1.092035 |
| Slope 0.085; half 80; weighted share 0.7; global share 0.35 | 608/1116 | 54.48% | 1.135939 | 786/1512 | 51.98% | 1.092643 |
| Slope 0.085; half 80; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.135796 | 785/1512 | 51.92% | 1.092398 |
| Slope 0.085; half 80; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.135793 | 785/1512 | 51.92% | 1.092191 |
| Slope 0.085; half 80; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.135813 | 774/1512 | 51.19% | 1.092076 |
| Slope 0.085; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135897 | 776/1512 | 51.32% | 1.092040 |
| Slope 0.085; half 80; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.135870 | 786/1512 | 51.98% | 1.092642 |
| Slope 0.085; half 80; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.135739 | 785/1512 | 51.92% | 1.092398 |
| Slope 0.085; half 80; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.135754 | 785/1512 | 51.92% | 1.092191 |
| Slope 0.085; half 80; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.135780 | 774/1512 | 51.19% | 1.092079 |
| Slope 0.085; half 80; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.135872 | 776/1512 | 51.32% | 1.092045 |
| Slope 0.085; half 80; weighted share 0.8; global share 0.35 | 608/1116 | 54.48% | 1.135814 | 786/1512 | 51.98% | 1.092642 |
| Slope 0.085; half 80; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.135695 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.085; half 80; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.135714 | 785/1512 | 51.92% | 1.092192 |
| Slope 0.085; half 80; weighted share 0.8; global share 0.575 | 610/1116 | 54.66% | 1.135747 | 774/1512 | 51.19% | 1.092082 |
| Slope 0.085; half 80; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.135847 | 776/1512 | 51.32% | 1.092050 |
| Slope 0.085; half 80; weighted share 0.85; global share 0.35 | 608/1116 | 54.48% | 1.135768 | 786/1512 | 51.98% | 1.092642 |
| Slope 0.085; half 80; weighted share 0.85; global share 0.425 | 610/1116 | 54.66% | 1.135655 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.085; half 80; weighted share 0.85; global share 0.5 | 612/1116 | 54.84% | 1.135677 | 785/1512 | 51.92% | 1.092193 |
| Slope 0.085; half 80; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.135713 | 774/1512 | 51.19% | 1.092085 |
| Slope 0.085; half 80; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.135822 | 776/1512 | 51.32% | 1.092055 |
| Slope 0.085; half 80; weighted share 0.9; global share 0.35 | 608/1116 | 54.48% | 1.135723 | 786/1512 | 51.98% | 1.092642 |
| Slope 0.085; half 80; weighted share 0.9; global share 0.425 | 610/1116 | 54.66% | 1.135614 | 785/1512 | 51.92% | 1.092397 |
| Slope 0.085; half 80; weighted share 0.9; global share 0.5 | 612/1116 | 54.84% | 1.135642 | 785/1512 | 51.92% | 1.092195 |
| Slope 0.085; half 80; weighted share 0.9; global share 0.575 | 612/1116 | 54.84% | 1.135681 | 774/1512 | 51.19% | 1.092088 |
| Slope 0.085; half 80; weighted share 0.9; global share 0.65 | 608/1116 | 54.48% | 1.135797 | 776/1512 | 51.32% | 1.092060 |
| Slope 0.085; half 80; weighted share 1; global share 0.35 | 608/1116 | 54.48% | 1.135632 | 786/1512 | 51.98% | 1.092641 |
| Slope 0.085; half 80; weighted share 1; global share 0.425 | 610/1116 | 54.66% | 1.135533 | 785/1512 | 51.92% | 1.092396 |
| Slope 0.085; half 80; weighted share 1; global share 0.5 | 612/1116 | 54.84% | 1.135571 | 785/1512 | 51.92% | 1.092200 |
| Slope 0.085; half 80; weighted share 1; global share 0.575 | 614/1116 | 55.02% | 1.135621 | 774/1512 | 51.19% | 1.092096 |
| Slope 0.085; half 80; weighted share 1; global share 0.65 | 608/1116 | 54.48% | 1.135749 | 776/1512 | 51.32% | 1.092072 |
| Slope 0.09; half 15; weighted share 0.5; global share 0.35 | 597/1116 | 53.49% | 1.136934 | 804/1512 | 53.17% | 1.091297 |
| Slope 0.09; half 15; weighted share 0.5; global share 0.425 | 596/1116 | 53.41% | 1.136628 | 805/1512 | 53.24% | 1.091191 |
| Slope 0.09; half 15; weighted share 0.5; global share 0.5 | 598/1116 | 53.58% | 1.136420 | 804/1512 | 53.17% | 1.091175 |
| Slope 0.09; half 15; weighted share 0.5; global share 0.575 | 597/1116 | 53.49% | 1.136253 | 787/1512 | 52.05% | 1.091256 |
| Slope 0.09; half 15; weighted share 0.5; global share 0.65 | 604/1116 | 54.12% | 1.136250 | 775/1512 | 51.26% | 1.091418 |
| Slope 0.09; half 15; weighted share 0.6; global share 0.35 | 593/1116 | 53.14% | 1.137206 | 806/1512 | 53.31% | 1.091089 |
| Slope 0.09; half 15; weighted share 0.6; global share 0.425 | 596/1116 | 53.41% | 1.136817 | 804/1512 | 53.17% | 1.090988 |
| Slope 0.09; half 15; weighted share 0.6; global share 0.5 | 595/1116 | 53.32% | 1.136575 | 805/1512 | 53.24% | 1.090988 |
| Slope 0.09; half 15; weighted share 0.6; global share 0.575 | 597/1116 | 53.49% | 1.136388 | 784/1512 | 51.85% | 1.091120 |
| Slope 0.09; half 15; weighted share 0.6; global share 0.65 | 595/1116 | 53.32% | 1.136300 | 780/1512 | 51.59% | 1.091325 |
| Slope 0.09; half 15; weighted share 0.65; global share 0.35 | 596/1116 | 53.41% | 1.137351 | 805/1512 | 53.24% | 1.090991 |
| Slope 0.09; half 15; weighted share 0.65; global share 0.425 | 596/1116 | 53.41% | 1.136942 | 805/1512 | 53.24% | 1.090904 |
| Slope 0.09; half 15; weighted share 0.65; global share 0.5 | 593/1116 | 53.14% | 1.136658 | 804/1512 | 53.17% | 1.090909 |
| Slope 0.09; half 15; weighted share 0.65; global share 0.575 | 597/1116 | 53.49% | 1.136461 | 790/1512 | 52.25% | 1.091054 |
| Slope 0.09; half 15; weighted share 0.65; global share 0.65 | 595/1116 | 53.32% | 1.136347 | 788/1512 | 52.12% | 1.091282 |
| Slope 0.09; half 15; weighted share 0.7; global share 0.35 | 593/1116 | 53.14% | 1.137498 | 805/1512 | 53.24% | 1.090902 |
| Slope 0.09; half 15; weighted share 0.7; global share 0.425 | 592/1116 | 53.05% | 1.137072 | 806/1512 | 53.31% | 1.090828 |
| Slope 0.09; half 15; weighted share 0.7; global share 0.5 | 595/1116 | 53.32% | 1.136746 | 803/1512 | 53.11% | 1.090840 |
| Slope 0.09; half 15; weighted share 0.7; global share 0.575 | 594/1116 | 53.23% | 1.136544 | 789/1512 | 52.18% | 1.090992 |
| Slope 0.09; half 15; weighted share 0.7; global share 0.65 | 596/1116 | 53.41% | 1.136409 | 786/1512 | 51.98% | 1.091240 |
| Slope 0.09; half 15; weighted share 0.75; global share 0.35 | 586/1116 | 52.51% | 1.137646 | 805/1512 | 53.24% | 1.090826 |
| Slope 0.09; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.137202 | 805/1512 | 53.24% | 1.090754 |
| Slope 0.09; half 15; weighted share 0.75; global share 0.5 | 595/1116 | 53.32% | 1.136845 | 805/1512 | 53.24% | 1.090777 |
| Slope 0.09; half 15; weighted share 0.75; global share 0.575 | 593/1116 | 53.14% | 1.136629 | 792/1512 | 52.38% | 1.090934 |
| Slope 0.09; half 15; weighted share 0.75; global share 0.65 | 593/1116 | 53.14% | 1.136473 | 784/1512 | 51.85% | 1.091197 |
| Slope 0.09; half 15; weighted share 0.8; global share 0.35 | 586/1116 | 52.51% | 1.137800 | 806/1512 | 53.31% | 1.090751 |
| Slope 0.09; half 15; weighted share 0.8; global share 0.425 | 589/1116 | 52.78% | 1.137333 | 805/1512 | 53.24% | 1.090688 |
| Slope 0.09; half 15; weighted share 0.8; global share 0.5 | 591/1116 | 52.96% | 1.136963 | 805/1512 | 53.24% | 1.090724 |
| Slope 0.09; half 15; weighted share 0.8; global share 0.575 | 595/1116 | 53.32% | 1.136715 | 791/1512 | 52.31% | 1.090889 |
| Slope 0.09; half 15; weighted share 0.8; global share 0.65 | 592/1116 | 53.05% | 1.136538 | 789/1512 | 52.18% | 1.091157 |
| Slope 0.09; half 15; weighted share 0.85; global share 0.35 | 585/1116 | 52.42% | 1.137975 | 806/1512 | 53.31% | 1.090683 |
| Slope 0.09; half 15; weighted share 0.85; global share 0.425 | 586/1116 | 52.51% | 1.137465 | 805/1512 | 53.24% | 1.090635 |
| Slope 0.09; half 15; weighted share 0.85; global share 0.5 | 586/1116 | 52.51% | 1.137093 | 806/1512 | 53.31% | 1.090678 |
| Slope 0.09; half 15; weighted share 0.85; global share 0.575 | 596/1116 | 53.41% | 1.136806 | 790/1512 | 52.25% | 1.090844 |
| Slope 0.09; half 15; weighted share 0.85; global share 0.65 | 593/1116 | 53.14% | 1.136611 | 792/1512 | 52.38% | 1.091117 |
| Slope 0.09; half 15; weighted share 0.9; global share 0.35 | 582/1116 | 52.15% | 1.138170 | 806/1512 | 53.31% | 1.090620 |
| Slope 0.09; half 15; weighted share 0.9; global share 0.425 | 586/1116 | 52.51% | 1.137604 | 806/1512 | 53.31% | 1.090587 |
| Slope 0.09; half 15; weighted share 0.9; global share 0.5 | 591/1116 | 52.96% | 1.137226 | 805/1512 | 53.24% | 1.090640 |
| Slope 0.09; half 15; weighted share 0.9; global share 0.575 | 592/1116 | 53.05% | 1.136896 | 791/1512 | 52.31% | 1.090809 |
| Slope 0.09; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136684 | 791/1512 | 52.31% | 1.091077 |
| Slope 0.09; half 15; weighted share 1; global share 0.35 | 582/1116 | 52.15% | 1.138616 | 806/1512 | 53.31% | 1.090570 |
| Slope 0.09; half 15; weighted share 1; global share 0.425 | 586/1116 | 52.51% | 1.137930 | 806/1512 | 53.31% | 1.090512 |
| Slope 0.09; half 15; weighted share 1; global share 0.5 | 586/1116 | 52.51% | 1.137508 | 805/1512 | 53.24% | 1.090576 |
| Slope 0.09; half 15; weighted share 1; global share 0.575 | 591/1116 | 52.96% | 1.137123 | 792/1512 | 52.38% | 1.090752 |
| Slope 0.09; half 15; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136837 | 793/1512 | 52.45% | 1.091005 |
| Slope 0.09; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136508 | 803/1512 | 53.11% | 1.091252 |
| Slope 0.09; half 20; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136212 | 805/1512 | 53.24% | 1.091172 |
| Slope 0.09; half 20; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.136052 | 797/1512 | 52.71% | 1.091151 |
| Slope 0.09; half 20; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.135983 | 781/1512 | 51.65% | 1.091225 |
| Slope 0.09; half 20; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136052 | 776/1512 | 51.32% | 1.091381 |
| Slope 0.09; half 20; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136593 | 805/1512 | 53.24% | 1.091025 |
| Slope 0.09; half 20; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136293 | 803/1512 | 53.11% | 1.090946 |
| Slope 0.09; half 20; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136106 | 803/1512 | 53.11% | 1.090949 |
| Slope 0.09; half 20; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.135997 | 783/1512 | 51.79% | 1.091070 |
| Slope 0.09; half 20; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136048 | 782/1512 | 51.72% | 1.091270 |
| Slope 0.09; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136646 | 806/1512 | 53.31% | 1.090921 |
| Slope 0.09; half 20; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136339 | 804/1512 | 53.17% | 1.090846 |
| Slope 0.09; half 20; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136146 | 806/1512 | 53.31% | 1.090855 |
| Slope 0.09; half 20; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136026 | 788/1512 | 52.12% | 1.090996 |
| Slope 0.09; half 20; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136047 | 782/1512 | 51.72% | 1.091217 |
| Slope 0.09; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136725 | 805/1512 | 53.24% | 1.090816 |
| Slope 0.09; half 20; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136386 | 805/1512 | 53.24% | 1.090750 |
| Slope 0.09; half 20; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136191 | 804/1512 | 53.17% | 1.090770 |
| Slope 0.09; half 20; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136063 | 790/1512 | 52.25% | 1.090927 |
| Slope 0.09; half 20; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136049 | 787/1512 | 52.05% | 1.091165 |
| Slope 0.09; half 20; weighted share 0.75; global share 0.35 | 591/1116 | 52.96% | 1.136805 | 805/1512 | 53.24% | 1.090716 |
| Slope 0.09; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136434 | 806/1512 | 53.31% | 1.090662 |
| Slope 0.09; half 20; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136237 | 803/1512 | 53.11% | 1.090690 |
| Slope 0.09; half 20; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136107 | 789/1512 | 52.18% | 1.090858 |
| Slope 0.09; half 20; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136058 | 786/1512 | 51.98% | 1.091113 |
| Slope 0.09; half 20; weighted share 0.8; global share 0.35 | 589/1116 | 52.78% | 1.136884 | 805/1512 | 53.24% | 1.090624 |
| Slope 0.09; half 20; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136494 | 805/1512 | 53.24% | 1.090578 |
| Slope 0.09; half 20; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136283 | 805/1512 | 53.24% | 1.090617 |
| Slope 0.09; half 20; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136153 | 792/1512 | 52.38% | 1.090791 |
| Slope 0.09; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136078 | 783/1512 | 51.79% | 1.091065 |
| Slope 0.09; half 20; weighted share 0.85; global share 0.35 | 589/1116 | 52.78% | 1.136964 | 806/1512 | 53.31% | 1.090534 |
| Slope 0.09; half 20; weighted share 0.85; global share 0.425 | 590/1116 | 52.87% | 1.136568 | 805/1512 | 53.24% | 1.090499 |
| Slope 0.09; half 20; weighted share 0.85; global share 0.5 | 597/1116 | 53.49% | 1.136339 | 805/1512 | 53.24% | 1.090550 |
| Slope 0.09; half 20; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136201 | 791/1512 | 52.31% | 1.090730 |
| Slope 0.09; half 20; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136108 | 790/1512 | 52.25% | 1.091017 |
| Slope 0.09; half 20; weighted share 0.9; global share 0.35 | 591/1116 | 52.96% | 1.137054 | 806/1512 | 53.31% | 1.090445 |
| Slope 0.09; half 20; weighted share 0.9; global share 0.425 | 591/1116 | 52.96% | 1.136643 | 805/1512 | 53.24% | 1.090428 |
| Slope 0.09; half 20; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136399 | 806/1512 | 53.31% | 1.090494 |
| Slope 0.09; half 20; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136250 | 791/1512 | 52.31% | 1.090673 |
| Slope 0.09; half 20; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136148 | 793/1512 | 52.45% | 1.090969 |
| Slope 0.09; half 20; weighted share 1; global share 0.35 | 586/1116 | 52.51% | 1.137331 | 806/1512 | 53.31% | 1.090293 |
| Slope 0.09; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136805 | 806/1512 | 53.31% | 1.090300 |
| Slope 0.09; half 20; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136542 | 805/1512 | 53.24% | 1.090385 |
| Slope 0.09; half 20; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136347 | 792/1512 | 52.38% | 1.090579 |
| Slope 0.09; half 20; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136238 | 791/1512 | 52.31% | 1.090873 |
| Slope 0.09; half 25; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136666 | 804/1512 | 53.17% | 1.091460 |
| Slope 0.09; half 25; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136334 | 802/1512 | 53.04% | 1.091347 |
| Slope 0.09; half 25; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.136191 | 795/1512 | 52.58% | 1.091292 |
| Slope 0.09; half 25; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136134 | 778/1512 | 51.46% | 1.091324 |
| Slope 0.09; half 25; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136173 | 777/1512 | 51.39% | 1.091435 |
| Slope 0.09; half 25; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136771 | 805/1512 | 53.24% | 1.091258 |
| Slope 0.09; half 25; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136434 | 804/1512 | 53.17% | 1.091144 |
| Slope 0.09; half 25; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136224 | 801/1512 | 52.98% | 1.091113 |
| Slope 0.09; half 25; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136152 | 782/1512 | 51.72% | 1.091179 |
| Slope 0.09; half 25; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136183 | 777/1512 | 51.39% | 1.091329 |
| Slope 0.09; half 25; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136836 | 806/1512 | 53.31% | 1.091168 |
| Slope 0.09; half 25; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136489 | 803/1512 | 53.11% | 1.091052 |
| Slope 0.09; half 25; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136272 | 805/1512 | 53.24% | 1.091025 |
| Slope 0.09; half 25; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136167 | 781/1512 | 51.65% | 1.091109 |
| Slope 0.09; half 25; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136193 | 781/1512 | 51.65% | 1.091277 |
| Slope 0.09; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136903 | 806/1512 | 53.31% | 1.091078 |
| Slope 0.09; half 25; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136545 | 805/1512 | 53.24% | 1.090964 |
| Slope 0.09; half 25; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136320 | 804/1512 | 53.17% | 1.090944 |
| Slope 0.09; half 25; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136191 | 786/1512 | 51.98% | 1.091043 |
| Slope 0.09; half 25; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136206 | 782/1512 | 51.72% | 1.091227 |
| Slope 0.09; half 25; weighted share 0.75; global share 0.35 | 591/1116 | 52.96% | 1.136971 | 805/1512 | 53.24% | 1.090989 |
| Slope 0.09; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136603 | 805/1512 | 53.24% | 1.090886 |
| Slope 0.09; half 25; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136374 | 804/1512 | 53.17% | 1.090866 |
| Slope 0.09; half 25; weighted share 0.75; global share 0.575 | 603/1116 | 54.03% | 1.136229 | 788/1512 | 52.12% | 1.090977 |
| Slope 0.09; half 25; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136222 | 790/1512 | 52.25% | 1.091178 |
| Slope 0.09; half 25; weighted share 0.8; global share 0.35 | 589/1116 | 52.78% | 1.137038 | 805/1512 | 53.24% | 1.090906 |
| Slope 0.09; half 25; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136664 | 806/1512 | 53.31% | 1.090812 |
| Slope 0.09; half 25; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136428 | 803/1512 | 53.11% | 1.090795 |
| Slope 0.09; half 25; weighted share 0.8; global share 0.575 | 601/1116 | 53.85% | 1.136276 | 790/1512 | 52.25% | 1.090911 |
| Slope 0.09; half 25; weighted share 0.8; global share 0.65 | 599/1116 | 53.67% | 1.136238 | 786/1512 | 51.98% | 1.091132 |
| Slope 0.09; half 25; weighted share 0.85; global share 0.35 | 589/1116 | 52.78% | 1.137120 | 806/1512 | 53.31% | 1.090827 |
| Slope 0.09; half 25; weighted share 0.85; global share 0.425 | 589/1116 | 52.78% | 1.136726 | 805/1512 | 53.24% | 1.090742 |
| Slope 0.09; half 25; weighted share 0.85; global share 0.5 | 596/1116 | 53.41% | 1.136482 | 805/1512 | 53.24% | 1.090728 |
| Slope 0.09; half 25; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136327 | 792/1512 | 52.38% | 1.090846 |
| Slope 0.09; half 25; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136257 | 783/1512 | 51.79% | 1.091086 |
| Slope 0.09; half 25; weighted share 0.9; global share 0.35 | 590/1116 | 52.87% | 1.137217 | 806/1512 | 53.31% | 1.090751 |
| Slope 0.09; half 25; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.136788 | 805/1512 | 53.24% | 1.090671 |
| Slope 0.09; half 25; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136548 | 805/1512 | 53.24% | 1.090671 |
| Slope 0.09; half 25; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136379 | 791/1512 | 52.31% | 1.090789 |
| Slope 0.09; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136282 | 789/1512 | 52.18% | 1.091040 |
| Slope 0.09; half 25; weighted share 1; global share 0.35 | 586/1116 | 52.51% | 1.137469 | 806/1512 | 53.31% | 1.090606 |
| Slope 0.09; half 25; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136928 | 806/1512 | 53.31% | 1.090549 |
| Slope 0.09; half 25; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136687 | 806/1512 | 53.31% | 1.090562 |
| Slope 0.09; half 25; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136481 | 790/1512 | 52.25% | 1.090688 |
| Slope 0.09; half 25; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136352 | 791/1512 | 52.31% | 1.090949 |
| Slope 0.09; half 30; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136782 | 804/1512 | 53.17% | 1.091473 |
| Slope 0.09; half 30; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136462 | 802/1512 | 53.04% | 1.091358 |
| Slope 0.09; half 30; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136313 | 795/1512 | 52.58% | 1.091300 |
| Slope 0.09; half 30; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136231 | 778/1512 | 51.46% | 1.091330 |
| Slope 0.09; half 30; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136244 | 777/1512 | 51.39% | 1.091438 |
| Slope 0.09; half 30; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136875 | 805/1512 | 53.24% | 1.091273 |
| Slope 0.09; half 30; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136548 | 804/1512 | 53.17% | 1.091156 |
| Slope 0.09; half 30; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136359 | 801/1512 | 52.98% | 1.091122 |
| Slope 0.09; half 30; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136261 | 782/1512 | 51.72% | 1.091186 |
| Slope 0.09; half 30; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136265 | 777/1512 | 51.39% | 1.091332 |
| Slope 0.09; half 30; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136926 | 806/1512 | 53.31% | 1.091185 |
| Slope 0.09; half 30; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136592 | 803/1512 | 53.11% | 1.091065 |
| Slope 0.09; half 30; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136396 | 805/1512 | 53.24% | 1.091036 |
| Slope 0.09; half 30; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136282 | 781/1512 | 51.65% | 1.091117 |
| Slope 0.09; half 30; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136281 | 781/1512 | 51.65% | 1.091281 |
| Slope 0.09; half 30; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136981 | 806/1512 | 53.31% | 1.091096 |
| Slope 0.09; half 30; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136635 | 805/1512 | 53.24% | 1.090978 |
| Slope 0.09; half 30; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136434 | 804/1512 | 53.17% | 1.090955 |
| Slope 0.09; half 30; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136307 | 786/1512 | 51.98% | 1.091050 |
| Slope 0.09; half 30; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136301 | 782/1512 | 51.72% | 1.091230 |
| Slope 0.09; half 30; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137036 | 805/1512 | 53.24% | 1.091008 |
| Slope 0.09; half 30; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136680 | 805/1512 | 53.24% | 1.090901 |
| Slope 0.09; half 30; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136477 | 804/1512 | 53.17% | 1.090878 |
| Slope 0.09; half 30; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136340 | 788/1512 | 52.12% | 1.090985 |
| Slope 0.09; half 30; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136320 | 790/1512 | 52.25% | 1.091180 |
| Slope 0.09; half 30; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137096 | 805/1512 | 53.24% | 1.090926 |
| Slope 0.09; half 30; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136732 | 806/1512 | 53.31% | 1.090827 |
| Slope 0.09; half 30; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136520 | 803/1512 | 53.11% | 1.090807 |
| Slope 0.09; half 30; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136381 | 790/1512 | 52.25% | 1.090919 |
| Slope 0.09; half 30; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136339 | 786/1512 | 51.98% | 1.091134 |
| Slope 0.09; half 30; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137177 | 806/1512 | 53.31% | 1.090849 |
| Slope 0.09; half 30; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136786 | 805/1512 | 53.24% | 1.090758 |
| Slope 0.09; half 30; weighted share 0.85; global share 0.5 | 596/1116 | 53.41% | 1.136566 | 805/1512 | 53.24% | 1.090741 |
| Slope 0.09; half 30; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136427 | 792/1512 | 52.38% | 1.090854 |
| Slope 0.09; half 30; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136361 | 783/1512 | 51.79% | 1.091089 |
| Slope 0.09; half 30; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137262 | 806/1512 | 53.31% | 1.090774 |
| Slope 0.09; half 30; weighted share 0.9; global share 0.425 | 594/1116 | 53.23% | 1.136840 | 805/1512 | 53.24% | 1.090688 |
| Slope 0.09; half 30; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136625 | 805/1512 | 53.24% | 1.090685 |
| Slope 0.09; half 30; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136475 | 791/1512 | 52.31% | 1.090798 |
| Slope 0.09; half 30; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136384 | 789/1512 | 52.18% | 1.091043 |
| Slope 0.09; half 30; weighted share 1; global share 0.35 | 596/1116 | 53.41% | 1.137434 | 806/1512 | 53.31% | 1.090630 |
| Slope 0.09; half 30; weighted share 1; global share 0.425 | 597/1116 | 53.49% | 1.136973 | 806/1512 | 53.31% | 1.090568 |
| Slope 0.09; half 30; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136751 | 806/1512 | 53.31% | 1.090576 |
| Slope 0.09; half 30; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136576 | 790/1512 | 52.25% | 1.090696 |
| Slope 0.09; half 30; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136450 | 791/1512 | 52.31% | 1.090952 |
| Slope 0.09; half 35; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136791 | 804/1512 | 53.17% | 1.091600 |
| Slope 0.09; half 35; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136474 | 803/1512 | 53.11% | 1.091476 |
| Slope 0.09; half 35; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.136329 | 796/1512 | 52.65% | 1.091395 |
| Slope 0.09; half 35; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136238 | 780/1512 | 51.59% | 1.091407 |
| Slope 0.09; half 35; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136185 | 778/1512 | 51.46% | 1.091491 |
| Slope 0.09; half 35; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136878 | 804/1512 | 53.17% | 1.091416 |
| Slope 0.09; half 35; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136557 | 805/1512 | 53.24% | 1.091290 |
| Slope 0.09; half 35; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136371 | 804/1512 | 53.17% | 1.091236 |
| Slope 0.09; half 35; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.136249 | 787/1512 | 52.05% | 1.091279 |
| Slope 0.09; half 35; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136194 | 775/1512 | 51.26% | 1.091395 |
| Slope 0.09; half 35; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136924 | 805/1512 | 53.24% | 1.091332 |
| Slope 0.09; half 35; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136598 | 804/1512 | 53.17% | 1.091204 |
| Slope 0.09; half 35; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136407 | 802/1512 | 53.04% | 1.091159 |
| Slope 0.09; half 35; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136255 | 786/1512 | 51.98% | 1.091216 |
| Slope 0.09; half 35; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136205 | 776/1512 | 51.32% | 1.091348 |
| Slope 0.09; half 35; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136970 | 806/1512 | 53.31% | 1.091255 |
| Slope 0.09; half 35; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136639 | 803/1512 | 53.11% | 1.091124 |
| Slope 0.09; half 35; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136443 | 805/1512 | 53.24% | 1.091083 |
| Slope 0.09; half 35; weighted share 0.7; global share 0.575 | 605/1116 | 54.21% | 1.136265 | 780/1512 | 51.59% | 1.091157 |
| Slope 0.09; half 35; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136215 | 781/1512 | 51.65% | 1.091302 |
| Slope 0.09; half 35; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137016 | 805/1512 | 53.24% | 1.091178 |
| Slope 0.09; half 35; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136680 | 805/1512 | 53.24% | 1.091049 |
| Slope 0.09; half 35; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136479 | 804/1512 | 53.17% | 1.091012 |
| Slope 0.09; half 35; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136283 | 786/1512 | 51.98% | 1.091097 |
| Slope 0.09; half 35; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136226 | 783/1512 | 51.79% | 1.091257 |
| Slope 0.09; half 35; weighted share 0.8; global share 0.35 | 595/1116 | 53.32% | 1.137067 | 805/1512 | 53.24% | 1.091100 |
| Slope 0.09; half 35; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136723 | 805/1512 | 53.24% | 1.090982 |
| Slope 0.09; half 35; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136515 | 804/1512 | 53.17% | 1.090944 |
| Slope 0.09; half 35; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136310 | 788/1512 | 52.12% | 1.091038 |
| Slope 0.09; half 35; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136237 | 789/1512 | 52.18% | 1.091215 |
| Slope 0.09; half 35; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137131 | 805/1512 | 53.24% | 1.091029 |
| Slope 0.09; half 35; weighted share 0.85; global share 0.425 | 596/1116 | 53.41% | 1.136769 | 806/1512 | 53.31% | 1.090921 |
| Slope 0.09; half 35; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136553 | 803/1512 | 53.11% | 1.090883 |
| Slope 0.09; half 35; weighted share 0.85; global share 0.575 | 601/1116 | 53.85% | 1.136340 | 790/1512 | 52.25% | 1.090979 |
| Slope 0.09; half 35; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136247 | 784/1512 | 51.85% | 1.091173 |
| Slope 0.09; half 35; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.137201 | 805/1512 | 53.24% | 1.090965 |
| Slope 0.09; half 35; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136815 | 805/1512 | 53.24% | 1.090859 |
| Slope 0.09; half 35; weighted share 0.9; global share 0.5 | 597/1116 | 53.49% | 1.136593 | 805/1512 | 53.24% | 1.090828 |
| Slope 0.09; half 35; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136373 | 792/1512 | 52.38% | 1.090921 |
| Slope 0.09; half 35; weighted share 0.9; global share 0.65 | 601/1116 | 53.85% | 1.136258 | 783/1512 | 51.79% | 1.091132 |
| Slope 0.09; half 35; weighted share 1; global share 0.35 | 596/1116 | 53.41% | 1.137341 | 806/1512 | 53.31% | 1.090843 |
| Slope 0.09; half 35; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136914 | 805/1512 | 53.24% | 1.090743 |
| Slope 0.09; half 35; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136672 | 806/1512 | 53.31% | 1.090731 |
| Slope 0.09; half 35; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136445 | 791/1512 | 52.31% | 1.090823 |
| Slope 0.09; half 35; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136298 | 794/1512 | 52.51% | 1.091048 |
| Slope 0.09; half 40; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136873 | 804/1512 | 53.17% | 1.091600 |
| Slope 0.09; half 40; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136523 | 803/1512 | 53.11% | 1.091476 |
| Slope 0.09; half 40; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.136382 | 796/1512 | 52.65% | 1.091395 |
| Slope 0.09; half 40; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136269 | 780/1512 | 51.59% | 1.091407 |
| Slope 0.09; half 40; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136202 | 778/1512 | 51.46% | 1.091491 |
| Slope 0.09; half 40; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136906 | 804/1512 | 53.17% | 1.091416 |
| Slope 0.09; half 40; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136571 | 805/1512 | 53.24% | 1.091290 |
| Slope 0.09; half 40; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136381 | 804/1512 | 53.17% | 1.091236 |
| Slope 0.09; half 40; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136259 | 787/1512 | 52.05% | 1.091279 |
| Slope 0.09; half 40; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136196 | 775/1512 | 51.26% | 1.091395 |
| Slope 0.09; half 40; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136933 | 805/1512 | 53.24% | 1.091332 |
| Slope 0.09; half 40; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136595 | 804/1512 | 53.17% | 1.091204 |
| Slope 0.09; half 40; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136392 | 802/1512 | 53.04% | 1.091159 |
| Slope 0.09; half 40; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136257 | 786/1512 | 51.98% | 1.091216 |
| Slope 0.09; half 40; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136206 | 776/1512 | 51.32% | 1.091348 |
| Slope 0.09; half 40; weighted share 0.7; global share 0.35 | 610/1116 | 54.66% | 1.136959 | 806/1512 | 53.31% | 1.091255 |
| Slope 0.09; half 40; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136619 | 803/1512 | 53.11% | 1.091124 |
| Slope 0.09; half 40; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136413 | 805/1512 | 53.24% | 1.091083 |
| Slope 0.09; half 40; weighted share 0.7; global share 0.575 | 609/1116 | 54.57% | 1.136262 | 780/1512 | 51.59% | 1.091157 |
| Slope 0.09; half 40; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136217 | 781/1512 | 51.65% | 1.091302 |
| Slope 0.09; half 40; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136986 | 805/1512 | 53.24% | 1.091178 |
| Slope 0.09; half 40; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136644 | 805/1512 | 53.24% | 1.091049 |
| Slope 0.09; half 40; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136447 | 804/1512 | 53.17% | 1.091012 |
| Slope 0.09; half 40; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136271 | 786/1512 | 51.98% | 1.091097 |
| Slope 0.09; half 40; weighted share 0.75; global share 0.65 | 610/1116 | 54.66% | 1.136228 | 783/1512 | 51.79% | 1.091257 |
| Slope 0.09; half 40; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.137023 | 805/1512 | 53.24% | 1.091100 |
| Slope 0.09; half 40; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136684 | 805/1512 | 53.24% | 1.090982 |
| Slope 0.09; half 40; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136481 | 804/1512 | 53.17% | 1.090944 |
| Slope 0.09; half 40; weighted share 0.8; global share 0.575 | 611/1116 | 54.75% | 1.136288 | 788/1512 | 52.12% | 1.091038 |
| Slope 0.09; half 40; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.136239 | 789/1512 | 52.18% | 1.091215 |
| Slope 0.09; half 40; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.137071 | 805/1512 | 53.24% | 1.091029 |
| Slope 0.09; half 40; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136728 | 806/1512 | 53.31% | 1.090921 |
| Slope 0.09; half 40; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136517 | 803/1512 | 53.11% | 1.090883 |
| Slope 0.09; half 40; weighted share 0.85; global share 0.575 | 613/1116 | 54.93% | 1.136309 | 790/1512 | 52.25% | 1.090979 |
| Slope 0.09; half 40; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136249 | 784/1512 | 51.85% | 1.091173 |
| Slope 0.09; half 40; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.137125 | 805/1512 | 53.24% | 1.090965 |
| Slope 0.09; half 40; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136771 | 805/1512 | 53.24% | 1.090859 |
| Slope 0.09; half 40; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136554 | 805/1512 | 53.24% | 1.090828 |
| Slope 0.09; half 40; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136341 | 792/1512 | 52.38% | 1.090921 |
| Slope 0.09; half 40; weighted share 0.9; global share 0.65 | 613/1116 | 54.93% | 1.136260 | 783/1512 | 51.79% | 1.091132 |
| Slope 0.09; half 40; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.137256 | 806/1512 | 53.31% | 1.090843 |
| Slope 0.09; half 40; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136858 | 805/1512 | 53.24% | 1.090743 |
| Slope 0.09; half 40; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136630 | 806/1512 | 53.31% | 1.090731 |
| Slope 0.09; half 40; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136409 | 791/1512 | 52.31% | 1.090823 |
| Slope 0.09; half 40; weighted share 1; global share 0.65 | 609/1116 | 54.57% | 1.136284 | 794/1512 | 52.51% | 1.091048 |
| Slope 0.09; half 45; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136641 | 786/1512 | 51.98% | 1.092606 |
| Slope 0.09; half 45; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136391 | 786/1512 | 51.98% | 1.092361 |
| Slope 0.09; half 45; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136317 | 786/1512 | 51.98% | 1.092164 |
| Slope 0.09; half 45; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136244 | 773/1512 | 51.12% | 1.092051 |
| Slope 0.09; half 45; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136207 | 775/1512 | 51.26% | 1.092023 |
| Slope 0.09; half 45; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136579 | 786/1512 | 51.98% | 1.092587 |
| Slope 0.09; half 45; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136347 | 786/1512 | 51.98% | 1.092348 |
| Slope 0.09; half 45; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136277 | 786/1512 | 51.98% | 1.092155 |
| Slope 0.09; half 45; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136210 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 45; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136194 | 775/1512 | 51.26% | 1.092029 |
| Slope 0.09; half 45; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136557 | 786/1512 | 51.98% | 1.092577 |
| Slope 0.09; half 45; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136329 | 786/1512 | 51.98% | 1.092342 |
| Slope 0.09; half 45; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136257 | 786/1512 | 51.98% | 1.092151 |
| Slope 0.09; half 45; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136196 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 45; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136195 | 775/1512 | 51.26% | 1.092032 |
| Slope 0.09; half 45; weighted share 0.7; global share 0.35 | 610/1116 | 54.66% | 1.136536 | 786/1512 | 51.98% | 1.092568 |
| Slope 0.09; half 45; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136311 | 786/1512 | 51.98% | 1.092336 |
| Slope 0.09; half 45; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136237 | 786/1512 | 51.98% | 1.092146 |
| Slope 0.09; half 45; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136190 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 45; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136195 | 775/1512 | 51.26% | 1.092036 |
| Slope 0.09; half 45; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136515 | 786/1512 | 51.98% | 1.092560 |
| Slope 0.09; half 45; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136294 | 786/1512 | 51.98% | 1.092329 |
| Slope 0.09; half 45; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136230 | 786/1512 | 51.98% | 1.092141 |
| Slope 0.09; half 45; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136184 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 45; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136196 | 775/1512 | 51.26% | 1.092039 |
| Slope 0.09; half 45; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136504 | 786/1512 | 51.98% | 1.092553 |
| Slope 0.09; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136292 | 786/1512 | 51.98% | 1.092323 |
| Slope 0.09; half 45; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136223 | 786/1512 | 51.98% | 1.092137 |
| Slope 0.09; half 45; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136178 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 45; weighted share 0.8; global share 0.65 | 615/1116 | 55.11% | 1.136196 | 775/1512 | 51.26% | 1.092043 |
| Slope 0.09; half 45; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136505 | 786/1512 | 51.98% | 1.092546 |
| Slope 0.09; half 45; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136293 | 786/1512 | 51.98% | 1.092317 |
| Slope 0.09; half 45; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136219 | 786/1512 | 51.98% | 1.092135 |
| Slope 0.09; half 45; weighted share 0.85; global share 0.575 | 614/1116 | 55.02% | 1.136172 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 45; weighted share 0.85; global share 0.65 | 613/1116 | 54.93% | 1.136197 | 775/1512 | 51.26% | 1.092047 |
| Slope 0.09; half 45; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 786/1512 | 51.98% | 1.092539 |
| Slope 0.09; half 45; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136294 | 786/1512 | 51.98% | 1.092310 |
| Slope 0.09; half 45; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136215 | 786/1512 | 51.98% | 1.092132 |
| Slope 0.09; half 45; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136169 | 773/1512 | 51.12% | 1.092046 |
| Slope 0.09; half 45; weighted share 0.9; global share 0.65 | 614/1116 | 55.02% | 1.136198 | 775/1512 | 51.26% | 1.092050 |
| Slope 0.09; half 45; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092525 |
| Slope 0.09; half 45; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136297 | 786/1512 | 51.98% | 1.092298 |
| Slope 0.09; half 45; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136217 | 786/1512 | 51.98% | 1.092129 |
| Slope 0.09; half 45; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136168 | 773/1512 | 51.12% | 1.092049 |
| Slope 0.09; half 45; weighted share 1; global share 0.65 | 610/1116 | 54.66% | 1.136201 | 775/1512 | 51.26% | 1.092059 |
| Slope 0.09; half 50; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136641 | 786/1512 | 51.98% | 1.092606 |
| Slope 0.09; half 50; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136391 | 786/1512 | 51.98% | 1.092361 |
| Slope 0.09; half 50; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136317 | 786/1512 | 51.98% | 1.092164 |
| Slope 0.09; half 50; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136244 | 773/1512 | 51.12% | 1.092051 |
| Slope 0.09; half 50; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136207 | 775/1512 | 51.26% | 1.092023 |
| Slope 0.09; half 50; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136579 | 786/1512 | 51.98% | 1.092587 |
| Slope 0.09; half 50; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136347 | 786/1512 | 51.98% | 1.092348 |
| Slope 0.09; half 50; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136277 | 786/1512 | 51.98% | 1.092155 |
| Slope 0.09; half 50; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136210 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 50; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136194 | 775/1512 | 51.26% | 1.092029 |
| Slope 0.09; half 50; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136557 | 786/1512 | 51.98% | 1.092577 |
| Slope 0.09; half 50; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136329 | 786/1512 | 51.98% | 1.092342 |
| Slope 0.09; half 50; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136257 | 786/1512 | 51.98% | 1.092151 |
| Slope 0.09; half 50; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136196 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 50; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136195 | 775/1512 | 51.26% | 1.092032 |
| Slope 0.09; half 50; weighted share 0.7; global share 0.35 | 610/1116 | 54.66% | 1.136536 | 786/1512 | 51.98% | 1.092568 |
| Slope 0.09; half 50; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136311 | 786/1512 | 51.98% | 1.092336 |
| Slope 0.09; half 50; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136237 | 786/1512 | 51.98% | 1.092146 |
| Slope 0.09; half 50; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136190 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 50; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136195 | 775/1512 | 51.26% | 1.092036 |
| Slope 0.09; half 50; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136515 | 786/1512 | 51.98% | 1.092560 |
| Slope 0.09; half 50; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136294 | 786/1512 | 51.98% | 1.092329 |
| Slope 0.09; half 50; weighted share 0.75; global share 0.5 | 610/1116 | 54.66% | 1.136230 | 786/1512 | 51.98% | 1.092141 |
| Slope 0.09; half 50; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136184 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 50; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136196 | 775/1512 | 51.26% | 1.092039 |
| Slope 0.09; half 50; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136504 | 786/1512 | 51.98% | 1.092553 |
| Slope 0.09; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136292 | 786/1512 | 51.98% | 1.092323 |
| Slope 0.09; half 50; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136223 | 786/1512 | 51.98% | 1.092137 |
| Slope 0.09; half 50; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136178 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 50; weighted share 0.8; global share 0.65 | 615/1116 | 55.11% | 1.136196 | 775/1512 | 51.26% | 1.092043 |
| Slope 0.09; half 50; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136505 | 786/1512 | 51.98% | 1.092546 |
| Slope 0.09; half 50; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136293 | 786/1512 | 51.98% | 1.092317 |
| Slope 0.09; half 50; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136219 | 786/1512 | 51.98% | 1.092135 |
| Slope 0.09; half 50; weighted share 0.85; global share 0.575 | 614/1116 | 55.02% | 1.136172 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 50; weighted share 0.85; global share 0.65 | 613/1116 | 54.93% | 1.136197 | 775/1512 | 51.26% | 1.092047 |
| Slope 0.09; half 50; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 786/1512 | 51.98% | 1.092539 |
| Slope 0.09; half 50; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136294 | 786/1512 | 51.98% | 1.092310 |
| Slope 0.09; half 50; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136215 | 786/1512 | 51.98% | 1.092132 |
| Slope 0.09; half 50; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136169 | 773/1512 | 51.12% | 1.092046 |
| Slope 0.09; half 50; weighted share 0.9; global share 0.65 | 614/1116 | 55.02% | 1.136198 | 775/1512 | 51.26% | 1.092050 |
| Slope 0.09; half 50; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136506 | 786/1512 | 51.98% | 1.092525 |
| Slope 0.09; half 50; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136297 | 786/1512 | 51.98% | 1.092298 |
| Slope 0.09; half 50; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136217 | 786/1512 | 51.98% | 1.092129 |
| Slope 0.09; half 50; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136168 | 773/1512 | 51.12% | 1.092049 |
| Slope 0.09; half 50; weighted share 1; global share 0.65 | 610/1116 | 54.66% | 1.136201 | 775/1512 | 51.26% | 1.092059 |
| Slope 0.09; half 60; weighted share 0.5; global share 0.35 | 604/1116 | 54.12% | 1.136588 | 786/1512 | 51.98% | 1.092606 |
| Slope 0.09; half 60; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136337 | 786/1512 | 51.98% | 1.092361 |
| Slope 0.09; half 60; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136260 | 786/1512 | 51.98% | 1.092164 |
| Slope 0.09; half 60; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136196 | 773/1512 | 51.12% | 1.092051 |
| Slope 0.09; half 60; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136164 | 775/1512 | 51.26% | 1.092023 |
| Slope 0.09; half 60; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136516 | 786/1512 | 51.98% | 1.092587 |
| Slope 0.09; half 60; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136280 | 786/1512 | 51.98% | 1.092348 |
| Slope 0.09; half 60; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136209 | 786/1512 | 51.98% | 1.092155 |
| Slope 0.09; half 60; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136153 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 60; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136142 | 775/1512 | 51.26% | 1.092029 |
| Slope 0.09; half 60; weighted share 0.65; global share 0.35 | 608/1116 | 54.48% | 1.136489 | 786/1512 | 51.98% | 1.092577 |
| Slope 0.09; half 60; weighted share 0.65; global share 0.425 | 610/1116 | 54.66% | 1.136255 | 786/1512 | 51.98% | 1.092342 |
| Slope 0.09; half 60; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136184 | 786/1512 | 51.98% | 1.092151 |
| Slope 0.09; half 60; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136134 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 60; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136137 | 775/1512 | 51.26% | 1.092032 |
| Slope 0.09; half 60; weighted share 0.7; global share 0.35 | 610/1116 | 54.66% | 1.136463 | 786/1512 | 51.98% | 1.092568 |
| Slope 0.09; half 60; weighted share 0.7; global share 0.425 | 610/1116 | 54.66% | 1.136231 | 786/1512 | 51.98% | 1.092336 |
| Slope 0.09; half 60; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136159 | 786/1512 | 51.98% | 1.092146 |
| Slope 0.09; half 60; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136123 | 773/1512 | 51.12% | 1.092048 |
| Slope 0.09; half 60; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136132 | 775/1512 | 51.26% | 1.092036 |
| Slope 0.09; half 60; weighted share 0.75; global share 0.35 | 608/1116 | 54.48% | 1.136437 | 786/1512 | 51.98% | 1.092560 |
| Slope 0.09; half 60; weighted share 0.75; global share 0.425 | 609/1116 | 54.57% | 1.136207 | 786/1512 | 51.98% | 1.092329 |
| Slope 0.09; half 60; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136146 | 786/1512 | 51.98% | 1.092141 |
| Slope 0.09; half 60; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136113 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 60; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136126 | 775/1512 | 51.26% | 1.092039 |
| Slope 0.09; half 60; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136421 | 786/1512 | 51.98% | 1.092553 |
| Slope 0.09; half 60; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136199 | 786/1512 | 51.98% | 1.092323 |
| Slope 0.09; half 60; weighted share 0.8; global share 0.5 | 611/1116 | 54.75% | 1.136133 | 786/1512 | 51.98% | 1.092137 |
| Slope 0.09; half 60; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136102 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 60; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.136121 | 775/1512 | 51.26% | 1.092043 |
| Slope 0.09; half 60; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136416 | 786/1512 | 51.98% | 1.092546 |
| Slope 0.09; half 60; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136194 | 786/1512 | 51.98% | 1.092317 |
| Slope 0.09; half 60; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136123 | 786/1512 | 51.98% | 1.092135 |
| Slope 0.09; half 60; weighted share 0.85; global share 0.575 | 614/1116 | 55.02% | 1.136091 | 773/1512 | 51.12% | 1.092047 |
| Slope 0.09; half 60; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136116 | 775/1512 | 51.26% | 1.092047 |
| Slope 0.09; half 60; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136411 | 786/1512 | 51.98% | 1.092539 |
| Slope 0.09; half 60; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136188 | 786/1512 | 51.98% | 1.092310 |
| Slope 0.09; half 60; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136114 | 786/1512 | 51.98% | 1.092132 |
| Slope 0.09; half 60; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136082 | 773/1512 | 51.12% | 1.092046 |
| Slope 0.09; half 60; weighted share 0.9; global share 0.65 | 613/1116 | 54.93% | 1.136111 | 775/1512 | 51.26% | 1.092050 |
| Slope 0.09; half 60; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136401 | 786/1512 | 51.98% | 1.092525 |
| Slope 0.09; half 60; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136177 | 786/1512 | 51.98% | 1.092298 |
| Slope 0.09; half 60; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136105 | 786/1512 | 51.98% | 1.092129 |
| Slope 0.09; half 60; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136067 | 773/1512 | 51.12% | 1.092049 |
| Slope 0.09; half 60; weighted share 1; global share 0.65 | 608/1116 | 54.48% | 1.136103 | 775/1512 | 51.26% | 1.092059 |
| Slope 0.09; half 80; weighted share 0.5; global share 0.35 | 603/1116 | 54.03% | 1.136238 | 786/1512 | 51.98% | 1.092679 |
| Slope 0.09; half 80; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136036 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.135998 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.09; half 80; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.135973 | 773/1512 | 51.12% | 1.092087 |
| Slope 0.09; half 80; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.135998 | 775/1512 | 51.26% | 1.092043 |
| Slope 0.09; half 80; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136079 | 786/1512 | 51.98% | 1.092674 |
| Slope 0.09; half 80; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.135916 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.135894 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.09; half 80; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.135885 | 773/1512 | 51.12% | 1.092091 |
| Slope 0.09; half 80; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.135941 | 775/1512 | 51.26% | 1.092053 |
| Slope 0.09; half 80; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136010 | 786/1512 | 51.98% | 1.092671 |
| Slope 0.09; half 80; weighted share 0.65; global share 0.425 | 612/1116 | 54.84% | 1.135856 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.135843 | 786/1512 | 51.98% | 1.092212 |
| Slope 0.09; half 80; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.135844 | 773/1512 | 51.12% | 1.092094 |
| Slope 0.09; half 80; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.135916 | 775/1512 | 51.26% | 1.092058 |
| Slope 0.09; half 80; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.135942 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.135797 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.135791 | 786/1512 | 51.98% | 1.092212 |
| Slope 0.09; half 80; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.135811 | 773/1512 | 51.12% | 1.092097 |
| Slope 0.09; half 80; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.135892 | 775/1512 | 51.26% | 1.092063 |
| Slope 0.09; half 80; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.135874 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 0.75; global share 0.425 | 612/1116 | 54.84% | 1.135738 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.135752 | 786/1512 | 51.98% | 1.092212 |
| Slope 0.09; half 80; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.135778 | 773/1512 | 51.12% | 1.092100 |
| Slope 0.09; half 80; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.135867 | 775/1512 | 51.26% | 1.092069 |
| Slope 0.09; half 80; weighted share 0.8; global share 0.35 | 609/1116 | 54.57% | 1.135816 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 0.8; global share 0.425 | 612/1116 | 54.84% | 1.135695 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.135713 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.09; half 80; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.135745 | 773/1512 | 51.12% | 1.092103 |
| Slope 0.09; half 80; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.135842 | 775/1512 | 51.26% | 1.092074 |
| Slope 0.09; half 80; weighted share 0.85; global share 0.35 | 609/1116 | 54.57% | 1.135769 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 0.85; global share 0.425 | 612/1116 | 54.84% | 1.135655 | 786/1512 | 51.98% | 1.092423 |
| Slope 0.09; half 80; weighted share 0.85; global share 0.5 | 613/1116 | 54.93% | 1.135677 | 786/1512 | 51.98% | 1.092214 |
| Slope 0.09; half 80; weighted share 0.85; global share 0.575 | 615/1116 | 55.11% | 1.135712 | 773/1512 | 51.12% | 1.092107 |
| Slope 0.09; half 80; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.135818 | 775/1512 | 51.26% | 1.092079 |
| Slope 0.09; half 80; weighted share 0.9; global share 0.35 | 609/1116 | 54.57% | 1.135723 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 0.9; global share 0.425 | 612/1116 | 54.84% | 1.135615 | 786/1512 | 51.98% | 1.092422 |
| Slope 0.09; half 80; weighted share 0.9; global share 0.5 | 613/1116 | 54.93% | 1.135642 | 786/1512 | 51.98% | 1.092216 |
| Slope 0.09; half 80; weighted share 0.9; global share 0.575 | 615/1116 | 55.11% | 1.135680 | 773/1512 | 51.12% | 1.092110 |
| Slope 0.09; half 80; weighted share 0.9; global share 0.65 | 608/1116 | 54.48% | 1.135793 | 775/1512 | 51.26% | 1.092084 |
| Slope 0.09; half 80; weighted share 1; global share 0.35 | 609/1116 | 54.57% | 1.135635 | 786/1512 | 51.98% | 1.092668 |
| Slope 0.09; half 80; weighted share 1; global share 0.425 | 611/1116 | 54.75% | 1.135534 | 786/1512 | 51.98% | 1.092422 |
| Slope 0.09; half 80; weighted share 1; global share 0.5 | 613/1116 | 54.93% | 1.135572 | 786/1512 | 51.98% | 1.092223 |
| Slope 0.09; half 80; weighted share 1; global share 0.575 | 614/1116 | 55.02% | 1.135621 | 773/1512 | 51.12% | 1.092120 |
| Slope 0.09; half 80; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.135746 | 775/1512 | 51.26% | 1.092097 |
| Slope 0.095; half 15; weighted share 0.5; global share 0.35 | 597/1116 | 53.49% | 1.136919 | 803/1512 | 53.11% | 1.091323 |
| Slope 0.095; half 15; weighted share 0.5; global share 0.425 | 597/1116 | 53.49% | 1.136612 | 805/1512 | 53.24% | 1.091216 |
| Slope 0.095; half 15; weighted share 0.5; global share 0.5 | 600/1116 | 53.76% | 1.136400 | 801/1512 | 52.98% | 1.091198 |
| Slope 0.095; half 15; weighted share 0.5; global share 0.575 | 598/1116 | 53.58% | 1.136234 | 785/1512 | 51.92% | 1.091281 |
| Slope 0.095; half 15; weighted share 0.5; global share 0.65 | 606/1116 | 54.30% | 1.136234 | 780/1512 | 51.59% | 1.091444 |
| Slope 0.095; half 15; weighted share 0.6; global share 0.35 | 595/1116 | 53.32% | 1.137190 | 806/1512 | 53.31% | 1.091114 |
| Slope 0.095; half 15; weighted share 0.6; global share 0.425 | 596/1116 | 53.41% | 1.136800 | 803/1512 | 53.11% | 1.091015 |
| Slope 0.095; half 15; weighted share 0.6; global share 0.5 | 593/1116 | 53.14% | 1.136557 | 806/1512 | 53.31% | 1.091011 |
| Slope 0.095; half 15; weighted share 0.6; global share 0.575 | 597/1116 | 53.49% | 1.136367 | 780/1512 | 51.59% | 1.091145 |
| Slope 0.095; half 15; weighted share 0.6; global share 0.65 | 596/1116 | 53.41% | 1.136281 | 782/1512 | 51.72% | 1.091352 |
| Slope 0.095; half 15; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.137334 | 805/1512 | 53.24% | 1.091015 |
| Slope 0.095; half 15; weighted share 0.65; global share 0.425 | 595/1116 | 53.32% | 1.136924 | 805/1512 | 53.24% | 1.090930 |
| Slope 0.095; half 15; weighted share 0.65; global share 0.5 | 593/1116 | 53.14% | 1.136640 | 805/1512 | 53.24% | 1.090933 |
| Slope 0.095; half 15; weighted share 0.65; global share 0.575 | 597/1116 | 53.49% | 1.136441 | 789/1512 | 52.18% | 1.091079 |
| Slope 0.095; half 15; weighted share 0.65; global share 0.65 | 595/1116 | 53.32% | 1.136328 | 791/1512 | 52.31% | 1.091310 |
| Slope 0.095; half 15; weighted share 0.7; global share 0.35 | 588/1116 | 52.69% | 1.137481 | 805/1512 | 53.24% | 1.090928 |
| Slope 0.095; half 15; weighted share 0.7; global share 0.425 | 593/1116 | 53.14% | 1.137053 | 806/1512 | 53.31% | 1.090853 |
| Slope 0.095; half 15; weighted share 0.7; global share 0.5 | 594/1116 | 53.23% | 1.136729 | 804/1512 | 53.17% | 1.090864 |
| Slope 0.095; half 15; weighted share 0.7; global share 0.575 | 594/1116 | 53.23% | 1.136526 | 787/1512 | 52.05% | 1.091018 |
| Slope 0.095; half 15; weighted share 0.7; global share 0.65 | 598/1116 | 53.58% | 1.136390 | 787/1512 | 52.05% | 1.091268 |
| Slope 0.095; half 15; weighted share 0.75; global share 0.35 | 585/1116 | 52.42% | 1.137628 | 805/1512 | 53.24% | 1.090852 |
| Slope 0.095; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.137183 | 806/1512 | 53.31% | 1.090781 |
| Slope 0.095; half 15; weighted share 0.75; global share 0.5 | 595/1116 | 53.32% | 1.136824 | 805/1512 | 53.24% | 1.090801 |
| Slope 0.095; half 15; weighted share 0.75; global share 0.575 | 594/1116 | 53.23% | 1.136611 | 790/1512 | 52.25% | 1.090962 |
| Slope 0.095; half 15; weighted share 0.75; global share 0.65 | 595/1116 | 53.32% | 1.136453 | 784/1512 | 51.85% | 1.091226 |
| Slope 0.095; half 15; weighted share 0.8; global share 0.35 | 584/1116 | 52.33% | 1.137784 | 806/1512 | 53.31% | 1.090778 |
| Slope 0.095; half 15; weighted share 0.8; global share 0.425 | 582/1116 | 52.15% | 1.137313 | 805/1512 | 53.24% | 1.090717 |
| Slope 0.095; half 15; weighted share 0.8; global share 0.5 | 590/1116 | 52.87% | 1.136943 | 806/1512 | 53.31% | 1.090746 |
| Slope 0.095; half 15; weighted share 0.8; global share 0.575 | 595/1116 | 53.32% | 1.136696 | 789/1512 | 52.18% | 1.090915 |
| Slope 0.095; half 15; weighted share 0.8; global share 0.65 | 594/1116 | 53.23% | 1.136521 | 791/1512 | 52.31% | 1.091186 |
| Slope 0.095; half 15; weighted share 0.85; global share 0.35 | 585/1116 | 52.42% | 1.137960 | 806/1512 | 53.31% | 1.090711 |
| Slope 0.095; half 15; weighted share 0.85; global share 0.425 | 586/1116 | 52.51% | 1.137446 | 805/1512 | 53.24% | 1.090664 |
| Slope 0.095; half 15; weighted share 0.85; global share 0.5 | 589/1116 | 52.78% | 1.137069 | 807/1512 | 53.37% | 1.090702 |
| Slope 0.095; half 15; weighted share 0.85; global share 0.575 | 596/1116 | 53.41% | 1.136786 | 789/1512 | 52.18% | 1.090872 |
| Slope 0.095; half 15; weighted share 0.85; global share 0.65 | 593/1116 | 53.14% | 1.136594 | 795/1512 | 52.58% | 1.091146 |
| Slope 0.095; half 15; weighted share 0.9; global share 0.35 | 584/1116 | 52.33% | 1.138156 | 806/1512 | 53.31% | 1.090649 |
| Slope 0.095; half 15; weighted share 0.9; global share 0.425 | 588/1116 | 52.69% | 1.137586 | 805/1512 | 53.24% | 1.090617 |
| Slope 0.095; half 15; weighted share 0.9; global share 0.5 | 592/1116 | 53.05% | 1.137202 | 807/1512 | 53.37% | 1.090665 |
| Slope 0.095; half 15; weighted share 0.9; global share 0.575 | 593/1116 | 53.14% | 1.136876 | 788/1512 | 52.12% | 1.090838 |
| Slope 0.095; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136669 | 793/1512 | 52.45% | 1.091107 |
| Slope 0.095; half 15; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.138607 | 806/1512 | 53.31% | 1.090598 |
| Slope 0.095; half 15; weighted share 1; global share 0.425 | 586/1116 | 52.51% | 1.137915 | 806/1512 | 53.31% | 1.090543 |
| Slope 0.095; half 15; weighted share 1; global share 0.5 | 587/1116 | 52.60% | 1.137485 | 806/1512 | 53.31% | 1.090603 |
| Slope 0.095; half 15; weighted share 1; global share 0.575 | 593/1116 | 53.14% | 1.137100 | 790/1512 | 52.25% | 1.090779 |
| Slope 0.095; half 15; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136823 | 797/1512 | 52.71% | 1.091035 |
| Slope 0.095; half 20; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136497 | 804/1512 | 53.17% | 1.091275 |
| Slope 0.095; half 20; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136197 | 803/1512 | 53.11% | 1.091197 |
| Slope 0.095; half 20; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136036 | 796/1512 | 52.65% | 1.091173 |
| Slope 0.095; half 20; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.135968 | 780/1512 | 51.59% | 1.091247 |
| Slope 0.095; half 20; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136037 | 777/1512 | 51.39% | 1.091405 |
| Slope 0.095; half 20; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136582 | 805/1512 | 53.24% | 1.091046 |
| Slope 0.095; half 20; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136281 | 804/1512 | 53.17% | 1.090970 |
| Slope 0.095; half 20; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136092 | 803/1512 | 53.11% | 1.090971 |
| Slope 0.095; half 20; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.135978 | 783/1512 | 51.79% | 1.091093 |
| Slope 0.095; half 20; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136033 | 782/1512 | 51.72% | 1.091296 |
| Slope 0.095; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136637 | 806/1512 | 53.31% | 1.090941 |
| Slope 0.095; half 20; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136327 | 803/1512 | 53.11% | 1.090869 |
| Slope 0.095; half 20; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136132 | 806/1512 | 53.31% | 1.090875 |
| Slope 0.095; half 20; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136009 | 782/1512 | 51.72% | 1.091020 |
| Slope 0.095; half 20; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136032 | 784/1512 | 51.85% | 1.091242 |
| Slope 0.095; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136715 | 805/1512 | 53.24% | 1.090836 |
| Slope 0.095; half 20; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136373 | 805/1512 | 53.24% | 1.090771 |
| Slope 0.095; half 20; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136177 | 805/1512 | 53.24% | 1.090791 |
| Slope 0.095; half 20; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136048 | 789/1512 | 52.18% | 1.090951 |
| Slope 0.095; half 20; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136033 | 789/1512 | 52.18% | 1.091190 |
| Slope 0.095; half 20; weighted share 0.75; global share 0.35 | 590/1116 | 52.87% | 1.136795 | 805/1512 | 53.24% | 1.090737 |
| Slope 0.095; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136423 | 806/1512 | 53.31% | 1.090683 |
| Slope 0.095; half 20; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136223 | 804/1512 | 53.17% | 1.090711 |
| Slope 0.095; half 20; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136092 | 787/1512 | 52.05% | 1.090882 |
| Slope 0.095; half 20; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136041 | 787/1512 | 52.05% | 1.091139 |
| Slope 0.095; half 20; weighted share 0.8; global share 0.35 | 589/1116 | 52.78% | 1.136874 | 805/1512 | 53.24% | 1.090646 |
| Slope 0.095; half 20; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136482 | 806/1512 | 53.31% | 1.090599 |
| Slope 0.095; half 20; weighted share 0.8; global share 0.5 | 597/1116 | 53.49% | 1.136269 | 805/1512 | 53.24% | 1.090637 |
| Slope 0.095; half 20; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136138 | 790/1512 | 52.25% | 1.090815 |
| Slope 0.095; half 20; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136062 | 784/1512 | 51.85% | 1.091091 |
| Slope 0.095; half 20; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.136954 | 806/1512 | 53.31% | 1.090555 |
| Slope 0.095; half 20; weighted share 0.85; global share 0.425 | 588/1116 | 52.69% | 1.136556 | 805/1512 | 53.24% | 1.090520 |
| Slope 0.095; half 20; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136323 | 806/1512 | 53.31% | 1.090569 |
| Slope 0.095; half 20; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136186 | 789/1512 | 52.18% | 1.090754 |
| Slope 0.095; half 20; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136095 | 788/1512 | 52.12% | 1.091043 |
| Slope 0.095; half 20; weighted share 0.9; global share 0.35 | 591/1116 | 52.96% | 1.137046 | 806/1512 | 53.31% | 1.090466 |
| Slope 0.095; half 20; weighted share 0.9; global share 0.425 | 591/1116 | 52.96% | 1.136632 | 805/1512 | 53.24% | 1.090451 |
| Slope 0.095; half 20; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136385 | 807/1512 | 53.37% | 1.090514 |
| Slope 0.095; half 20; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136234 | 789/1512 | 52.18% | 1.090697 |
| Slope 0.095; half 20; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136137 | 795/1512 | 52.58% | 1.090994 |
| Slope 0.095; half 20; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137321 | 806/1512 | 53.31% | 1.090314 |
| Slope 0.095; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136797 | 806/1512 | 53.31% | 1.090322 |
| Slope 0.095; half 20; weighted share 1; global share 0.5 | 588/1116 | 52.69% | 1.136526 | 806/1512 | 53.31% | 1.090405 |
| Slope 0.095; half 20; weighted share 1; global share 0.575 | 595/1116 | 53.32% | 1.136331 | 789/1512 | 52.18% | 1.090603 |
| Slope 0.095; half 20; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136229 | 794/1512 | 52.51% | 1.090898 |
| Slope 0.095; half 25; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136664 | 804/1512 | 53.17% | 1.091483 |
| Slope 0.095; half 25; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136326 | 802/1512 | 53.04% | 1.091370 |
| Slope 0.095; half 25; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.136179 | 794/1512 | 52.51% | 1.091312 |
| Slope 0.095; half 25; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136124 | 776/1512 | 51.32% | 1.091344 |
| Slope 0.095; half 25; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136164 | 779/1512 | 51.52% | 1.091457 |
| Slope 0.095; half 25; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136767 | 805/1512 | 53.24% | 1.091279 |
| Slope 0.095; half 25; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136428 | 804/1512 | 53.17% | 1.091166 |
| Slope 0.095; half 25; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136216 | 802/1512 | 53.04% | 1.091132 |
| Slope 0.095; half 25; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136139 | 782/1512 | 51.72% | 1.091200 |
| Slope 0.095; half 25; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136170 | 778/1512 | 51.46% | 1.091351 |
| Slope 0.095; half 25; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136834 | 805/1512 | 53.24% | 1.091188 |
| Slope 0.095; half 25; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136483 | 803/1512 | 53.11% | 1.091074 |
| Slope 0.095; half 25; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136264 | 804/1512 | 53.17% | 1.091044 |
| Slope 0.095; half 25; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136155 | 779/1512 | 51.52% | 1.091131 |
| Slope 0.095; half 25; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136180 | 783/1512 | 51.79% | 1.091299 |
| Slope 0.095; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136901 | 806/1512 | 53.31% | 1.091098 |
| Slope 0.095; half 25; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136539 | 804/1512 | 53.17% | 1.090986 |
| Slope 0.095; half 25; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136313 | 806/1512 | 53.31% | 1.090961 |
| Slope 0.095; half 25; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136178 | 783/1512 | 51.79% | 1.091064 |
| Slope 0.095; half 25; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136192 | 785/1512 | 51.92% | 1.091249 |
| Slope 0.095; half 25; weighted share 0.75; global share 0.35 | 590/1116 | 52.87% | 1.136969 | 805/1512 | 53.24% | 1.091009 |
| Slope 0.095; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136598 | 805/1512 | 53.24% | 1.090905 |
| Slope 0.095; half 25; weighted share 0.75; global share 0.5 | 599/1116 | 53.67% | 1.136366 | 805/1512 | 53.24% | 1.090884 |
| Slope 0.095; half 25; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136217 | 788/1512 | 52.12% | 1.090998 |
| Slope 0.095; half 25; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136208 | 792/1512 | 52.38% | 1.091200 |
| Slope 0.095; half 25; weighted share 0.8; global share 0.35 | 589/1116 | 52.78% | 1.137036 | 805/1512 | 53.24% | 1.090927 |
| Slope 0.095; half 25; weighted share 0.8; global share 0.425 | 596/1116 | 53.41% | 1.136660 | 806/1512 | 53.31% | 1.090831 |
| Slope 0.095; half 25; weighted share 0.8; global share 0.5 | 597/1116 | 53.49% | 1.136420 | 804/1512 | 53.17% | 1.090814 |
| Slope 0.095; half 25; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136265 | 787/1512 | 52.05% | 1.090932 |
| Slope 0.095; half 25; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136224 | 785/1512 | 51.92% | 1.091153 |
| Slope 0.095; half 25; weighted share 0.85; global share 0.35 | 590/1116 | 52.87% | 1.137117 | 805/1512 | 53.24% | 1.090848 |
| Slope 0.095; half 25; weighted share 0.85; global share 0.425 | 587/1116 | 52.60% | 1.136721 | 806/1512 | 53.31% | 1.090761 |
| Slope 0.095; half 25; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136473 | 805/1512 | 53.24% | 1.090747 |
| Slope 0.095; half 25; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136316 | 790/1512 | 52.25% | 1.090866 |
| Slope 0.095; half 25; weighted share 0.85; global share 0.65 | 598/1116 | 53.58% | 1.136245 | 786/1512 | 51.98% | 1.091108 |
| Slope 0.095; half 25; weighted share 0.9; global share 0.35 | 590/1116 | 52.87% | 1.137215 | 806/1512 | 53.31% | 1.090771 |
| Slope 0.095; half 25; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.136783 | 805/1512 | 53.24% | 1.090690 |
| Slope 0.095; half 25; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136539 | 806/1512 | 53.31% | 1.090688 |
| Slope 0.095; half 25; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136367 | 789/1512 | 52.18% | 1.090809 |
| Slope 0.095; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136271 | 791/1512 | 52.31% | 1.091062 |
| Slope 0.095; half 25; weighted share 1; global share 0.35 | 586/1116 | 52.51% | 1.137469 | 806/1512 | 53.31% | 1.090625 |
| Slope 0.095; half 25; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136926 | 805/1512 | 53.24% | 1.090569 |
| Slope 0.095; half 25; weighted share 1; global share 0.5 | 588/1116 | 52.69% | 1.136677 | 807/1512 | 53.37% | 1.090578 |
| Slope 0.095; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136470 | 788/1512 | 52.12% | 1.090707 |
| Slope 0.095; half 25; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136342 | 792/1512 | 52.38% | 1.090971 |
| Slope 0.095; half 30; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136782 | 804/1512 | 53.17% | 1.091495 |
| Slope 0.095; half 30; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136457 | 802/1512 | 53.04% | 1.091380 |
| Slope 0.095; half 30; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136304 | 794/1512 | 52.51% | 1.091320 |
| Slope 0.095; half 30; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136222 | 776/1512 | 51.32% | 1.091350 |
| Slope 0.095; half 30; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136237 | 779/1512 | 51.52% | 1.091460 |
| Slope 0.095; half 30; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136873 | 805/1512 | 53.24% | 1.091293 |
| Slope 0.095; half 30; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136543 | 804/1512 | 53.17% | 1.091177 |
| Slope 0.095; half 30; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136351 | 802/1512 | 53.04% | 1.091141 |
| Slope 0.095; half 30; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136251 | 782/1512 | 51.72% | 1.091206 |
| Slope 0.095; half 30; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136254 | 778/1512 | 51.46% | 1.091354 |
| Slope 0.095; half 30; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136927 | 805/1512 | 53.24% | 1.091204 |
| Slope 0.095; half 30; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136587 | 803/1512 | 53.11% | 1.091086 |
| Slope 0.095; half 30; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136388 | 804/1512 | 53.17% | 1.091054 |
| Slope 0.095; half 30; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136272 | 779/1512 | 51.52% | 1.091137 |
| Slope 0.095; half 30; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136271 | 783/1512 | 51.79% | 1.091302 |
| Slope 0.095; half 30; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136982 | 806/1512 | 53.31% | 1.091115 |
| Slope 0.095; half 30; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136630 | 804/1512 | 53.17% | 1.091000 |
| Slope 0.095; half 30; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136427 | 806/1512 | 53.31% | 1.090972 |
| Slope 0.095; half 30; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136295 | 783/1512 | 51.79% | 1.091071 |
| Slope 0.095; half 30; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136290 | 785/1512 | 51.92% | 1.091252 |
| Slope 0.095; half 30; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.137038 | 805/1512 | 53.24% | 1.091027 |
| Slope 0.095; half 30; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136678 | 805/1512 | 53.24% | 1.090920 |
| Slope 0.095; half 30; weighted share 0.75; global share 0.5 | 599/1116 | 53.67% | 1.136470 | 805/1512 | 53.24% | 1.090895 |
| Slope 0.095; half 30; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136328 | 788/1512 | 52.12% | 1.091005 |
| Slope 0.095; half 30; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136308 | 792/1512 | 52.38% | 1.091202 |
| Slope 0.095; half 30; weighted share 0.8; global share 0.35 | 595/1116 | 53.32% | 1.137101 | 805/1512 | 53.24% | 1.090946 |
| Slope 0.095; half 30; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136730 | 806/1512 | 53.31% | 1.090846 |
| Slope 0.095; half 30; weighted share 0.8; global share 0.5 | 597/1116 | 53.49% | 1.136513 | 804/1512 | 53.17% | 1.090825 |
| Slope 0.095; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136372 | 787/1512 | 52.05% | 1.090940 |
| Slope 0.095; half 30; weighted share 0.8; global share 0.65 | 599/1116 | 53.67% | 1.136328 | 785/1512 | 51.92% | 1.091156 |
| Slope 0.095; half 30; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137181 | 805/1512 | 53.24% | 1.090868 |
| Slope 0.095; half 30; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136784 | 806/1512 | 53.31% | 1.090776 |
| Slope 0.095; half 30; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136559 | 805/1512 | 53.24% | 1.090759 |
| Slope 0.095; half 30; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136417 | 790/1512 | 52.25% | 1.090874 |
| Slope 0.095; half 30; weighted share 0.85; global share 0.65 | 598/1116 | 53.58% | 1.136351 | 786/1512 | 51.98% | 1.091110 |
| Slope 0.095; half 30; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137267 | 806/1512 | 53.31% | 1.090792 |
| Slope 0.095; half 30; weighted share 0.9; global share 0.425 | 595/1116 | 53.32% | 1.136840 | 805/1512 | 53.24% | 1.090706 |
| Slope 0.095; half 30; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136618 | 806/1512 | 53.31% | 1.090700 |
| Slope 0.095; half 30; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136466 | 789/1512 | 52.18% | 1.090816 |
| Slope 0.095; half 30; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136374 | 791/1512 | 52.31% | 1.091065 |
| Slope 0.095; half 30; weighted share 1; global share 0.35 | 596/1116 | 53.41% | 1.137439 | 806/1512 | 53.31% | 1.090648 |
| Slope 0.095; half 30; weighted share 1; global share 0.425 | 597/1116 | 53.49% | 1.136974 | 805/1512 | 53.24% | 1.090587 |
| Slope 0.095; half 30; weighted share 1; global share 0.5 | 595/1116 | 53.32% | 1.136744 | 807/1512 | 53.37% | 1.090592 |
| Slope 0.095; half 30; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136567 | 788/1512 | 52.12% | 1.090715 |
| Slope 0.095; half 30; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136441 | 792/1512 | 52.38% | 1.090973 |
| Slope 0.095; half 35; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136789 | 805/1512 | 53.24% | 1.091622 |
| Slope 0.095; half 35; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136468 | 803/1512 | 53.11% | 1.091499 |
| Slope 0.095; half 35; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136319 | 796/1512 | 52.65% | 1.091414 |
| Slope 0.095; half 35; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136229 | 777/1512 | 51.39% | 1.091427 |
| Slope 0.095; half 35; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136178 | 779/1512 | 51.52% | 1.091513 |
| Slope 0.095; half 35; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136875 | 803/1512 | 53.11% | 1.091438 |
| Slope 0.095; half 35; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136550 | 805/1512 | 53.24% | 1.091311 |
| Slope 0.095; half 35; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136362 | 801/1512 | 52.98% | 1.091255 |
| Slope 0.095; half 35; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136240 | 785/1512 | 51.92% | 1.091298 |
| Slope 0.095; half 35; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136184 | 780/1512 | 51.59% | 1.091416 |
| Slope 0.095; half 35; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136920 | 805/1512 | 53.24% | 1.091352 |
| Slope 0.095; half 35; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136591 | 804/1512 | 53.17% | 1.091225 |
| Slope 0.095; half 35; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136398 | 802/1512 | 53.04% | 1.091177 |
| Slope 0.095; half 35; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136245 | 782/1512 | 51.72% | 1.091236 |
| Slope 0.095; half 35; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136194 | 779/1512 | 51.52% | 1.091369 |
| Slope 0.095; half 35; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136966 | 806/1512 | 53.31% | 1.091275 |
| Slope 0.095; half 35; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136632 | 803/1512 | 53.11% | 1.091146 |
| Slope 0.095; half 35; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136434 | 803/1512 | 53.11% | 1.091101 |
| Slope 0.095; half 35; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136254 | 779/1512 | 51.52% | 1.091177 |
| Slope 0.095; half 35; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136204 | 782/1512 | 51.72% | 1.091323 |
| Slope 0.095; half 35; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137013 | 806/1512 | 53.31% | 1.091198 |
| Slope 0.095; half 35; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136674 | 804/1512 | 53.17% | 1.091070 |
| Slope 0.095; half 35; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136469 | 806/1512 | 53.31% | 1.091029 |
| Slope 0.095; half 35; weighted share 0.75; global share 0.575 | 603/1116 | 54.03% | 1.136272 | 784/1512 | 51.85% | 1.091117 |
| Slope 0.095; half 35; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136214 | 785/1512 | 51.92% | 1.091278 |
| Slope 0.095; half 35; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.137064 | 805/1512 | 53.24% | 1.091120 |
| Slope 0.095; half 35; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136717 | 805/1512 | 53.24% | 1.091002 |
| Slope 0.095; half 35; weighted share 0.8; global share 0.5 | 601/1116 | 53.85% | 1.136505 | 805/1512 | 53.24% | 1.090961 |
| Slope 0.095; half 35; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136300 | 788/1512 | 52.12% | 1.091058 |
| Slope 0.095; half 35; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136224 | 792/1512 | 52.38% | 1.091235 |
| Slope 0.095; half 35; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137128 | 805/1512 | 53.24% | 1.091050 |
| Slope 0.095; half 35; weighted share 0.85; global share 0.425 | 596/1116 | 53.41% | 1.136763 | 806/1512 | 53.31% | 1.090940 |
| Slope 0.095; half 35; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136544 | 804/1512 | 53.17% | 1.090901 |
| Slope 0.095; half 35; weighted share 0.85; global share 0.575 | 601/1116 | 53.85% | 1.136331 | 787/1512 | 52.05% | 1.090998 |
| Slope 0.095; half 35; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136234 | 786/1512 | 51.98% | 1.091193 |
| Slope 0.095; half 35; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137198 | 805/1512 | 53.24% | 1.090985 |
| Slope 0.095; half 35; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.136809 | 806/1512 | 53.31% | 1.090878 |
| Slope 0.095; half 35; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136584 | 805/1512 | 53.24% | 1.090846 |
| Slope 0.095; half 35; weighted share 0.9; global share 0.575 | 603/1116 | 54.03% | 1.136364 | 790/1512 | 52.25% | 1.090940 |
| Slope 0.095; half 35; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136245 | 784/1512 | 51.85% | 1.091152 |
| Slope 0.095; half 35; weighted share 1; global share 0.35 | 596/1116 | 53.41% | 1.137339 | 806/1512 | 53.31% | 1.090863 |
| Slope 0.095; half 35; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136908 | 805/1512 | 53.24% | 1.090763 |
| Slope 0.095; half 35; weighted share 1; global share 0.5 | 596/1116 | 53.41% | 1.136664 | 806/1512 | 53.31% | 1.090746 |
| Slope 0.095; half 35; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136436 | 789/1512 | 52.18% | 1.090841 |
| Slope 0.095; half 35; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136284 | 791/1512 | 52.31% | 1.091068 |
| Slope 0.095; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136868 | 805/1512 | 53.24% | 1.091622 |
| Slope 0.095; half 40; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136515 | 803/1512 | 53.11% | 1.091499 |
| Slope 0.095; half 40; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136372 | 796/1512 | 52.65% | 1.091414 |
| Slope 0.095; half 40; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136260 | 777/1512 | 51.39% | 1.091427 |
| Slope 0.095; half 40; weighted share 0.5; global share 0.65 | 615/1116 | 55.11% | 1.136196 | 779/1512 | 51.52% | 1.091513 |
| Slope 0.095; half 40; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136901 | 803/1512 | 53.11% | 1.091438 |
| Slope 0.095; half 40; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136563 | 805/1512 | 53.24% | 1.091311 |
| Slope 0.095; half 40; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136369 | 801/1512 | 52.98% | 1.091255 |
| Slope 0.095; half 40; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136249 | 785/1512 | 51.92% | 1.091298 |
| Slope 0.095; half 40; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136185 | 780/1512 | 51.59% | 1.091416 |
| Slope 0.095; half 40; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136927 | 805/1512 | 53.24% | 1.091352 |
| Slope 0.095; half 40; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136587 | 804/1512 | 53.17% | 1.091225 |
| Slope 0.095; half 40; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136382 | 802/1512 | 53.04% | 1.091177 |
| Slope 0.095; half 40; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136246 | 782/1512 | 51.72% | 1.091236 |
| Slope 0.095; half 40; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136194 | 779/1512 | 51.52% | 1.091369 |
| Slope 0.095; half 40; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136954 | 806/1512 | 53.31% | 1.091275 |
| Slope 0.095; half 40; weighted share 0.7; global share 0.425 | 611/1116 | 54.75% | 1.136611 | 803/1512 | 53.11% | 1.091146 |
| Slope 0.095; half 40; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136403 | 803/1512 | 53.11% | 1.091101 |
| Slope 0.095; half 40; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136251 | 779/1512 | 51.52% | 1.091177 |
| Slope 0.095; half 40; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136204 | 782/1512 | 51.72% | 1.091323 |
| Slope 0.095; half 40; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136981 | 806/1512 | 53.31% | 1.091198 |
| Slope 0.095; half 40; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136635 | 804/1512 | 53.17% | 1.091070 |
| Slope 0.095; half 40; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.136435 | 806/1512 | 53.31% | 1.091029 |
| Slope 0.095; half 40; weighted share 0.75; global share 0.575 | 615/1116 | 55.11% | 1.136257 | 784/1512 | 51.85% | 1.091117 |
| Slope 0.095; half 40; weighted share 0.75; global share 0.65 | 612/1116 | 54.84% | 1.136214 | 785/1512 | 51.92% | 1.091278 |
| Slope 0.095; half 40; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.137016 | 805/1512 | 53.24% | 1.091120 |
| Slope 0.095; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136674 | 805/1512 | 53.24% | 1.091002 |
| Slope 0.095; half 40; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136468 | 805/1512 | 53.24% | 1.090961 |
| Slope 0.095; half 40; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136274 | 788/1512 | 52.12% | 1.091058 |
| Slope 0.095; half 40; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136224 | 792/1512 | 52.38% | 1.091235 |
| Slope 0.095; half 40; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.137064 | 805/1512 | 53.24% | 1.091050 |
| Slope 0.095; half 40; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136718 | 806/1512 | 53.31% | 1.090940 |
| Slope 0.095; half 40; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136505 | 804/1512 | 53.17% | 1.090901 |
| Slope 0.095; half 40; weighted share 0.85; global share 0.575 | 612/1116 | 54.84% | 1.136297 | 787/1512 | 52.05% | 1.090998 |
| Slope 0.095; half 40; weighted share 0.85; global share 0.65 | 611/1116 | 54.75% | 1.136235 | 786/1512 | 51.98% | 1.091193 |
| Slope 0.095; half 40; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137116 | 805/1512 | 53.24% | 1.090985 |
| Slope 0.095; half 40; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136761 | 806/1512 | 53.31% | 1.090878 |
| Slope 0.095; half 40; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136542 | 805/1512 | 53.24% | 1.090846 |
| Slope 0.095; half 40; weighted share 0.9; global share 0.575 | 609/1116 | 54.57% | 1.136329 | 790/1512 | 52.25% | 1.090940 |
| Slope 0.095; half 40; weighted share 0.9; global share 0.65 | 611/1116 | 54.75% | 1.136246 | 784/1512 | 51.85% | 1.091152 |
| Slope 0.095; half 40; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.137247 | 806/1512 | 53.31% | 1.090863 |
| Slope 0.095; half 40; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136848 | 805/1512 | 53.24% | 1.090763 |
| Slope 0.095; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136617 | 806/1512 | 53.31% | 1.090746 |
| Slope 0.095; half 40; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136396 | 789/1512 | 52.18% | 1.090841 |
| Slope 0.095; half 40; weighted share 1; global share 0.65 | 604/1116 | 54.12% | 1.136270 | 791/1512 | 52.31% | 1.091068 |
| Slope 0.095; half 45; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136640 | 786/1512 | 51.98% | 1.092630 |
| Slope 0.095; half 45; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136389 | 786/1512 | 51.98% | 1.092385 |
| Slope 0.095; half 45; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136312 | 787/1512 | 52.05% | 1.092185 |
| Slope 0.095; half 45; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136239 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 45; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136202 | 777/1512 | 51.39% | 1.092045 |
| Slope 0.095; half 45; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136578 | 786/1512 | 51.98% | 1.092611 |
| Slope 0.095; half 45; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136344 | 786/1512 | 51.98% | 1.092373 |
| Slope 0.095; half 45; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136273 | 787/1512 | 52.05% | 1.092176 |
| Slope 0.095; half 45; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136206 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 45; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136188 | 777/1512 | 51.39% | 1.092052 |
| Slope 0.095; half 45; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136557 | 786/1512 | 51.98% | 1.092602 |
| Slope 0.095; half 45; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136325 | 786/1512 | 51.98% | 1.092366 |
| Slope 0.095; half 45; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136253 | 787/1512 | 52.05% | 1.092171 |
| Slope 0.095; half 45; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136191 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 45; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136189 | 777/1512 | 51.39% | 1.092055 |
| Slope 0.095; half 45; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136535 | 786/1512 | 51.98% | 1.092592 |
| Slope 0.095; half 45; weighted share 0.7; global share 0.425 | 611/1116 | 54.75% | 1.136307 | 786/1512 | 51.98% | 1.092360 |
| Slope 0.095; half 45; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136233 | 787/1512 | 52.05% | 1.092167 |
| Slope 0.095; half 45; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.136185 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 45; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136190 | 777/1512 | 51.39% | 1.092059 |
| Slope 0.095; half 45; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136515 | 786/1512 | 51.98% | 1.092585 |
| Slope 0.095; half 45; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136289 | 786/1512 | 51.98% | 1.092354 |
| Slope 0.095; half 45; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136225 | 787/1512 | 52.05% | 1.092162 |
| Slope 0.095; half 45; weighted share 0.75; global share 0.575 | 616/1116 | 55.20% | 1.136179 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 45; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136190 | 777/1512 | 51.39% | 1.092062 |
| Slope 0.095; half 45; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136503 | 786/1512 | 51.98% | 1.092578 |
| Slope 0.095; half 45; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136287 | 786/1512 | 51.98% | 1.092347 |
| Slope 0.095; half 45; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.136218 | 787/1512 | 52.05% | 1.092157 |
| Slope 0.095; half 45; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.136173 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 45; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136191 | 777/1512 | 51.39% | 1.092066 |
| Slope 0.095; half 45; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136503 | 786/1512 | 51.98% | 1.092571 |
| Slope 0.095; half 45; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136289 | 786/1512 | 51.98% | 1.092341 |
| Slope 0.095; half 45; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136214 | 787/1512 | 52.05% | 1.092155 |
| Slope 0.095; half 45; weighted share 0.85; global share 0.575 | 613/1116 | 54.93% | 1.136167 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 45; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136192 | 777/1512 | 51.39% | 1.092069 |
| Slope 0.095; half 45; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136504 | 786/1512 | 51.98% | 1.092563 |
| Slope 0.095; half 45; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136290 | 786/1512 | 51.98% | 1.092335 |
| Slope 0.095; half 45; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136211 | 787/1512 | 52.05% | 1.092152 |
| Slope 0.095; half 45; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136164 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 45; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136192 | 777/1512 | 51.39% | 1.092073 |
| Slope 0.095; half 45; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136505 | 786/1512 | 51.98% | 1.092549 |
| Slope 0.095; half 45; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136293 | 786/1512 | 51.98% | 1.092322 |
| Slope 0.095; half 45; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136210 | 787/1512 | 52.05% | 1.092150 |
| Slope 0.095; half 45; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136163 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 45; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136197 | 777/1512 | 51.39% | 1.092082 |
| Slope 0.095; half 50; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136640 | 786/1512 | 51.98% | 1.092630 |
| Slope 0.095; half 50; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136389 | 786/1512 | 51.98% | 1.092385 |
| Slope 0.095; half 50; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136312 | 787/1512 | 52.05% | 1.092185 |
| Slope 0.095; half 50; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136239 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 50; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136202 | 777/1512 | 51.39% | 1.092045 |
| Slope 0.095; half 50; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136578 | 786/1512 | 51.98% | 1.092611 |
| Slope 0.095; half 50; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136344 | 786/1512 | 51.98% | 1.092373 |
| Slope 0.095; half 50; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136273 | 787/1512 | 52.05% | 1.092176 |
| Slope 0.095; half 50; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136206 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 50; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136188 | 777/1512 | 51.39% | 1.092052 |
| Slope 0.095; half 50; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136557 | 786/1512 | 51.98% | 1.092602 |
| Slope 0.095; half 50; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136325 | 786/1512 | 51.98% | 1.092366 |
| Slope 0.095; half 50; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136253 | 787/1512 | 52.05% | 1.092171 |
| Slope 0.095; half 50; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136191 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 50; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136189 | 777/1512 | 51.39% | 1.092055 |
| Slope 0.095; half 50; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136535 | 786/1512 | 51.98% | 1.092592 |
| Slope 0.095; half 50; weighted share 0.7; global share 0.425 | 611/1116 | 54.75% | 1.136307 | 786/1512 | 51.98% | 1.092360 |
| Slope 0.095; half 50; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136233 | 787/1512 | 52.05% | 1.092167 |
| Slope 0.095; half 50; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.136185 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 50; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136190 | 777/1512 | 51.39% | 1.092059 |
| Slope 0.095; half 50; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136515 | 786/1512 | 51.98% | 1.092585 |
| Slope 0.095; half 50; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136289 | 786/1512 | 51.98% | 1.092354 |
| Slope 0.095; half 50; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136225 | 787/1512 | 52.05% | 1.092162 |
| Slope 0.095; half 50; weighted share 0.75; global share 0.575 | 616/1116 | 55.20% | 1.136179 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 50; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136190 | 777/1512 | 51.39% | 1.092062 |
| Slope 0.095; half 50; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136503 | 786/1512 | 51.98% | 1.092578 |
| Slope 0.095; half 50; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136287 | 786/1512 | 51.98% | 1.092347 |
| Slope 0.095; half 50; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.136218 | 787/1512 | 52.05% | 1.092157 |
| Slope 0.095; half 50; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.136173 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 50; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136191 | 777/1512 | 51.39% | 1.092066 |
| Slope 0.095; half 50; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136503 | 786/1512 | 51.98% | 1.092571 |
| Slope 0.095; half 50; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136289 | 786/1512 | 51.98% | 1.092341 |
| Slope 0.095; half 50; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136214 | 787/1512 | 52.05% | 1.092155 |
| Slope 0.095; half 50; weighted share 0.85; global share 0.575 | 613/1116 | 54.93% | 1.136167 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 50; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136192 | 777/1512 | 51.39% | 1.092069 |
| Slope 0.095; half 50; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136504 | 786/1512 | 51.98% | 1.092563 |
| Slope 0.095; half 50; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136290 | 786/1512 | 51.98% | 1.092335 |
| Slope 0.095; half 50; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136211 | 787/1512 | 52.05% | 1.092152 |
| Slope 0.095; half 50; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136164 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 50; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136192 | 777/1512 | 51.39% | 1.092073 |
| Slope 0.095; half 50; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136505 | 786/1512 | 51.98% | 1.092549 |
| Slope 0.095; half 50; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136293 | 786/1512 | 51.98% | 1.092322 |
| Slope 0.095; half 50; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136210 | 787/1512 | 52.05% | 1.092150 |
| Slope 0.095; half 50; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136163 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 50; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136197 | 777/1512 | 51.39% | 1.092082 |
| Slope 0.095; half 60; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136585 | 786/1512 | 51.98% | 1.092630 |
| Slope 0.095; half 60; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136332 | 786/1512 | 51.98% | 1.092385 |
| Slope 0.095; half 60; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136254 | 787/1512 | 52.05% | 1.092185 |
| Slope 0.095; half 60; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136191 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 60; weighted share 0.5; global share 0.65 | 616/1116 | 55.20% | 1.136158 | 777/1512 | 51.39% | 1.092045 |
| Slope 0.095; half 60; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136512 | 786/1512 | 51.98% | 1.092611 |
| Slope 0.095; half 60; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136273 | 786/1512 | 51.98% | 1.092373 |
| Slope 0.095; half 60; weighted share 0.6; global share 0.5 | 615/1116 | 55.11% | 1.136204 | 787/1512 | 52.05% | 1.092176 |
| Slope 0.095; half 60; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136147 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 60; weighted share 0.6; global share 0.65 | 615/1116 | 55.11% | 1.136135 | 777/1512 | 51.39% | 1.092052 |
| Slope 0.095; half 60; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136486 | 786/1512 | 51.98% | 1.092602 |
| Slope 0.095; half 60; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136248 | 786/1512 | 51.98% | 1.092366 |
| Slope 0.095; half 60; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136178 | 787/1512 | 52.05% | 1.092171 |
| Slope 0.095; half 60; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136127 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 60; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136130 | 777/1512 | 51.39% | 1.092055 |
| Slope 0.095; half 60; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136459 | 786/1512 | 51.98% | 1.092592 |
| Slope 0.095; half 60; weighted share 0.7; global share 0.425 | 611/1116 | 54.75% | 1.136224 | 786/1512 | 51.98% | 1.092360 |
| Slope 0.095; half 60; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136153 | 787/1512 | 52.05% | 1.092167 |
| Slope 0.095; half 60; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.136116 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 60; weighted share 0.7; global share 0.65 | 612/1116 | 54.84% | 1.136125 | 777/1512 | 51.39% | 1.092059 |
| Slope 0.095; half 60; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136433 | 786/1512 | 51.98% | 1.092585 |
| Slope 0.095; half 60; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136199 | 786/1512 | 51.98% | 1.092354 |
| Slope 0.095; half 60; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136138 | 787/1512 | 52.05% | 1.092162 |
| Slope 0.095; half 60; weighted share 0.75; global share 0.575 | 616/1116 | 55.20% | 1.136106 | 771/1512 | 50.99% | 1.092069 |
| Slope 0.095; half 60; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136119 | 777/1512 | 51.39% | 1.092062 |
| Slope 0.095; half 60; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136416 | 786/1512 | 51.98% | 1.092578 |
| Slope 0.095; half 60; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136191 | 786/1512 | 51.98% | 1.092347 |
| Slope 0.095; half 60; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.136126 | 787/1512 | 52.05% | 1.092157 |
| Slope 0.095; half 60; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.136095 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 60; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136114 | 777/1512 | 51.39% | 1.092066 |
| Slope 0.095; half 60; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136411 | 786/1512 | 51.98% | 1.092571 |
| Slope 0.095; half 60; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136185 | 786/1512 | 51.98% | 1.092341 |
| Slope 0.095; half 60; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136116 | 787/1512 | 52.05% | 1.092155 |
| Slope 0.095; half 60; weighted share 0.85; global share 0.575 | 613/1116 | 54.93% | 1.136084 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 60; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136109 | 777/1512 | 51.39% | 1.092069 |
| Slope 0.095; half 60; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136406 | 786/1512 | 51.98% | 1.092563 |
| Slope 0.095; half 60; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136180 | 786/1512 | 51.98% | 1.092335 |
| Slope 0.095; half 60; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136107 | 787/1512 | 52.05% | 1.092152 |
| Slope 0.095; half 60; weighted share 0.9; global share 0.575 | 610/1116 | 54.66% | 1.136075 | 771/1512 | 50.99% | 1.092068 |
| Slope 0.095; half 60; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136104 | 777/1512 | 51.39% | 1.092073 |
| Slope 0.095; half 60; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.136397 | 786/1512 | 51.98% | 1.092549 |
| Slope 0.095; half 60; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136170 | 786/1512 | 51.98% | 1.092322 |
| Slope 0.095; half 60; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136095 | 787/1512 | 52.05% | 1.092150 |
| Slope 0.095; half 60; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.136061 | 771/1512 | 50.99% | 1.092072 |
| Slope 0.095; half 60; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136096 | 777/1512 | 51.39% | 1.092082 |
| Slope 0.095; half 80; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136240 | 786/1512 | 51.98% | 1.092703 |
| Slope 0.095; half 80; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136034 | 786/1512 | 51.98% | 1.092447 |
| Slope 0.095; half 80; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.135996 | 787/1512 | 52.05% | 1.092233 |
| Slope 0.095; half 80; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.135971 | 771/1512 | 50.99% | 1.092107 |
| Slope 0.095; half 80; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.135994 | 777/1512 | 51.39% | 1.092065 |
| Slope 0.095; half 80; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136081 | 786/1512 | 51.98% | 1.092698 |
| Slope 0.095; half 80; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.135916 | 786/1512 | 51.98% | 1.092447 |
| Slope 0.095; half 80; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.135893 | 787/1512 | 52.05% | 1.092233 |
| Slope 0.095; half 80; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.135883 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.095; half 80; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.135936 | 777/1512 | 51.39% | 1.092075 |
| Slope 0.095; half 80; weighted share 0.65; global share 0.35 | 612/1116 | 54.84% | 1.136012 | 786/1512 | 51.98% | 1.092695 |
| Slope 0.095; half 80; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.135857 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.135842 | 787/1512 | 52.05% | 1.092233 |
| Slope 0.095; half 80; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.135841 | 771/1512 | 50.99% | 1.092114 |
| Slope 0.095; half 80; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.135912 | 777/1512 | 51.39% | 1.092081 |
| Slope 0.095; half 80; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.135944 | 786/1512 | 51.98% | 1.092693 |
| Slope 0.095; half 80; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.135798 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.135790 | 787/1512 | 52.05% | 1.092232 |
| Slope 0.095; half 80; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.135808 | 771/1512 | 50.99% | 1.092117 |
| Slope 0.095; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135887 | 777/1512 | 51.39% | 1.092086 |
| Slope 0.095; half 80; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.135877 | 786/1512 | 51.98% | 1.092692 |
| Slope 0.095; half 80; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.135739 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.75; global share 0.5 | 615/1116 | 55.11% | 1.135750 | 787/1512 | 52.05% | 1.092232 |
| Slope 0.095; half 80; weighted share 0.75; global share 0.575 | 615/1116 | 55.11% | 1.135776 | 771/1512 | 50.99% | 1.092120 |
| Slope 0.095; half 80; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.135863 | 777/1512 | 51.39% | 1.092091 |
| Slope 0.095; half 80; weighted share 0.8; global share 0.35 | 611/1116 | 54.75% | 1.135817 | 786/1512 | 51.98% | 1.092692 |
| Slope 0.095; half 80; weighted share 0.8; global share 0.425 | 613/1116 | 54.93% | 1.135696 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.8; global share 0.5 | 615/1116 | 55.11% | 1.135712 | 787/1512 | 52.05% | 1.092232 |
| Slope 0.095; half 80; weighted share 0.8; global share 0.575 | 615/1116 | 55.11% | 1.135743 | 771/1512 | 50.99% | 1.092123 |
| Slope 0.095; half 80; weighted share 0.8; global share 0.65 | 607/1116 | 54.39% | 1.135838 | 777/1512 | 51.39% | 1.092096 |
| Slope 0.095; half 80; weighted share 0.85; global share 0.35 | 611/1116 | 54.75% | 1.135771 | 786/1512 | 51.98% | 1.092692 |
| Slope 0.095; half 80; weighted share 0.85; global share 0.425 | 613/1116 | 54.93% | 1.135656 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.85; global share 0.5 | 615/1116 | 55.11% | 1.135676 | 787/1512 | 52.05% | 1.092234 |
| Slope 0.095; half 80; weighted share 0.85; global share 0.575 | 615/1116 | 55.11% | 1.135710 | 771/1512 | 50.99% | 1.092127 |
| Slope 0.095; half 80; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.135814 | 777/1512 | 51.39% | 1.092102 |
| Slope 0.095; half 80; weighted share 0.9; global share 0.35 | 611/1116 | 54.75% | 1.135726 | 786/1512 | 51.98% | 1.092692 |
| Slope 0.095; half 80; weighted share 0.9; global share 0.425 | 613/1116 | 54.93% | 1.135617 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 0.9; global share 0.5 | 614/1116 | 55.02% | 1.135641 | 787/1512 | 52.05% | 1.092236 |
| Slope 0.095; half 80; weighted share 0.9; global share 0.575 | 615/1116 | 55.11% | 1.135679 | 771/1512 | 50.99% | 1.092130 |
| Slope 0.095; half 80; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.135789 | 777/1512 | 51.39% | 1.092107 |
| Slope 0.095; half 80; weighted share 1; global share 0.35 | 611/1116 | 54.75% | 1.135639 | 786/1512 | 51.98% | 1.092692 |
| Slope 0.095; half 80; weighted share 1; global share 0.425 | 613/1116 | 54.93% | 1.135537 | 786/1512 | 51.98% | 1.092446 |
| Slope 0.095; half 80; weighted share 1; global share 0.5 | 613/1116 | 54.93% | 1.135572 | 787/1512 | 52.05% | 1.092243 |
| Slope 0.095; half 80; weighted share 1; global share 0.575 | 613/1116 | 54.93% | 1.135621 | 771/1512 | 50.99% | 1.092141 |
| Slope 0.095; half 80; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.135743 | 777/1512 | 51.39% | 1.092119 |
| Slope 0.1; half 15; weighted share 0.5; global share 0.35 | 598/1116 | 53.58% | 1.136906 | 803/1512 | 53.11% | 1.091350 |
| Slope 0.1; half 15; weighted share 0.5; global share 0.425 | 598/1116 | 53.58% | 1.136597 | 805/1512 | 53.24% | 1.091243 |
| Slope 0.1; half 15; weighted share 0.5; global share 0.5 | 600/1116 | 53.76% | 1.136382 | 801/1512 | 52.98% | 1.091221 |
| Slope 0.1; half 15; weighted share 0.5; global share 0.575 | 599/1116 | 53.67% | 1.136217 | 785/1512 | 51.92% | 1.091306 |
| Slope 0.1; half 15; weighted share 0.5; global share 0.65 | 603/1116 | 54.03% | 1.136219 | 776/1512 | 51.32% | 1.091470 |
| Slope 0.1; half 15; weighted share 0.6; global share 0.35 | 596/1116 | 53.41% | 1.137175 | 806/1512 | 53.31% | 1.091138 |
| Slope 0.1; half 15; weighted share 0.6; global share 0.425 | 594/1116 | 53.23% | 1.136785 | 803/1512 | 53.11% | 1.091043 |
| Slope 0.1; half 15; weighted share 0.6; global share 0.5 | 594/1116 | 53.23% | 1.136541 | 807/1512 | 53.37% | 1.091035 |
| Slope 0.1; half 15; weighted share 0.6; global share 0.575 | 599/1116 | 53.67% | 1.136348 | 780/1512 | 51.59% | 1.091172 |
| Slope 0.1; half 15; weighted share 0.6; global share 0.65 | 598/1116 | 53.58% | 1.136263 | 779/1512 | 51.52% | 1.091380 |
| Slope 0.1; half 15; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.137320 | 806/1512 | 53.31% | 1.091040 |
| Slope 0.1; half 15; weighted share 0.65; global share 0.425 | 595/1116 | 53.32% | 1.136907 | 805/1512 | 53.24% | 1.090956 |
| Slope 0.1; half 15; weighted share 0.65; global share 0.5 | 591/1116 | 52.96% | 1.136624 | 806/1512 | 53.31% | 1.090957 |
| Slope 0.1; half 15; weighted share 0.65; global share 0.575 | 600/1116 | 53.76% | 1.136424 | 789/1512 | 52.18% | 1.091106 |
| Slope 0.1; half 15; weighted share 0.65; global share 0.65 | 596/1116 | 53.41% | 1.136311 | 786/1512 | 51.98% | 1.091338 |
| Slope 0.1; half 15; weighted share 0.7; global share 0.35 | 587/1116 | 52.60% | 1.137466 | 805/1512 | 53.24% | 1.090953 |
| Slope 0.1; half 15; weighted share 0.7; global share 0.425 | 592/1116 | 53.05% | 1.137036 | 805/1512 | 53.24% | 1.090879 |
| Slope 0.1; half 15; weighted share 0.7; global share 0.5 | 593/1116 | 53.14% | 1.136712 | 806/1512 | 53.31% | 1.090889 |
| Slope 0.1; half 15; weighted share 0.7; global share 0.575 | 595/1116 | 53.32% | 1.136509 | 786/1512 | 51.98% | 1.091045 |
| Slope 0.1; half 15; weighted share 0.7; global share 0.65 | 596/1116 | 53.41% | 1.136372 | 783/1512 | 51.79% | 1.091296 |
| Slope 0.1; half 15; weighted share 0.75; global share 0.35 | 584/1116 | 52.33% | 1.137611 | 805/1512 | 53.24% | 1.090878 |
| Slope 0.1; half 15; weighted share 0.75; global share 0.425 | 591/1116 | 52.96% | 1.137165 | 806/1512 | 53.31% | 1.090809 |
| Slope 0.1; half 15; weighted share 0.75; global share 0.5 | 593/1116 | 53.14% | 1.136806 | 805/1512 | 53.24% | 1.090826 |
| Slope 0.1; half 15; weighted share 0.75; global share 0.575 | 595/1116 | 53.32% | 1.136593 | 788/1512 | 52.12% | 1.090990 |
| Slope 0.1; half 15; weighted share 0.75; global share 0.65 | 596/1116 | 53.41% | 1.136437 | 779/1512 | 51.52% | 1.091254 |
| Slope 0.1; half 15; weighted share 0.8; global share 0.35 | 586/1116 | 52.51% | 1.137769 | 805/1512 | 53.24% | 1.090805 |
| Slope 0.1; half 15; weighted share 0.8; global share 0.425 | 584/1116 | 52.33% | 1.137294 | 805/1512 | 53.24% | 1.090745 |
| Slope 0.1; half 15; weighted share 0.8; global share 0.5 | 593/1116 | 53.14% | 1.136924 | 807/1512 | 53.37% | 1.090769 |
| Slope 0.1; half 15; weighted share 0.8; global share 0.575 | 594/1116 | 53.23% | 1.136679 | 790/1512 | 52.25% | 1.090942 |
| Slope 0.1; half 15; weighted share 0.8; global share 0.65 | 596/1116 | 53.41% | 1.136507 | 783/1512 | 51.79% | 1.091215 |
| Slope 0.1; half 15; weighted share 0.85; global share 0.35 | 586/1116 | 52.51% | 1.137947 | 806/1512 | 53.31% | 1.090740 |
| Slope 0.1; half 15; weighted share 0.85; global share 0.425 | 585/1116 | 52.42% | 1.137429 | 805/1512 | 53.24% | 1.090694 |
| Slope 0.1; half 15; weighted share 0.85; global share 0.5 | 593/1116 | 53.14% | 1.137048 | 807/1512 | 53.37% | 1.090727 |
| Slope 0.1; half 15; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136768 | 789/1512 | 52.18% | 1.090900 |
| Slope 0.1; half 15; weighted share 0.85; global share 0.65 | 594/1116 | 53.23% | 1.136580 | 790/1512 | 52.25% | 1.091175 |
| Slope 0.1; half 15; weighted share 0.9; global share 0.35 | 584/1116 | 52.33% | 1.138145 | 806/1512 | 53.31% | 1.090678 |
| Slope 0.1; half 15; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.137569 | 805/1512 | 53.24% | 1.090647 |
| Slope 0.1; half 15; weighted share 0.9; global share 0.5 | 592/1116 | 53.05% | 1.137182 | 808/1512 | 53.44% | 1.090690 |
| Slope 0.1; half 15; weighted share 0.9; global share 0.575 | 595/1116 | 53.32% | 1.136859 | 788/1512 | 52.12% | 1.090866 |
| Slope 0.1; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136657 | 787/1512 | 52.05% | 1.091137 |
| Slope 0.1; half 15; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.138601 | 806/1512 | 53.31% | 1.090626 |
| Slope 0.1; half 15; weighted share 1; global share 0.425 | 586/1116 | 52.51% | 1.137902 | 806/1512 | 53.31% | 1.090576 |
| Slope 0.1; half 15; weighted share 1; global share 0.5 | 587/1116 | 52.60% | 1.137465 | 807/1512 | 53.37% | 1.090632 |
| Slope 0.1; half 15; weighted share 1; global share 0.575 | 592/1116 | 53.05% | 1.137080 | 790/1512 | 52.25% | 1.090807 |
| Slope 0.1; half 15; weighted share 1; global share 0.65 | 597/1116 | 53.49% | 1.136812 | 791/1512 | 52.31% | 1.091066 |
| Slope 0.1; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136486 | 804/1512 | 53.17% | 1.091300 |
| Slope 0.1; half 20; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136184 | 802/1512 | 53.04% | 1.091222 |
| Slope 0.1; half 20; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136019 | 795/1512 | 52.58% | 1.091195 |
| Slope 0.1; half 20; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.135953 | 780/1512 | 51.59% | 1.091271 |
| Slope 0.1; half 20; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136021 | 772/1512 | 51.06% | 1.091430 |
| Slope 0.1; half 20; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136573 | 805/1512 | 53.24% | 1.091068 |
| Slope 0.1; half 20; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136268 | 804/1512 | 53.17% | 1.090993 |
| Slope 0.1; half 20; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136077 | 804/1512 | 53.17% | 1.090993 |
| Slope 0.1; half 20; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.135959 | 782/1512 | 51.72% | 1.091117 |
| Slope 0.1; half 20; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136017 | 778/1512 | 51.46% | 1.091322 |
| Slope 0.1; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136629 | 806/1512 | 53.31% | 1.090963 |
| Slope 0.1; half 20; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136314 | 803/1512 | 53.11% | 1.090893 |
| Slope 0.1; half 20; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136118 | 807/1512 | 53.37% | 1.090897 |
| Slope 0.1; half 20; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.135992 | 781/1512 | 51.65% | 1.091044 |
| Slope 0.1; half 20; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136017 | 779/1512 | 51.52% | 1.091268 |
| Slope 0.1; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136705 | 806/1512 | 53.31% | 1.090858 |
| Slope 0.1; half 20; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136361 | 805/1512 | 53.24% | 1.090793 |
| Slope 0.1; half 20; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136164 | 806/1512 | 53.31% | 1.090812 |
| Slope 0.1; half 20; weighted share 0.7; global share 0.575 | 605/1116 | 54.21% | 1.136033 | 789/1512 | 52.18% | 1.090975 |
| Slope 0.1; half 20; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136019 | 785/1512 | 51.92% | 1.091216 |
| Slope 0.1; half 20; weighted share 0.75; global share 0.35 | 592/1116 | 53.05% | 1.136785 | 805/1512 | 53.24% | 1.090760 |
| Slope 0.1; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136413 | 805/1512 | 53.24% | 1.090704 |
| Slope 0.1; half 20; weighted share 0.75; global share 0.5 | 597/1116 | 53.49% | 1.136209 | 806/1512 | 53.31% | 1.090732 |
| Slope 0.1; half 20; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136077 | 786/1512 | 51.98% | 1.090907 |
| Slope 0.1; half 20; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136026 | 782/1512 | 51.72% | 1.091165 |
| Slope 0.1; half 20; weighted share 0.8; global share 0.35 | 591/1116 | 52.96% | 1.136865 | 805/1512 | 53.24% | 1.090669 |
| Slope 0.1; half 20; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136471 | 806/1512 | 53.31% | 1.090621 |
| Slope 0.1; half 20; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136255 | 805/1512 | 53.24% | 1.090658 |
| Slope 0.1; half 20; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136123 | 787/1512 | 52.05% | 1.090840 |
| Slope 0.1; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136047 | 784/1512 | 51.85% | 1.091116 |
| Slope 0.1; half 20; weighted share 0.85; global share 0.35 | 592/1116 | 53.05% | 1.136944 | 805/1512 | 53.24% | 1.090578 |
| Slope 0.1; half 20; weighted share 0.85; global share 0.425 | 592/1116 | 53.05% | 1.136544 | 805/1512 | 53.24% | 1.090542 |
| Slope 0.1; half 20; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136308 | 807/1512 | 53.37% | 1.090589 |
| Slope 0.1; half 20; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136171 | 791/1512 | 52.31% | 1.090779 |
| Slope 0.1; half 20; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136083 | 782/1512 | 51.72% | 1.091068 |
| Slope 0.1; half 20; weighted share 0.9; global share 0.35 | 593/1116 | 53.14% | 1.137037 | 806/1512 | 53.31% | 1.090488 |
| Slope 0.1; half 20; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.136621 | 805/1512 | 53.24% | 1.090473 |
| Slope 0.1; half 20; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136370 | 807/1512 | 53.37% | 1.090533 |
| Slope 0.1; half 20; weighted share 0.9; global share 0.575 | 597/1116 | 53.49% | 1.136219 | 789/1512 | 52.18% | 1.090721 |
| Slope 0.1; half 20; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136128 | 784/1512 | 51.85% | 1.091020 |
| Slope 0.1; half 20; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137312 | 806/1512 | 53.31% | 1.090337 |
| Slope 0.1; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136789 | 805/1512 | 53.24% | 1.090346 |
| Slope 0.1; half 20; weighted share 1; global share 0.5 | 590/1116 | 52.87% | 1.136510 | 808/1512 | 53.44% | 1.090426 |
| Slope 0.1; half 20; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136316 | 788/1512 | 52.12% | 1.090626 |
| Slope 0.1; half 20; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136220 | 788/1512 | 52.12% | 1.090924 |
| Slope 0.1; half 25; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136662 | 804/1512 | 53.17% | 1.091507 |
| Slope 0.1; half 25; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136320 | 801/1512 | 52.98% | 1.091394 |
| Slope 0.1; half 25; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136168 | 795/1512 | 52.58% | 1.091332 |
| Slope 0.1; half 25; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136114 | 776/1512 | 51.32% | 1.091365 |
| Slope 0.1; half 25; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136156 | 773/1512 | 51.12% | 1.091480 |
| Slope 0.1; half 25; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136765 | 804/1512 | 53.17% | 1.091303 |
| Slope 0.1; half 25; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136422 | 804/1512 | 53.17% | 1.091188 |
| Slope 0.1; half 25; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136207 | 805/1512 | 53.24% | 1.091151 |
| Slope 0.1; half 25; weighted share 0.6; global share 0.575 | 615/1116 | 55.11% | 1.136127 | 783/1512 | 51.79% | 1.091221 |
| Slope 0.1; half 25; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136159 | 775/1512 | 51.26% | 1.091374 |
| Slope 0.1; half 25; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136832 | 805/1512 | 53.24% | 1.091210 |
| Slope 0.1; half 25; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136477 | 804/1512 | 53.17% | 1.091096 |
| Slope 0.1; half 25; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136255 | 805/1512 | 53.24% | 1.091064 |
| Slope 0.1; half 25; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136142 | 780/1512 | 51.59% | 1.091152 |
| Slope 0.1; half 25; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136169 | 777/1512 | 51.39% | 1.091322 |
| Slope 0.1; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136899 | 806/1512 | 53.31% | 1.091120 |
| Slope 0.1; half 25; weighted share 0.7; global share 0.425 | 597/1116 | 53.49% | 1.136533 | 803/1512 | 53.11% | 1.091008 |
| Slope 0.1; half 25; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136305 | 807/1512 | 53.37% | 1.090980 |
| Slope 0.1; half 25; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136166 | 785/1512 | 51.92% | 1.091086 |
| Slope 0.1; half 25; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136182 | 780/1512 | 51.59% | 1.091271 |
| Slope 0.1; half 25; weighted share 0.75; global share 0.35 | 592/1116 | 53.05% | 1.136967 | 805/1512 | 53.24% | 1.091031 |
| Slope 0.1; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136594 | 805/1512 | 53.24% | 1.090925 |
| Slope 0.1; half 25; weighted share 0.75; global share 0.5 | 597/1116 | 53.49% | 1.136358 | 806/1512 | 53.31% | 1.090903 |
| Slope 0.1; half 25; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136204 | 788/1512 | 52.12% | 1.091019 |
| Slope 0.1; half 25; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136197 | 787/1512 | 52.05% | 1.091222 |
| Slope 0.1; half 25; weighted share 0.8; global share 0.35 | 590/1116 | 52.87% | 1.137034 | 805/1512 | 53.24% | 1.090949 |
| Slope 0.1; half 25; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136656 | 806/1512 | 53.31% | 1.090851 |
| Slope 0.1; half 25; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136412 | 805/1512 | 53.24% | 1.090832 |
| Slope 0.1; half 25; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136254 | 787/1512 | 52.05% | 1.090953 |
| Slope 0.1; half 25; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136214 | 781/1512 | 51.65% | 1.091175 |
| Slope 0.1; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137114 | 805/1512 | 53.24% | 1.090870 |
| Slope 0.1; half 25; weighted share 0.85; global share 0.425 | 591/1116 | 52.96% | 1.136717 | 806/1512 | 53.31% | 1.090780 |
| Slope 0.1; half 25; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136466 | 805/1512 | 53.24% | 1.090766 |
| Slope 0.1; half 25; weighted share 0.85; global share 0.575 | 601/1116 | 53.85% | 1.136305 | 790/1512 | 52.25% | 1.090887 |
| Slope 0.1; half 25; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136237 | 780/1512 | 51.59% | 1.091129 |
| Slope 0.1; half 25; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.137214 | 805/1512 | 53.24% | 1.090792 |
| Slope 0.1; half 25; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.136778 | 805/1512 | 53.24% | 1.090709 |
| Slope 0.1; half 25; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136529 | 807/1512 | 53.37% | 1.090705 |
| Slope 0.1; half 25; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136356 | 790/1512 | 52.25% | 1.090828 |
| Slope 0.1; half 25; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136262 | 783/1512 | 51.79% | 1.091083 |
| Slope 0.1; half 25; weighted share 1; global share 0.35 | 586/1116 | 52.51% | 1.137470 | 806/1512 | 53.31% | 1.090646 |
| Slope 0.1; half 25; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136924 | 805/1512 | 53.24% | 1.090589 |
| Slope 0.1; half 25; weighted share 1; global share 0.5 | 590/1116 | 52.87% | 1.136667 | 808/1512 | 53.44% | 1.090594 |
| Slope 0.1; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136459 | 788/1512 | 52.12% | 1.090726 |
| Slope 0.1; half 25; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136332 | 787/1512 | 52.05% | 1.090993 |
| Slope 0.1; half 30; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136781 | 804/1512 | 53.17% | 1.091519 |
| Slope 0.1; half 30; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136452 | 801/1512 | 52.98% | 1.091404 |
| Slope 0.1; half 30; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136296 | 795/1512 | 52.58% | 1.091340 |
| Slope 0.1; half 30; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136215 | 776/1512 | 51.32% | 1.091371 |
| Slope 0.1; half 30; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136230 | 773/1512 | 51.12% | 1.091482 |
| Slope 0.1; half 30; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136872 | 804/1512 | 53.17% | 1.091317 |
| Slope 0.1; half 30; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136538 | 804/1512 | 53.17% | 1.091199 |
| Slope 0.1; half 30; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136342 | 805/1512 | 53.24% | 1.091160 |
| Slope 0.1; half 30; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136242 | 783/1512 | 51.79% | 1.091227 |
| Slope 0.1; half 30; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136245 | 775/1512 | 51.26% | 1.091377 |
| Slope 0.1; half 30; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136927 | 805/1512 | 53.24% | 1.091225 |
| Slope 0.1; half 30; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136581 | 804/1512 | 53.17% | 1.091108 |
| Slope 0.1; half 30; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136380 | 805/1512 | 53.24% | 1.091073 |
| Slope 0.1; half 30; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136262 | 780/1512 | 51.59% | 1.091158 |
| Slope 0.1; half 30; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136263 | 777/1512 | 51.39% | 1.091325 |
| Slope 0.1; half 30; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136983 | 806/1512 | 53.31% | 1.091136 |
| Slope 0.1; half 30; weighted share 0.7; global share 0.425 | 597/1116 | 53.49% | 1.136625 | 803/1512 | 53.11% | 1.091021 |
| Slope 0.1; half 30; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136420 | 807/1512 | 53.37% | 1.090990 |
| Slope 0.1; half 30; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136284 | 785/1512 | 51.92% | 1.091092 |
| Slope 0.1; half 30; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136281 | 780/1512 | 51.59% | 1.091274 |
| Slope 0.1; half 30; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137039 | 805/1512 | 53.24% | 1.091048 |
| Slope 0.1; half 30; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136675 | 805/1512 | 53.24% | 1.090938 |
| Slope 0.1; half 30; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136463 | 806/1512 | 53.31% | 1.090913 |
| Slope 0.1; half 30; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136317 | 788/1512 | 52.12% | 1.091026 |
| Slope 0.1; half 30; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136300 | 787/1512 | 52.05% | 1.091225 |
| Slope 0.1; half 30; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.137106 | 805/1512 | 53.24% | 1.090967 |
| Slope 0.1; half 30; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136727 | 806/1512 | 53.31% | 1.090864 |
| Slope 0.1; half 30; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136506 | 805/1512 | 53.24% | 1.090843 |
| Slope 0.1; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136362 | 787/1512 | 52.05% | 1.090960 |
| Slope 0.1; half 30; weighted share 0.8; global share 0.65 | 599/1116 | 53.67% | 1.136321 | 781/1512 | 51.65% | 1.091178 |
| Slope 0.1; half 30; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137185 | 805/1512 | 53.24% | 1.090889 |
| Slope 0.1; half 30; weighted share 0.85; global share 0.425 | 597/1116 | 53.49% | 1.136782 | 806/1512 | 53.31% | 1.090794 |
| Slope 0.1; half 30; weighted share 0.85; global share 0.5 | 602/1116 | 53.94% | 1.136554 | 805/1512 | 53.24% | 1.090777 |
| Slope 0.1; half 30; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136407 | 790/1512 | 52.25% | 1.090894 |
| Slope 0.1; half 30; weighted share 0.85; global share 0.65 | 596/1116 | 53.41% | 1.136343 | 780/1512 | 51.59% | 1.091132 |
| Slope 0.1; half 30; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137272 | 805/1512 | 53.24% | 1.090812 |
| Slope 0.1; half 30; weighted share 0.9; global share 0.425 | 595/1116 | 53.32% | 1.136841 | 805/1512 | 53.24% | 1.090724 |
| Slope 0.1; half 30; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136611 | 807/1512 | 53.37% | 1.090716 |
| Slope 0.1; half 30; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136456 | 790/1512 | 52.25% | 1.090835 |
| Slope 0.1; half 30; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136366 | 783/1512 | 51.79% | 1.091086 |
| Slope 0.1; half 30; weighted share 1; global share 0.35 | 596/1116 | 53.41% | 1.137444 | 806/1512 | 53.31% | 1.090668 |
| Slope 0.1; half 30; weighted share 1; global share 0.425 | 597/1116 | 53.49% | 1.136975 | 805/1512 | 53.24% | 1.090605 |
| Slope 0.1; half 30; weighted share 1; global share 0.5 | 596/1116 | 53.41% | 1.136737 | 808/1512 | 53.44% | 1.090607 |
| Slope 0.1; half 30; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136558 | 788/1512 | 52.12% | 1.090734 |
| Slope 0.1; half 30; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136433 | 787/1512 | 52.05% | 1.090995 |
| Slope 0.1; half 35; weighted share 0.5; global share 0.35 | 610/1116 | 54.66% | 1.136786 | 805/1512 | 53.24% | 1.091647 |
| Slope 0.1; half 35; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136461 | 804/1512 | 53.17% | 1.091523 |
| Slope 0.1; half 35; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136309 | 797/1512 | 52.71% | 1.091435 |
| Slope 0.1; half 35; weighted share 0.5; global share 0.575 | 608/1116 | 54.48% | 1.136219 | 777/1512 | 51.39% | 1.091447 |
| Slope 0.1; half 35; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136172 | 773/1512 | 51.12% | 1.091535 |
| Slope 0.1; half 35; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136871 | 803/1512 | 53.11% | 1.091462 |
| Slope 0.1; half 35; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136543 | 805/1512 | 53.24% | 1.091334 |
| Slope 0.1; half 35; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136352 | 801/1512 | 52.98% | 1.091274 |
| Slope 0.1; half 35; weighted share 0.6; global share 0.575 | 611/1116 | 54.75% | 1.136230 | 785/1512 | 51.92% | 1.091319 |
| Slope 0.1; half 35; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136175 | 776/1512 | 51.32% | 1.091439 |
| Slope 0.1; half 35; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136917 | 805/1512 | 53.24% | 1.091375 |
| Slope 0.1; half 35; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136584 | 804/1512 | 53.17% | 1.091248 |
| Slope 0.1; half 35; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136388 | 803/1512 | 53.11% | 1.091196 |
| Slope 0.1; half 35; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136236 | 782/1512 | 51.72% | 1.091257 |
| Slope 0.1; half 35; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136185 | 776/1512 | 51.32% | 1.091391 |
| Slope 0.1; half 35; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136963 | 805/1512 | 53.24% | 1.091297 |
| Slope 0.1; half 35; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136626 | 803/1512 | 53.11% | 1.091168 |
| Slope 0.1; half 35; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136424 | 805/1512 | 53.24% | 1.091120 |
| Slope 0.1; half 35; weighted share 0.7; global share 0.575 | 605/1116 | 54.21% | 1.136243 | 778/1512 | 51.46% | 1.091197 |
| Slope 0.1; half 35; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136195 | 778/1512 | 51.46% | 1.091344 |
| Slope 0.1; half 35; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137010 | 806/1512 | 53.31% | 1.091220 |
| Slope 0.1; half 35; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136667 | 804/1512 | 53.17% | 1.091092 |
| Slope 0.1; half 35; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136460 | 807/1512 | 53.37% | 1.091047 |
| Slope 0.1; half 35; weighted share 0.75; global share 0.575 | 603/1116 | 54.03% | 1.136261 | 783/1512 | 51.79% | 1.091138 |
| Slope 0.1; half 35; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136205 | 781/1512 | 51.65% | 1.091299 |
| Slope 0.1; half 35; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.137061 | 805/1512 | 53.24% | 1.091142 |
| Slope 0.1; half 35; weighted share 0.8; global share 0.425 | 600/1116 | 53.76% | 1.136711 | 805/1512 | 53.24% | 1.091021 |
| Slope 0.1; half 35; weighted share 0.8; global share 0.5 | 602/1116 | 53.94% | 1.136496 | 806/1512 | 53.31% | 1.090978 |
| Slope 0.1; half 35; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136291 | 788/1512 | 52.12% | 1.091078 |
| Slope 0.1; half 35; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136215 | 785/1512 | 51.92% | 1.091256 |
| Slope 0.1; half 35; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137125 | 805/1512 | 53.24% | 1.091073 |
| Slope 0.1; half 35; weighted share 0.85; global share 0.425 | 596/1116 | 53.41% | 1.136757 | 805/1512 | 53.24% | 1.090959 |
| Slope 0.1; half 35; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136535 | 805/1512 | 53.24% | 1.090918 |
| Slope 0.1; half 35; weighted share 0.85; global share 0.575 | 601/1116 | 53.85% | 1.136321 | 787/1512 | 52.05% | 1.091018 |
| Slope 0.1; half 35; weighted share 0.85; global share 0.65 | 598/1116 | 53.58% | 1.136225 | 782/1512 | 51.72% | 1.091214 |
| Slope 0.1; half 35; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137195 | 805/1512 | 53.24% | 1.091007 |
| Slope 0.1; half 35; weighted share 0.9; global share 0.425 | 595/1116 | 53.32% | 1.136803 | 806/1512 | 53.31% | 1.090897 |
| Slope 0.1; half 35; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136575 | 805/1512 | 53.24% | 1.090863 |
| Slope 0.1; half 35; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136356 | 789/1512 | 52.18% | 1.090959 |
| Slope 0.1; half 35; weighted share 0.9; global share 0.65 | 601/1116 | 53.85% | 1.136235 | 779/1512 | 51.52% | 1.091172 |
| Slope 0.1; half 35; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.137336 | 806/1512 | 53.31% | 1.090884 |
| Slope 0.1; half 35; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136901 | 805/1512 | 53.24% | 1.090783 |
| Slope 0.1; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136656 | 807/1512 | 53.37% | 1.090762 |
| Slope 0.1; half 35; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136427 | 789/1512 | 52.18% | 1.090859 |
| Slope 0.1; half 35; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136271 | 784/1512 | 51.85% | 1.091088 |
| Slope 0.1; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136864 | 805/1512 | 53.24% | 1.091647 |
| Slope 0.1; half 40; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136507 | 804/1512 | 53.17% | 1.091523 |
| Slope 0.1; half 40; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136362 | 797/1512 | 52.71% | 1.091435 |
| Slope 0.1; half 40; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136251 | 777/1512 | 51.39% | 1.091447 |
| Slope 0.1; half 40; weighted share 0.5; global share 0.65 | 615/1116 | 55.11% | 1.136191 | 773/1512 | 51.12% | 1.091535 |
| Slope 0.1; half 40; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136896 | 803/1512 | 53.11% | 1.091462 |
| Slope 0.1; half 40; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136554 | 805/1512 | 53.24% | 1.091334 |
| Slope 0.1; half 40; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136357 | 801/1512 | 52.98% | 1.091274 |
| Slope 0.1; half 40; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136240 | 785/1512 | 51.92% | 1.091319 |
| Slope 0.1; half 40; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136177 | 776/1512 | 51.32% | 1.091439 |
| Slope 0.1; half 40; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136922 | 805/1512 | 53.24% | 1.091375 |
| Slope 0.1; half 40; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136578 | 804/1512 | 53.17% | 1.091248 |
| Slope 0.1; half 40; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136371 | 803/1512 | 53.11% | 1.091196 |
| Slope 0.1; half 40; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136235 | 782/1512 | 51.72% | 1.091257 |
| Slope 0.1; half 40; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136184 | 776/1512 | 51.32% | 1.091391 |
| Slope 0.1; half 40; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136948 | 805/1512 | 53.24% | 1.091297 |
| Slope 0.1; half 40; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136602 | 803/1512 | 53.11% | 1.091168 |
| Slope 0.1; half 40; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136392 | 805/1512 | 53.24% | 1.091120 |
| Slope 0.1; half 40; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.136240 | 778/1512 | 51.46% | 1.091197 |
| Slope 0.1; half 40; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136194 | 778/1512 | 51.46% | 1.091344 |
| Slope 0.1; half 40; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136976 | 806/1512 | 53.31% | 1.091220 |
| Slope 0.1; half 40; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136626 | 804/1512 | 53.17% | 1.091092 |
| Slope 0.1; half 40; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136246 | 783/1512 | 51.79% | 1.091138 |
| Slope 0.1; half 40; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136203 | 781/1512 | 51.65% | 1.091299 |
| Slope 0.1; half 40; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.137009 | 805/1512 | 53.24% | 1.091142 |
| Slope 0.1; half 40; weighted share 0.8; global share 0.425 | 607/1116 | 54.39% | 1.136665 | 805/1512 | 53.24% | 1.091021 |
| Slope 0.1; half 40; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136456 | 806/1512 | 53.31% | 1.090978 |
| Slope 0.1; half 40; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136261 | 788/1512 | 52.12% | 1.091078 |
| Slope 0.1; half 40; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136213 | 785/1512 | 51.92% | 1.091256 |
| Slope 0.1; half 40; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.137057 | 805/1512 | 53.24% | 1.091073 |
| Slope 0.1; half 40; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136708 | 805/1512 | 53.24% | 1.090959 |
| Slope 0.1; half 40; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136492 | 805/1512 | 53.24% | 1.090918 |
| Slope 0.1; half 40; weighted share 0.85; global share 0.575 | 610/1116 | 54.66% | 1.136285 | 787/1512 | 52.05% | 1.091018 |
| Slope 0.1; half 40; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136223 | 782/1512 | 51.72% | 1.091214 |
| Slope 0.1; half 40; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137108 | 805/1512 | 53.24% | 1.091007 |
| Slope 0.1; half 40; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136751 | 806/1512 | 53.31% | 1.090897 |
| Slope 0.1; half 40; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136530 | 805/1512 | 53.24% | 1.090863 |
| Slope 0.1; half 40; weighted share 0.9; global share 0.575 | 606/1116 | 54.30% | 1.136317 | 789/1512 | 52.18% | 1.090959 |
| Slope 0.1; half 40; weighted share 0.9; global share 0.65 | 611/1116 | 54.75% | 1.136234 | 779/1512 | 51.52% | 1.091172 |
| Slope 0.1; half 40; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137239 | 806/1512 | 53.31% | 1.090884 |
| Slope 0.1; half 40; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136837 | 805/1512 | 53.24% | 1.090783 |
| Slope 0.1; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136605 | 807/1512 | 53.37% | 1.090762 |
| Slope 0.1; half 40; weighted share 1; global share 0.575 | 600/1116 | 53.76% | 1.136384 | 789/1512 | 52.18% | 1.090859 |
| Slope 0.1; half 40; weighted share 1; global share 0.65 | 604/1116 | 54.12% | 1.136257 | 784/1512 | 51.85% | 1.091088 |
| Slope 0.1; half 45; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136639 | 787/1512 | 52.05% | 1.092657 |
| Slope 0.1; half 45; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136387 | 786/1512 | 51.98% | 1.092410 |
| Slope 0.1; half 45; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136307 | 788/1512 | 52.12% | 1.092205 |
| Slope 0.1; half 45; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136235 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 45; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136198 | 772/1512 | 51.06% | 1.092068 |
| Slope 0.1; half 45; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136576 | 787/1512 | 52.05% | 1.092637 |
| Slope 0.1; half 45; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136342 | 786/1512 | 51.98% | 1.092397 |
| Slope 0.1; half 45; weighted share 0.6; global share 0.5 | 615/1116 | 55.11% | 1.136268 | 788/1512 | 52.12% | 1.092196 |
| Slope 0.1; half 45; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136202 | 771/1512 | 50.99% | 1.092091 |
| Slope 0.1; half 45; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136183 | 772/1512 | 51.06% | 1.092075 |
| Slope 0.1; half 45; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136556 | 787/1512 | 52.05% | 1.092627 |
| Slope 0.1; half 45; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136321 | 786/1512 | 51.98% | 1.092390 |
| Slope 0.1; half 45; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136249 | 788/1512 | 52.12% | 1.092191 |
| Slope 0.1; half 45; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136185 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 45; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136183 | 772/1512 | 51.06% | 1.092078 |
| Slope 0.1; half 45; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136535 | 787/1512 | 52.05% | 1.092618 |
| Slope 0.1; half 45; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136304 | 786/1512 | 51.98% | 1.092384 |
| Slope 0.1; half 45; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136229 | 788/1512 | 52.12% | 1.092187 |
| Slope 0.1; half 45; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136179 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 45; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136184 | 772/1512 | 51.06% | 1.092081 |
| Slope 0.1; half 45; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136515 | 787/1512 | 52.05% | 1.092610 |
| Slope 0.1; half 45; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136286 | 786/1512 | 51.98% | 1.092377 |
| Slope 0.1; half 45; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136219 | 788/1512 | 52.12% | 1.092182 |
| Slope 0.1; half 45; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136173 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 45; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136185 | 772/1512 | 51.06% | 1.092085 |
| Slope 0.1; half 45; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136501 | 787/1512 | 52.05% | 1.092603 |
| Slope 0.1; half 45; weighted share 0.8; global share 0.425 | 607/1116 | 54.39% | 1.136283 | 786/1512 | 51.98% | 1.092371 |
| Slope 0.1; half 45; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.136212 | 788/1512 | 52.12% | 1.092177 |
| Slope 0.1; half 45; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136168 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 45; weighted share 0.8; global share 0.65 | 611/1116 | 54.75% | 1.136186 | 772/1512 | 51.06% | 1.092088 |
| Slope 0.1; half 45; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136502 | 787/1512 | 52.05% | 1.092596 |
| Slope 0.1; half 45; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136284 | 786/1512 | 51.98% | 1.092364 |
| Slope 0.1; half 45; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136209 | 788/1512 | 52.12% | 1.092174 |
| Slope 0.1; half 45; weighted share 0.85; global share 0.575 | 611/1116 | 54.75% | 1.136162 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 45; weighted share 0.85; global share 0.65 | 611/1116 | 54.75% | 1.136187 | 772/1512 | 51.06% | 1.092091 |
| Slope 0.1; half 45; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136503 | 787/1512 | 52.05% | 1.092588 |
| Slope 0.1; half 45; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136286 | 786/1512 | 51.98% | 1.092358 |
| Slope 0.1; half 45; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136206 | 788/1512 | 52.12% | 1.092171 |
| Slope 0.1; half 45; weighted share 0.9; global share 0.575 | 607/1116 | 54.39% | 1.136160 | 771/1512 | 50.99% | 1.092088 |
| Slope 0.1; half 45; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136187 | 772/1512 | 51.06% | 1.092095 |
| Slope 0.1; half 45; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 787/1512 | 52.05% | 1.092574 |
| Slope 0.1; half 45; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136289 | 786/1512 | 51.98% | 1.092345 |
| Slope 0.1; half 45; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136204 | 788/1512 | 52.12% | 1.092169 |
| Slope 0.1; half 45; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136159 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 45; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136192 | 772/1512 | 51.06% | 1.092103 |
| Slope 0.1; half 50; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136639 | 787/1512 | 52.05% | 1.092657 |
| Slope 0.1; half 50; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136387 | 786/1512 | 51.98% | 1.092410 |
| Slope 0.1; half 50; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136307 | 788/1512 | 52.12% | 1.092205 |
| Slope 0.1; half 50; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136235 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 50; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136198 | 772/1512 | 51.06% | 1.092068 |
| Slope 0.1; half 50; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136576 | 787/1512 | 52.05% | 1.092637 |
| Slope 0.1; half 50; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136342 | 786/1512 | 51.98% | 1.092397 |
| Slope 0.1; half 50; weighted share 0.6; global share 0.5 | 615/1116 | 55.11% | 1.136268 | 788/1512 | 52.12% | 1.092196 |
| Slope 0.1; half 50; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136202 | 771/1512 | 50.99% | 1.092091 |
| Slope 0.1; half 50; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136183 | 772/1512 | 51.06% | 1.092075 |
| Slope 0.1; half 50; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136556 | 787/1512 | 52.05% | 1.092627 |
| Slope 0.1; half 50; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136321 | 786/1512 | 51.98% | 1.092390 |
| Slope 0.1; half 50; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136249 | 788/1512 | 52.12% | 1.092191 |
| Slope 0.1; half 50; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136185 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 50; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136183 | 772/1512 | 51.06% | 1.092078 |
| Slope 0.1; half 50; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136535 | 787/1512 | 52.05% | 1.092618 |
| Slope 0.1; half 50; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136304 | 786/1512 | 51.98% | 1.092384 |
| Slope 0.1; half 50; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136229 | 788/1512 | 52.12% | 1.092187 |
| Slope 0.1; half 50; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136179 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 50; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136184 | 772/1512 | 51.06% | 1.092081 |
| Slope 0.1; half 50; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136515 | 787/1512 | 52.05% | 1.092610 |
| Slope 0.1; half 50; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136286 | 786/1512 | 51.98% | 1.092377 |
| Slope 0.1; half 50; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136219 | 788/1512 | 52.12% | 1.092182 |
| Slope 0.1; half 50; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136173 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 50; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136185 | 772/1512 | 51.06% | 1.092085 |
| Slope 0.1; half 50; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136501 | 787/1512 | 52.05% | 1.092603 |
| Slope 0.1; half 50; weighted share 0.8; global share 0.425 | 607/1116 | 54.39% | 1.136283 | 786/1512 | 51.98% | 1.092371 |
| Slope 0.1; half 50; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.136212 | 788/1512 | 52.12% | 1.092177 |
| Slope 0.1; half 50; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136168 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 50; weighted share 0.8; global share 0.65 | 611/1116 | 54.75% | 1.136186 | 772/1512 | 51.06% | 1.092088 |
| Slope 0.1; half 50; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136502 | 787/1512 | 52.05% | 1.092596 |
| Slope 0.1; half 50; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136284 | 786/1512 | 51.98% | 1.092364 |
| Slope 0.1; half 50; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136209 | 788/1512 | 52.12% | 1.092174 |
| Slope 0.1; half 50; weighted share 0.85; global share 0.575 | 611/1116 | 54.75% | 1.136162 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 50; weighted share 0.85; global share 0.65 | 611/1116 | 54.75% | 1.136187 | 772/1512 | 51.06% | 1.092091 |
| Slope 0.1; half 50; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136503 | 787/1512 | 52.05% | 1.092588 |
| Slope 0.1; half 50; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136286 | 786/1512 | 51.98% | 1.092358 |
| Slope 0.1; half 50; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136206 | 788/1512 | 52.12% | 1.092171 |
| Slope 0.1; half 50; weighted share 0.9; global share 0.575 | 607/1116 | 54.39% | 1.136160 | 771/1512 | 50.99% | 1.092088 |
| Slope 0.1; half 50; weighted share 0.9; global share 0.65 | 612/1116 | 54.84% | 1.136187 | 772/1512 | 51.06% | 1.092095 |
| Slope 0.1; half 50; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 787/1512 | 52.05% | 1.092574 |
| Slope 0.1; half 50; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136289 | 786/1512 | 51.98% | 1.092345 |
| Slope 0.1; half 50; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136204 | 788/1512 | 52.12% | 1.092169 |
| Slope 0.1; half 50; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136159 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 50; weighted share 1; global share 0.65 | 605/1116 | 54.21% | 1.136192 | 772/1512 | 51.06% | 1.092103 |
| Slope 0.1; half 60; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136582 | 787/1512 | 52.05% | 1.092657 |
| Slope 0.1; half 60; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136327 | 786/1512 | 51.98% | 1.092410 |
| Slope 0.1; half 60; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136249 | 788/1512 | 52.12% | 1.092205 |
| Slope 0.1; half 60; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136185 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 60; weighted share 0.5; global share 0.65 | 614/1116 | 55.02% | 1.136153 | 772/1512 | 51.06% | 1.092068 |
| Slope 0.1; half 60; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136509 | 787/1512 | 52.05% | 1.092637 |
| Slope 0.1; half 60; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136269 | 786/1512 | 51.98% | 1.092397 |
| Slope 0.1; half 60; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136198 | 788/1512 | 52.12% | 1.092196 |
| Slope 0.1; half 60; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136142 | 771/1512 | 50.99% | 1.092091 |
| Slope 0.1; half 60; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136128 | 772/1512 | 51.06% | 1.092075 |
| Slope 0.1; half 60; weighted share 0.65; global share 0.35 | 609/1116 | 54.57% | 1.136482 | 787/1512 | 52.05% | 1.092627 |
| Slope 0.1; half 60; weighted share 0.65; global share 0.425 | 611/1116 | 54.75% | 1.136242 | 786/1512 | 51.98% | 1.092390 |
| Slope 0.1; half 60; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136173 | 788/1512 | 52.12% | 1.092191 |
| Slope 0.1; half 60; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136120 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 60; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136123 | 772/1512 | 51.06% | 1.092078 |
| Slope 0.1; half 60; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136456 | 787/1512 | 52.05% | 1.092618 |
| Slope 0.1; half 60; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136217 | 786/1512 | 51.98% | 1.092384 |
| Slope 0.1; half 60; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136147 | 788/1512 | 52.12% | 1.092187 |
| Slope 0.1; half 60; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136109 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 60; weighted share 0.7; global share 0.65 | 612/1116 | 54.84% | 1.136118 | 772/1512 | 51.06% | 1.092081 |
| Slope 0.1; half 60; weighted share 0.75; global share 0.35 | 609/1116 | 54.57% | 1.136430 | 787/1512 | 52.05% | 1.092610 |
| Slope 0.1; half 60; weighted share 0.75; global share 0.425 | 610/1116 | 54.66% | 1.136193 | 786/1512 | 51.98% | 1.092377 |
| Slope 0.1; half 60; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136131 | 788/1512 | 52.12% | 1.092182 |
| Slope 0.1; half 60; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136099 | 771/1512 | 50.99% | 1.092090 |
| Slope 0.1; half 60; weighted share 0.75; global share 0.65 | 612/1116 | 54.84% | 1.136113 | 772/1512 | 51.06% | 1.092085 |
| Slope 0.1; half 60; weighted share 0.8; global share 0.35 | 604/1116 | 54.12% | 1.136411 | 787/1512 | 52.05% | 1.092603 |
| Slope 0.1; half 60; weighted share 0.8; global share 0.425 | 607/1116 | 54.39% | 1.136182 | 786/1512 | 51.98% | 1.092371 |
| Slope 0.1; half 60; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136118 | 788/1512 | 52.12% | 1.092177 |
| Slope 0.1; half 60; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136088 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 60; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136107 | 772/1512 | 51.06% | 1.092088 |
| Slope 0.1; half 60; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136406 | 787/1512 | 52.05% | 1.092596 |
| Slope 0.1; half 60; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136177 | 786/1512 | 51.98% | 1.092364 |
| Slope 0.1; half 60; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136109 | 788/1512 | 52.12% | 1.092174 |
| Slope 0.1; half 60; weighted share 0.85; global share 0.575 | 611/1116 | 54.75% | 1.136077 | 771/1512 | 50.99% | 1.092089 |
| Slope 0.1; half 60; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136102 | 772/1512 | 51.06% | 1.092091 |
| Slope 0.1; half 60; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.136401 | 787/1512 | 52.05% | 1.092588 |
| Slope 0.1; half 60; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136172 | 786/1512 | 51.98% | 1.092358 |
| Slope 0.1; half 60; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136100 | 788/1512 | 52.12% | 1.092171 |
| Slope 0.1; half 60; weighted share 0.9; global share 0.575 | 607/1116 | 54.39% | 1.136069 | 771/1512 | 50.99% | 1.092088 |
| Slope 0.1; half 60; weighted share 0.9; global share 0.65 | 610/1116 | 54.66% | 1.136097 | 772/1512 | 51.06% | 1.092095 |
| Slope 0.1; half 60; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136392 | 787/1512 | 52.05% | 1.092574 |
| Slope 0.1; half 60; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136162 | 786/1512 | 51.98% | 1.092345 |
| Slope 0.1; half 60; weighted share 1; global share 0.5 | 598/1116 | 53.58% | 1.136086 | 788/1512 | 52.12% | 1.092169 |
| Slope 0.1; half 60; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136054 | 771/1512 | 50.99% | 1.092093 |
| Slope 0.1; half 60; weighted share 1; global share 0.65 | 604/1116 | 54.12% | 1.136090 | 772/1512 | 51.06% | 1.092103 |
| Slope 0.1; half 80; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136242 | 787/1512 | 52.05% | 1.092729 |
| Slope 0.1; half 80; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136033 | 786/1512 | 51.98% | 1.092471 |
| Slope 0.1; half 80; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.135993 | 788/1512 | 52.12% | 1.092253 |
| Slope 0.1; half 80; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.135968 | 771/1512 | 50.99% | 1.092127 |
| Slope 0.1; half 80; weighted share 0.5; global share 0.65 | 608/1116 | 54.48% | 1.135992 | 772/1512 | 51.06% | 1.092088 |
| Slope 0.1; half 80; weighted share 0.6; global share 0.35 | 613/1116 | 54.93% | 1.136083 | 787/1512 | 52.05% | 1.092723 |
| Slope 0.1; half 80; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.135916 | 786/1512 | 51.98% | 1.092470 |
| Slope 0.1; half 80; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.135892 | 788/1512 | 52.12% | 1.092252 |
| Slope 0.1; half 80; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.135882 | 771/1512 | 50.99% | 1.092131 |
| Slope 0.1; half 80; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.135931 | 772/1512 | 51.06% | 1.092098 |
| Slope 0.1; half 80; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136014 | 787/1512 | 52.05% | 1.092721 |
| Slope 0.1; half 80; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.135858 | 786/1512 | 51.98% | 1.092470 |
| Slope 0.1; half 80; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.135841 | 788/1512 | 52.12% | 1.092252 |
| Slope 0.1; half 80; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.135839 | 771/1512 | 50.99% | 1.092134 |
| Slope 0.1; half 80; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.135907 | 772/1512 | 51.06% | 1.092103 |
| Slope 0.1; half 80; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.135947 | 787/1512 | 52.05% | 1.092718 |
| Slope 0.1; half 80; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.135800 | 786/1512 | 51.98% | 1.092469 |
| Slope 0.1; half 80; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.135790 | 788/1512 | 52.12% | 1.092252 |
| Slope 0.1; half 80; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.135806 | 771/1512 | 50.99% | 1.092137 |
| Slope 0.1; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135883 | 772/1512 | 51.06% | 1.092108 |
| Slope 0.1; half 80; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.135880 | 787/1512 | 52.05% | 1.092717 |
| Slope 0.1; half 80; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.135741 | 786/1512 | 51.98% | 1.092469 |
| Slope 0.1; half 80; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.135748 | 788/1512 | 52.12% | 1.092252 |
| Slope 0.1; half 80; weighted share 0.75; global share 0.575 | 614/1116 | 55.02% | 1.135773 | 771/1512 | 50.99% | 1.092140 |
| Slope 0.1; half 80; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.135859 | 772/1512 | 51.06% | 1.092113 |
| Slope 0.1; half 80; weighted share 0.8; global share 0.35 | 612/1116 | 54.84% | 1.135819 | 787/1512 | 52.05% | 1.092717 |
| Slope 0.1; half 80; weighted share 0.8; global share 0.425 | 614/1116 | 55.02% | 1.135697 | 786/1512 | 51.98% | 1.092469 |
| Slope 0.1; half 80; weighted share 0.8; global share 0.5 | 613/1116 | 54.93% | 1.135710 | 788/1512 | 52.12% | 1.092251 |
| Slope 0.1; half 80; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.135741 | 771/1512 | 50.99% | 1.092143 |
| Slope 0.1; half 80; weighted share 0.8; global share 0.65 | 607/1116 | 54.39% | 1.135835 | 772/1512 | 51.06% | 1.092118 |
| Slope 0.1; half 80; weighted share 0.85; global share 0.35 | 612/1116 | 54.84% | 1.135775 | 787/1512 | 52.05% | 1.092716 |
| Slope 0.1; half 80; weighted share 0.85; global share 0.425 | 612/1116 | 54.84% | 1.135658 | 786/1512 | 51.98% | 1.092468 |
| Slope 0.1; half 80; weighted share 0.85; global share 0.5 | 612/1116 | 54.84% | 1.135675 | 788/1512 | 52.12% | 1.092253 |
| Slope 0.1; half 80; weighted share 0.85; global share 0.575 | 612/1116 | 54.84% | 1.135709 | 771/1512 | 50.99% | 1.092146 |
| Slope 0.1; half 80; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.135810 | 772/1512 | 51.06% | 1.092123 |
| Slope 0.1; half 80; weighted share 0.9; global share 0.35 | 612/1116 | 54.84% | 1.135731 | 787/1512 | 52.05% | 1.092716 |
| Slope 0.1; half 80; weighted share 0.9; global share 0.425 | 613/1116 | 54.93% | 1.135618 | 786/1512 | 51.98% | 1.092468 |
| Slope 0.1; half 80; weighted share 0.9; global share 0.5 | 611/1116 | 54.75% | 1.135641 | 788/1512 | 52.12% | 1.092254 |
| Slope 0.1; half 80; weighted share 0.9; global share 0.575 | 612/1116 | 54.84% | 1.135678 | 771/1512 | 50.99% | 1.092149 |
| Slope 0.1; half 80; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.135786 | 772/1512 | 51.06% | 1.092128 |
| Slope 0.1; half 80; weighted share 1; global share 0.35 | 612/1116 | 54.84% | 1.135644 | 787/1512 | 52.05% | 1.092715 |
| Slope 0.1; half 80; weighted share 1; global share 0.425 | 614/1116 | 55.02% | 1.135540 | 786/1512 | 51.98% | 1.092467 |
| Slope 0.1; half 80; weighted share 1; global share 0.5 | 611/1116 | 54.75% | 1.135573 | 788/1512 | 52.12% | 1.092261 |
| Slope 0.1; half 80; weighted share 1; global share 0.575 | 611/1116 | 54.75% | 1.135620 | 771/1512 | 50.99% | 1.092161 |
| Slope 0.1; half 80; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.135741 | 772/1512 | 51.06% | 1.092140 |
| Slope 0.105; half 15; weighted share 0.5; global share 0.35 | 597/1116 | 53.49% | 1.136894 | 802/1512 | 53.04% | 1.091376 |
| Slope 0.105; half 15; weighted share 0.5; global share 0.425 | 599/1116 | 53.67% | 1.136583 | 805/1512 | 53.24% | 1.091270 |
| Slope 0.105; half 15; weighted share 0.5; global share 0.5 | 600/1116 | 53.76% | 1.136363 | 799/1512 | 52.84% | 1.091244 |
| Slope 0.105; half 15; weighted share 0.5; global share 0.575 | 600/1116 | 53.76% | 1.136200 | 785/1512 | 51.92% | 1.091332 |
| Slope 0.105; half 15; weighted share 0.5; global share 0.65 | 599/1116 | 53.67% | 1.136204 | 774/1512 | 51.19% | 1.091497 |
| Slope 0.105; half 15; weighted share 0.6; global share 0.35 | 596/1116 | 53.41% | 1.137160 | 804/1512 | 53.17% | 1.091163 |
| Slope 0.105; half 15; weighted share 0.6; global share 0.425 | 593/1116 | 53.14% | 1.136771 | 803/1512 | 53.11% | 1.091071 |
| Slope 0.105; half 15; weighted share 0.6; global share 0.5 | 595/1116 | 53.32% | 1.136525 | 804/1512 | 53.17% | 1.091059 |
| Slope 0.105; half 15; weighted share 0.6; global share 0.575 | 599/1116 | 53.67% | 1.136328 | 778/1512 | 51.46% | 1.091198 |
| Slope 0.105; half 15; weighted share 0.6; global share 0.65 | 599/1116 | 53.67% | 1.136245 | 777/1512 | 51.39% | 1.091408 |
| Slope 0.105; half 15; weighted share 0.65; global share 0.35 | 598/1116 | 53.58% | 1.137305 | 805/1512 | 53.24% | 1.091065 |
| Slope 0.105; half 15; weighted share 0.65; global share 0.425 | 594/1116 | 53.23% | 1.136891 | 804/1512 | 53.17% | 1.090984 |
| Slope 0.105; half 15; weighted share 0.65; global share 0.5 | 591/1116 | 52.96% | 1.136609 | 806/1512 | 53.31% | 1.090982 |
| Slope 0.105; half 15; weighted share 0.65; global share 0.575 | 600/1116 | 53.76% | 1.136408 | 785/1512 | 51.92% | 1.091133 |
| Slope 0.105; half 15; weighted share 0.65; global share 0.65 | 599/1116 | 53.67% | 1.136293 | 784/1512 | 51.85% | 1.091367 |
| Slope 0.105; half 15; weighted share 0.7; global share 0.35 | 589/1116 | 52.78% | 1.137450 | 804/1512 | 53.17% | 1.090979 |
| Slope 0.105; half 15; weighted share 0.7; global share 0.425 | 594/1116 | 53.23% | 1.137019 | 805/1512 | 53.24% | 1.090905 |
| Slope 0.105; half 15; weighted share 0.7; global share 0.5 | 592/1116 | 53.05% | 1.136696 | 805/1512 | 53.24% | 1.090914 |
| Slope 0.105; half 15; weighted share 0.7; global share 0.575 | 598/1116 | 53.58% | 1.136492 | 786/1512 | 51.98% | 1.091072 |
| Slope 0.105; half 15; weighted share 0.7; global share 0.65 | 596/1116 | 53.41% | 1.136354 | 780/1512 | 51.59% | 1.091325 |
| Slope 0.105; half 15; weighted share 0.75; global share 0.35 | 585/1116 | 52.42% | 1.137597 | 804/1512 | 53.17% | 1.090905 |
| Slope 0.105; half 15; weighted share 0.75; global share 0.425 | 592/1116 | 53.05% | 1.137148 | 806/1512 | 53.31% | 1.090836 |
| Slope 0.105; half 15; weighted share 0.75; global share 0.5 | 594/1116 | 53.23% | 1.136789 | 804/1512 | 53.17% | 1.090852 |
| Slope 0.105; half 15; weighted share 0.75; global share 0.575 | 595/1116 | 53.32% | 1.136576 | 788/1512 | 52.12% | 1.091018 |
| Slope 0.105; half 15; weighted share 0.75; global share 0.65 | 597/1116 | 53.49% | 1.136421 | 781/1512 | 51.65% | 1.091283 |
| Slope 0.105; half 15; weighted share 0.8; global share 0.35 | 583/1116 | 52.24% | 1.137754 | 804/1512 | 53.17% | 1.090832 |
| Slope 0.105; half 15; weighted share 0.8; global share 0.425 | 584/1116 | 52.33% | 1.137276 | 806/1512 | 53.31% | 1.090774 |
| Slope 0.105; half 15; weighted share 0.8; global share 0.5 | 596/1116 | 53.41% | 1.136906 | 805/1512 | 53.24% | 1.090795 |
| Slope 0.105; half 15; weighted share 0.8; global share 0.575 | 596/1116 | 53.41% | 1.136661 | 790/1512 | 52.25% | 1.090970 |
| Slope 0.105; half 15; weighted share 0.8; global share 0.65 | 595/1116 | 53.32% | 1.136493 | 779/1512 | 51.52% | 1.091244 |
| Slope 0.105; half 15; weighted share 0.85; global share 0.35 | 586/1116 | 52.51% | 1.137936 | 805/1512 | 53.24% | 1.090768 |
| Slope 0.105; half 15; weighted share 0.85; global share 0.425 | 585/1116 | 52.42% | 1.137413 | 805/1512 | 53.24% | 1.090724 |
| Slope 0.105; half 15; weighted share 0.85; global share 0.5 | 593/1116 | 53.14% | 1.137028 | 806/1512 | 53.31% | 1.090754 |
| Slope 0.105; half 15; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136751 | 789/1512 | 52.18% | 1.090928 |
| Slope 0.105; half 15; weighted share 0.85; global share 0.65 | 592/1116 | 53.05% | 1.136569 | 784/1512 | 51.85% | 1.091205 |
| Slope 0.105; half 15; weighted share 0.9; global share 0.35 | 584/1116 | 52.33% | 1.138135 | 805/1512 | 53.24% | 1.090707 |
| Slope 0.105; half 15; weighted share 0.9; global share 0.425 | 587/1116 | 52.60% | 1.137553 | 805/1512 | 53.24% | 1.090678 |
| Slope 0.105; half 15; weighted share 0.9; global share 0.5 | 586/1116 | 52.51% | 1.137162 | 807/1512 | 53.37% | 1.090717 |
| Slope 0.105; half 15; weighted share 0.9; global share 0.575 | 597/1116 | 53.49% | 1.136843 | 789/1512 | 52.18% | 1.090895 |
| Slope 0.105; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136646 | 785/1512 | 51.92% | 1.091168 |
| Slope 0.105; half 15; weighted share 1; global share 0.35 | 584/1116 | 52.33% | 1.138597 | 805/1512 | 53.24% | 1.090654 |
| Slope 0.105; half 15; weighted share 1; global share 0.425 | 587/1116 | 52.60% | 1.137898 | 806/1512 | 53.31% | 1.090609 |
| Slope 0.105; half 15; weighted share 1; global share 0.5 | 585/1116 | 52.42% | 1.137444 | 806/1512 | 53.31% | 1.090662 |
| Slope 0.105; half 15; weighted share 1; global share 0.575 | 590/1116 | 52.87% | 1.137061 | 790/1512 | 52.25% | 1.090836 |
| Slope 0.105; half 15; weighted share 1; global share 0.65 | 594/1116 | 53.23% | 1.136800 | 789/1512 | 52.18% | 1.091097 |
| Slope 0.105; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136475 | 803/1512 | 53.11% | 1.091325 |
| Slope 0.105; half 20; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136172 | 802/1512 | 53.04% | 1.091247 |
| Slope 0.105; half 20; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136002 | 794/1512 | 52.51% | 1.091217 |
| Slope 0.105; half 20; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.135938 | 780/1512 | 51.59% | 1.091294 |
| Slope 0.105; half 20; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136006 | 770/1512 | 50.93% | 1.091455 |
| Slope 0.105; half 20; weighted share 0.6; global share 0.35 | 604/1116 | 54.12% | 1.136564 | 804/1512 | 53.17% | 1.091091 |
| Slope 0.105; half 20; weighted share 0.6; global share 0.425 | 605/1116 | 54.21% | 1.136256 | 804/1512 | 53.17% | 1.091017 |
| Slope 0.105; half 20; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136063 | 802/1512 | 53.04% | 1.091015 |
| Slope 0.105; half 20; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.135941 | 782/1512 | 51.72% | 1.091141 |
| Slope 0.105; half 20; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136002 | 776/1512 | 51.32% | 1.091348 |
| Slope 0.105; half 20; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136620 | 804/1512 | 53.17% | 1.090986 |
| Slope 0.105; half 20; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136302 | 803/1512 | 53.11% | 1.090917 |
| Slope 0.105; half 20; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136105 | 803/1512 | 53.11% | 1.090920 |
| Slope 0.105; half 20; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.135975 | 779/1512 | 51.52% | 1.091069 |
| Slope 0.105; half 20; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136002 | 778/1512 | 51.46% | 1.091294 |
| Slope 0.105; half 20; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136696 | 805/1512 | 53.24% | 1.090880 |
| Slope 0.105; half 20; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136350 | 804/1512 | 53.17% | 1.090817 |
| Slope 0.105; half 20; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136150 | 806/1512 | 53.31% | 1.090833 |
| Slope 0.105; half 20; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136018 | 785/1512 | 51.92% | 1.090999 |
| Slope 0.105; half 20; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136004 | 784/1512 | 51.85% | 1.091242 |
| Slope 0.105; half 20; weighted share 0.75; global share 0.35 | 591/1116 | 52.96% | 1.136775 | 804/1512 | 53.17% | 1.090783 |
| Slope 0.105; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136402 | 805/1512 | 53.24% | 1.090725 |
| Slope 0.105; half 20; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136196 | 805/1512 | 53.24% | 1.090753 |
| Slope 0.105; half 20; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136062 | 786/1512 | 51.98% | 1.090932 |
| Slope 0.105; half 20; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136013 | 778/1512 | 51.46% | 1.091191 |
| Slope 0.105; half 20; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.136855 | 804/1512 | 53.17% | 1.090692 |
| Slope 0.105; half 20; weighted share 0.8; global share 0.425 | 599/1116 | 53.67% | 1.136459 | 806/1512 | 53.31% | 1.090642 |
| Slope 0.105; half 20; weighted share 0.8; global share 0.5 | 601/1116 | 53.85% | 1.136241 | 804/1512 | 53.17% | 1.090680 |
| Slope 0.105; half 20; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136108 | 788/1512 | 52.12% | 1.090866 |
| Slope 0.105; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136032 | 781/1512 | 51.65% | 1.091142 |
| Slope 0.105; half 20; weighted share 0.85; global share 0.35 | 592/1116 | 53.05% | 1.136934 | 804/1512 | 53.17% | 1.090601 |
| Slope 0.105; half 20; weighted share 0.85; global share 0.425 | 592/1116 | 53.05% | 1.136532 | 806/1512 | 53.31% | 1.090564 |
| Slope 0.105; half 20; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136295 | 805/1512 | 53.24% | 1.090612 |
| Slope 0.105; half 20; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136156 | 790/1512 | 52.25% | 1.090803 |
| Slope 0.105; half 20; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136075 | 778/1512 | 51.46% | 1.091094 |
| Slope 0.105; half 20; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.137031 | 804/1512 | 53.17% | 1.090511 |
| Slope 0.105; half 20; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.136609 | 805/1512 | 53.24% | 1.090495 |
| Slope 0.105; half 20; weighted share 0.9; global share 0.5 | 595/1116 | 53.32% | 1.136356 | 806/1512 | 53.31% | 1.090553 |
| Slope 0.105; half 20; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136204 | 789/1512 | 52.18% | 1.090745 |
| Slope 0.105; half 20; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136119 | 783/1512 | 51.79% | 1.091046 |
| Slope 0.105; half 20; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137303 | 805/1512 | 53.24% | 1.090361 |
| Slope 0.105; half 20; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136781 | 805/1512 | 53.24% | 1.090370 |
| Slope 0.105; half 20; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136494 | 807/1512 | 53.37% | 1.090447 |
| Slope 0.105; half 20; weighted share 1; global share 0.575 | 595/1116 | 53.32% | 1.136301 | 788/1512 | 52.12% | 1.090650 |
| Slope 0.105; half 20; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136211 | 786/1512 | 51.98% | 1.090950 |
| Slope 0.105; half 25; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136660 | 803/1512 | 53.11% | 1.091532 |
| Slope 0.105; half 25; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136315 | 801/1512 | 52.98% | 1.091418 |
| Slope 0.105; half 25; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136157 | 798/1512 | 52.78% | 1.091353 |
| Slope 0.105; half 25; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136104 | 778/1512 | 51.46% | 1.091386 |
| Slope 0.105; half 25; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136148 | 770/1512 | 50.93% | 1.091503 |
| Slope 0.105; half 25; weighted share 0.6; global share 0.35 | 604/1116 | 54.12% | 1.136763 | 802/1512 | 53.04% | 1.091328 |
| Slope 0.105; half 25; weighted share 0.6; global share 0.425 | 605/1116 | 54.21% | 1.136416 | 805/1512 | 53.24% | 1.091211 |
| Slope 0.105; half 25; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136199 | 804/1512 | 53.17% | 1.091171 |
| Slope 0.105; half 25; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.136117 | 782/1512 | 51.72% | 1.091242 |
| Slope 0.105; half 25; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136148 | 773/1512 | 51.12% | 1.091398 |
| Slope 0.105; half 25; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136830 | 804/1512 | 53.17% | 1.091233 |
| Slope 0.105; half 25; weighted share 0.65; global share 0.425 | 600/1116 | 53.76% | 1.136471 | 804/1512 | 53.17% | 1.091119 |
| Slope 0.105; half 25; weighted share 0.65; global share 0.5 | 605/1116 | 54.21% | 1.136247 | 803/1512 | 53.11% | 1.091083 |
| Slope 0.105; half 25; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136130 | 778/1512 | 51.46% | 1.091173 |
| Slope 0.105; half 25; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136158 | 774/1512 | 51.19% | 1.091345 |
| Slope 0.105; half 25; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136898 | 805/1512 | 53.24% | 1.091143 |
| Slope 0.105; half 25; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136529 | 803/1512 | 53.11% | 1.091031 |
| Slope 0.105; half 25; weighted share 0.7; global share 0.5 | 599/1116 | 53.67% | 1.136297 | 806/1512 | 53.31% | 1.090999 |
| Slope 0.105; half 25; weighted share 0.7; global share 0.575 | 606/1116 | 54.30% | 1.136155 | 785/1512 | 51.92% | 1.091107 |
| Slope 0.105; half 25; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136171 | 778/1512 | 51.46% | 1.091294 |
| Slope 0.105; half 25; weighted share 0.75; global share 0.35 | 591/1116 | 52.96% | 1.136965 | 805/1512 | 53.24% | 1.091053 |
| Slope 0.105; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136590 | 805/1512 | 53.24% | 1.090944 |
| Slope 0.105; half 25; weighted share 0.75; global share 0.5 | 598/1116 | 53.58% | 1.136350 | 805/1512 | 53.24% | 1.090922 |
| Slope 0.105; half 25; weighted share 0.75; global share 0.575 | 604/1116 | 54.12% | 1.136193 | 789/1512 | 52.18% | 1.091041 |
| Slope 0.105; half 25; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136186 | 784/1512 | 51.85% | 1.091245 |
| Slope 0.105; half 25; weighted share 0.8; global share 0.35 | 593/1116 | 53.14% | 1.137032 | 804/1512 | 53.17% | 1.090972 |
| Slope 0.105; half 25; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136651 | 805/1512 | 53.24% | 1.090870 |
| Slope 0.105; half 25; weighted share 0.8; global share 0.5 | 601/1116 | 53.85% | 1.136403 | 805/1512 | 53.24% | 1.090851 |
| Slope 0.105; half 25; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136244 | 786/1512 | 51.98% | 1.090974 |
| Slope 0.105; half 25; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.136205 | 779/1512 | 51.52% | 1.091197 |
| Slope 0.105; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137111 | 804/1512 | 53.17% | 1.090893 |
| Slope 0.105; half 25; weighted share 0.85; global share 0.425 | 591/1116 | 52.96% | 1.136712 | 806/1512 | 53.31% | 1.090799 |
| Slope 0.105; half 25; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136460 | 804/1512 | 53.17% | 1.090784 |
| Slope 0.105; half 25; weighted share 0.85; global share 0.575 | 602/1116 | 53.94% | 1.136294 | 787/1512 | 52.05% | 1.090909 |
| Slope 0.105; half 25; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136230 | 778/1512 | 51.46% | 1.091151 |
| Slope 0.105; half 25; weighted share 0.9; global share 0.35 | 591/1116 | 52.96% | 1.137214 | 804/1512 | 53.17% | 1.090814 |
| Slope 0.105; half 25; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.136774 | 806/1512 | 53.31% | 1.090729 |
| Slope 0.105; half 25; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136522 | 806/1512 | 53.31% | 1.090721 |
| Slope 0.105; half 25; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136345 | 790/1512 | 52.25% | 1.090848 |
| Slope 0.105; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136257 | 779/1512 | 51.52% | 1.091105 |
| Slope 0.105; half 25; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137472 | 805/1512 | 53.24% | 1.090667 |
| Slope 0.105; half 25; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136922 | 805/1512 | 53.24% | 1.090608 |
| Slope 0.105; half 25; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136657 | 807/1512 | 53.37% | 1.090611 |
| Slope 0.105; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136448 | 789/1512 | 52.18% | 1.090746 |
| Slope 0.105; half 25; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136325 | 787/1512 | 52.05% | 1.091014 |
| Slope 0.105; half 30; weighted share 0.5; global share 0.35 | 610/1116 | 54.66% | 1.136781 | 803/1512 | 53.11% | 1.091543 |
| Slope 0.105; half 30; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136446 | 801/1512 | 52.98% | 1.091428 |
| Slope 0.105; half 30; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136287 | 798/1512 | 52.78% | 1.091360 |
| Slope 0.105; half 30; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136207 | 778/1512 | 51.46% | 1.091391 |
| Slope 0.105; half 30; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136223 | 770/1512 | 50.93% | 1.091505 |
| Slope 0.105; half 30; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136872 | 802/1512 | 53.04% | 1.091340 |
| Slope 0.105; half 30; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136533 | 805/1512 | 53.24% | 1.091221 |
| Slope 0.105; half 30; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136334 | 804/1512 | 53.17% | 1.091179 |
| Slope 0.105; half 30; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136234 | 782/1512 | 51.72% | 1.091247 |
| Slope 0.105; half 30; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136236 | 773/1512 | 51.12% | 1.091400 |
| Slope 0.105; half 30; weighted share 0.65; global share 0.35 | 599/1116 | 53.67% | 1.136928 | 804/1512 | 53.17% | 1.091247 |
| Slope 0.105; half 30; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136576 | 804/1512 | 53.17% | 1.091130 |
| Slope 0.105; half 30; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136372 | 803/1512 | 53.11% | 1.091092 |
| Slope 0.105; half 30; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136252 | 778/1512 | 51.46% | 1.091179 |
| Slope 0.105; half 30; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136254 | 774/1512 | 51.19% | 1.091348 |
| Slope 0.105; half 30; weighted share 0.7; global share 0.35 | 598/1116 | 53.58% | 1.136984 | 805/1512 | 53.24% | 1.091158 |
| Slope 0.105; half 30; weighted share 0.7; global share 0.425 | 600/1116 | 53.76% | 1.136623 | 803/1512 | 53.11% | 1.091043 |
| Slope 0.105; half 30; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136412 | 806/1512 | 53.31% | 1.091008 |
| Slope 0.105; half 30; weighted share 0.7; global share 0.575 | 603/1116 | 54.03% | 1.136273 | 785/1512 | 51.92% | 1.091113 |
| Slope 0.105; half 30; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136273 | 778/1512 | 51.46% | 1.091297 |
| Slope 0.105; half 30; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137044 | 805/1512 | 53.24% | 1.091069 |
| Slope 0.105; half 30; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136673 | 805/1512 | 53.24% | 1.090957 |
| Slope 0.105; half 30; weighted share 0.75; global share 0.5 | 599/1116 | 53.67% | 1.136456 | 805/1512 | 53.24% | 1.090931 |
| Slope 0.105; half 30; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136306 | 789/1512 | 52.18% | 1.091047 |
| Slope 0.105; half 30; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136292 | 784/1512 | 51.85% | 1.091248 |
| Slope 0.105; half 30; weighted share 0.8; global share 0.35 | 598/1116 | 53.58% | 1.137111 | 804/1512 | 53.17% | 1.090989 |
| Slope 0.105; half 30; weighted share 0.8; global share 0.425 | 600/1116 | 53.76% | 1.136725 | 805/1512 | 53.24% | 1.090883 |
| Slope 0.105; half 30; weighted share 0.8; global share 0.5 | 602/1116 | 53.94% | 1.136499 | 805/1512 | 53.24% | 1.090861 |
| Slope 0.105; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136352 | 786/1512 | 51.98% | 1.090981 |
| Slope 0.105; half 30; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136314 | 779/1512 | 51.52% | 1.091200 |
| Slope 0.105; half 30; weighted share 0.85; global share 0.35 | 595/1116 | 53.32% | 1.137190 | 804/1512 | 53.17% | 1.090911 |
| Slope 0.105; half 30; weighted share 0.85; global share 0.425 | 598/1116 | 53.58% | 1.136782 | 806/1512 | 53.31% | 1.090812 |
| Slope 0.105; half 30; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136549 | 804/1512 | 53.17% | 1.090795 |
| Slope 0.105; half 30; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136397 | 787/1512 | 52.05% | 1.090915 |
| Slope 0.105; half 30; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136336 | 778/1512 | 51.46% | 1.091153 |
| Slope 0.105; half 30; weighted share 0.9; global share 0.35 | 595/1116 | 53.32% | 1.137276 | 804/1512 | 53.17% | 1.090833 |
| Slope 0.105; half 30; weighted share 0.9; global share 0.425 | 597/1116 | 53.49% | 1.136843 | 806/1512 | 53.31% | 1.090743 |
| Slope 0.105; half 30; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136606 | 806/1512 | 53.31% | 1.090732 |
| Slope 0.105; half 30; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136447 | 790/1512 | 52.25% | 1.090854 |
| Slope 0.105; half 30; weighted share 0.9; global share 0.65 | 595/1116 | 53.32% | 1.136361 | 779/1512 | 51.52% | 1.091107 |
| Slope 0.105; half 30; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.137449 | 805/1512 | 53.24% | 1.090688 |
| Slope 0.105; half 30; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136977 | 805/1512 | 53.24% | 1.090624 |
| Slope 0.105; half 30; weighted share 1; global share 0.5 | 596/1116 | 53.41% | 1.136733 | 807/1512 | 53.37% | 1.090623 |
| Slope 0.105; half 30; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136549 | 789/1512 | 52.18% | 1.090753 |
| Slope 0.105; half 30; weighted share 1; global share 0.65 | 597/1116 | 53.49% | 1.136428 | 787/1512 | 52.05% | 1.091016 |
| Slope 0.105; half 35; weighted share 0.5; global share 0.35 | 611/1116 | 54.75% | 1.136784 | 804/1512 | 53.17% | 1.091672 |
| Slope 0.105; half 35; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136454 | 805/1512 | 53.24% | 1.091547 |
| Slope 0.105; half 35; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136299 | 796/1512 | 52.65% | 1.091455 |
| Slope 0.105; half 35; weighted share 0.5; global share 0.575 | 610/1116 | 54.66% | 1.136209 | 777/1512 | 51.39% | 1.091468 |
| Slope 0.105; half 35; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136168 | 772/1512 | 51.06% | 1.091557 |
| Slope 0.105; half 35; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136867 | 802/1512 | 53.04% | 1.091487 |
| Slope 0.105; half 35; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136536 | 805/1512 | 53.24% | 1.091356 |
| Slope 0.105; half 35; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136342 | 799/1512 | 52.84% | 1.091293 |
| Slope 0.105; half 35; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136221 | 786/1512 | 51.98% | 1.091339 |
| Slope 0.105; half 35; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136166 | 772/1512 | 51.06% | 1.091461 |
| Slope 0.105; half 35; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136913 | 803/1512 | 53.11% | 1.091399 |
| Slope 0.105; half 35; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136577 | 804/1512 | 53.17% | 1.091270 |
| Slope 0.105; half 35; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.136378 | 804/1512 | 53.17% | 1.091215 |
| Slope 0.105; half 35; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136226 | 781/1512 | 51.65% | 1.091277 |
| Slope 0.105; half 35; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136176 | 776/1512 | 51.32% | 1.091412 |
| Slope 0.105; half 35; weighted share 0.7; global share 0.35 | 598/1116 | 53.58% | 1.136960 | 804/1512 | 53.17% | 1.091320 |
| Slope 0.105; half 35; weighted share 0.7; global share 0.425 | 600/1116 | 53.76% | 1.136619 | 804/1512 | 53.17% | 1.091191 |
| Slope 0.105; half 35; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136415 | 803/1512 | 53.11% | 1.091139 |
| Slope 0.105; half 35; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136232 | 780/1512 | 51.59% | 1.091218 |
| Slope 0.105; half 35; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136186 | 776/1512 | 51.32% | 1.091366 |
| Slope 0.105; half 35; weighted share 0.75; global share 0.35 | 598/1116 | 53.58% | 1.137007 | 805/1512 | 53.24% | 1.091242 |
| Slope 0.105; half 35; weighted share 0.75; global share 0.425 | 601/1116 | 53.85% | 1.136661 | 803/1512 | 53.11% | 1.091113 |
| Slope 0.105; half 35; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136451 | 806/1512 | 53.31% | 1.091064 |
| Slope 0.105; half 35; weighted share 0.75; global share 0.575 | 603/1116 | 54.03% | 1.136250 | 785/1512 | 51.92% | 1.091158 |
| Slope 0.105; half 35; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136196 | 780/1512 | 51.59% | 1.091321 |
| Slope 0.105; half 35; weighted share 0.8; global share 0.35 | 598/1116 | 53.58% | 1.137059 | 805/1512 | 53.24% | 1.091165 |
| Slope 0.105; half 35; weighted share 0.8; global share 0.425 | 601/1116 | 53.85% | 1.136705 | 805/1512 | 53.24% | 1.091041 |
| Slope 0.105; half 35; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136487 | 805/1512 | 53.24% | 1.090996 |
| Slope 0.105; half 35; weighted share 0.8; global share 0.575 | 601/1116 | 53.85% | 1.136281 | 789/1512 | 52.18% | 1.091098 |
| Slope 0.105; half 35; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136206 | 783/1512 | 51.79% | 1.091277 |
| Slope 0.105; half 35; weighted share 0.85; global share 0.35 | 596/1116 | 53.41% | 1.137122 | 804/1512 | 53.17% | 1.091096 |
| Slope 0.105; half 35; weighted share 0.85; global share 0.425 | 599/1116 | 53.67% | 1.136751 | 805/1512 | 53.24% | 1.090979 |
| Slope 0.105; half 35; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136527 | 805/1512 | 53.24% | 1.090936 |
| Slope 0.105; half 35; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136312 | 786/1512 | 51.98% | 1.091038 |
| Slope 0.105; half 35; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136216 | 780/1512 | 51.59% | 1.091235 |
| Slope 0.105; half 35; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137192 | 804/1512 | 53.17% | 1.091029 |
| Slope 0.105; half 35; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136798 | 806/1512 | 53.31% | 1.090917 |
| Slope 0.105; half 35; weighted share 0.9; global share 0.5 | 601/1116 | 53.85% | 1.136567 | 804/1512 | 53.17% | 1.090881 |
| Slope 0.105; half 35; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136347 | 788/1512 | 52.12% | 1.090978 |
| Slope 0.105; half 35; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136226 | 778/1512 | 51.46% | 1.091193 |
| Slope 0.105; half 35; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.137334 | 804/1512 | 53.17% | 1.090906 |
| Slope 0.105; half 35; weighted share 1; global share 0.425 | 598/1116 | 53.58% | 1.136895 | 805/1512 | 53.24% | 1.090804 |
| Slope 0.105; half 35; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136647 | 806/1512 | 53.31% | 1.090777 |
| Slope 0.105; half 35; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136419 | 789/1512 | 52.18% | 1.090876 |
| Slope 0.105; half 35; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136260 | 783/1512 | 51.79% | 1.091109 |
| Slope 0.105; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136859 | 804/1512 | 53.17% | 1.091672 |
| Slope 0.105; half 40; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136500 | 805/1512 | 53.24% | 1.091547 |
| Slope 0.105; half 40; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136353 | 796/1512 | 52.65% | 1.091455 |
| Slope 0.105; half 40; weighted share 0.5; global share 0.575 | 611/1116 | 54.75% | 1.136241 | 777/1512 | 51.39% | 1.091468 |
| Slope 0.105; half 40; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136187 | 772/1512 | 51.06% | 1.091557 |
| Slope 0.105; half 40; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136890 | 802/1512 | 53.04% | 1.091487 |
| Slope 0.105; half 40; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136547 | 805/1512 | 53.24% | 1.091356 |
| Slope 0.105; half 40; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136345 | 799/1512 | 52.84% | 1.091293 |
| Slope 0.105; half 40; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136231 | 786/1512 | 51.98% | 1.091339 |
| Slope 0.105; half 40; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136171 | 772/1512 | 51.06% | 1.091461 |
| Slope 0.105; half 40; weighted share 0.65; global share 0.35 | 610/1116 | 54.66% | 1.136917 | 803/1512 | 53.11% | 1.091399 |
| Slope 0.105; half 40; weighted share 0.65; global share 0.425 | 613/1116 | 54.93% | 1.136570 | 804/1512 | 53.17% | 1.091270 |
| Slope 0.105; half 40; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136361 | 804/1512 | 53.17% | 1.091215 |
| Slope 0.105; half 40; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136225 | 781/1512 | 51.65% | 1.091277 |
| Slope 0.105; half 40; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136173 | 776/1512 | 51.32% | 1.091412 |
| Slope 0.105; half 40; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136943 | 804/1512 | 53.17% | 1.091320 |
| Slope 0.105; half 40; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.136594 | 804/1512 | 53.17% | 1.091191 |
| Slope 0.105; half 40; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136382 | 803/1512 | 53.11% | 1.091139 |
| Slope 0.105; half 40; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136229 | 780/1512 | 51.59% | 1.091218 |
| Slope 0.105; half 40; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136183 | 776/1512 | 51.32% | 1.091366 |
| Slope 0.105; half 40; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136971 | 805/1512 | 53.24% | 1.091242 |
| Slope 0.105; half 40; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136618 | 803/1512 | 53.11% | 1.091113 |
| Slope 0.105; half 40; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.136410 | 806/1512 | 53.31% | 1.091064 |
| Slope 0.105; half 40; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136234 | 785/1512 | 51.92% | 1.091158 |
| Slope 0.105; half 40; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136193 | 780/1512 | 51.59% | 1.091321 |
| Slope 0.105; half 40; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.137002 | 805/1512 | 53.24% | 1.091165 |
| Slope 0.105; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136655 | 805/1512 | 53.24% | 1.091041 |
| Slope 0.105; half 40; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136443 | 805/1512 | 53.24% | 1.090996 |
| Slope 0.105; half 40; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136247 | 789/1512 | 52.18% | 1.091098 |
| Slope 0.105; half 40; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136203 | 783/1512 | 51.79% | 1.091277 |
| Slope 0.105; half 40; weighted share 0.85; global share 0.35 | 601/1116 | 53.85% | 1.137050 | 804/1512 | 53.17% | 1.091096 |
| Slope 0.105; half 40; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136698 | 805/1512 | 53.24% | 1.090979 |
| Slope 0.105; half 40; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136480 | 805/1512 | 53.24% | 1.090936 |
| Slope 0.105; half 40; weighted share 0.85; global share 0.575 | 607/1116 | 54.39% | 1.136272 | 786/1512 | 51.98% | 1.091038 |
| Slope 0.105; half 40; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136212 | 780/1512 | 51.59% | 1.091235 |
| Slope 0.105; half 40; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.137099 | 804/1512 | 53.17% | 1.091029 |
| Slope 0.105; half 40; weighted share 0.9; global share 0.425 | 602/1116 | 53.94% | 1.136741 | 806/1512 | 53.31% | 1.090917 |
| Slope 0.105; half 40; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136518 | 804/1512 | 53.17% | 1.090881 |
| Slope 0.105; half 40; weighted share 0.9; global share 0.575 | 604/1116 | 54.12% | 1.136305 | 788/1512 | 52.12% | 1.090978 |
| Slope 0.105; half 40; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.136222 | 778/1512 | 51.46% | 1.091193 |
| Slope 0.105; half 40; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137231 | 804/1512 | 53.17% | 1.090906 |
| Slope 0.105; half 40; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136827 | 805/1512 | 53.24% | 1.090804 |
| Slope 0.105; half 40; weighted share 1; global share 0.5 | 601/1116 | 53.85% | 1.136593 | 806/1512 | 53.31% | 1.090777 |
| Slope 0.105; half 40; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136372 | 789/1512 | 52.18% | 1.090876 |
| Slope 0.105; half 40; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136246 | 783/1512 | 51.79% | 1.091109 |
| Slope 0.105; half 45; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136637 | 787/1512 | 52.05% | 1.092683 |
| Slope 0.105; half 45; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136385 | 786/1512 | 51.98% | 1.092434 |
| Slope 0.105; half 45; weighted share 0.5; global share 0.5 | 616/1116 | 55.20% | 1.136303 | 787/1512 | 52.05% | 1.092226 |
| Slope 0.105; half 45; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136230 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 45; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136194 | 770/1512 | 50.93% | 1.092092 |
| Slope 0.105; half 45; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136575 | 787/1512 | 52.05% | 1.092663 |
| Slope 0.105; half 45; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136340 | 786/1512 | 51.98% | 1.092421 |
| Slope 0.105; half 45; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136264 | 787/1512 | 52.05% | 1.092216 |
| Slope 0.105; half 45; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136198 | 771/1512 | 50.99% | 1.092113 |
| Slope 0.105; half 45; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136178 | 770/1512 | 50.93% | 1.092098 |
| Slope 0.105; half 45; weighted share 0.65; global share 0.35 | 610/1116 | 54.66% | 1.136555 | 787/1512 | 52.05% | 1.092653 |
| Slope 0.105; half 45; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136318 | 786/1512 | 51.98% | 1.092414 |
| Slope 0.105; half 45; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.136245 | 787/1512 | 52.05% | 1.092211 |
| Slope 0.105; half 45; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136181 | 771/1512 | 50.99% | 1.092112 |
| Slope 0.105; half 45; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136178 | 770/1512 | 50.93% | 1.092101 |
| Slope 0.105; half 45; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136534 | 787/1512 | 52.05% | 1.092643 |
| Slope 0.105; half 45; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136300 | 786/1512 | 51.98% | 1.092408 |
| Slope 0.105; half 45; weighted share 0.7; global share 0.5 | 615/1116 | 55.11% | 1.136225 | 787/1512 | 52.05% | 1.092207 |
| Slope 0.105; half 45; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.136174 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 45; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136179 | 770/1512 | 50.93% | 1.092104 |
| Slope 0.105; half 45; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136515 | 787/1512 | 52.05% | 1.092636 |
| Slope 0.105; half 45; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136283 | 786/1512 | 51.98% | 1.092401 |
| Slope 0.105; half 45; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136214 | 787/1512 | 52.05% | 1.092202 |
| Slope 0.105; half 45; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136168 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 45; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136180 | 770/1512 | 50.93% | 1.092107 |
| Slope 0.105; half 45; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136500 | 787/1512 | 52.05% | 1.092628 |
| Slope 0.105; half 45; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136278 | 786/1512 | 51.98% | 1.092394 |
| Slope 0.105; half 45; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136207 | 787/1512 | 52.05% | 1.092197 |
| Slope 0.105; half 45; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136162 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 45; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136181 | 770/1512 | 50.93% | 1.092111 |
| Slope 0.105; half 45; weighted share 0.85; global share 0.35 | 601/1116 | 53.85% | 1.136501 | 787/1512 | 52.05% | 1.092621 |
| Slope 0.105; half 45; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136279 | 786/1512 | 51.98% | 1.092388 |
| Slope 0.105; half 45; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136204 | 787/1512 | 52.05% | 1.092193 |
| Slope 0.105; half 45; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136157 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 45; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136182 | 770/1512 | 50.93% | 1.092114 |
| Slope 0.105; half 45; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136502 | 787/1512 | 52.05% | 1.092613 |
| Slope 0.105; half 45; weighted share 0.9; global share 0.425 | 602/1116 | 53.94% | 1.136281 | 786/1512 | 51.98% | 1.092381 |
| Slope 0.105; half 45; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136201 | 787/1512 | 52.05% | 1.092191 |
| Slope 0.105; half 45; weighted share 0.9; global share 0.575 | 605/1116 | 54.21% | 1.136155 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 45; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.136182 | 770/1512 | 50.93% | 1.092117 |
| Slope 0.105; half 45; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 787/1512 | 52.05% | 1.092598 |
| Slope 0.105; half 45; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136285 | 786/1512 | 51.98% | 1.092368 |
| Slope 0.105; half 45; weighted share 1; global share 0.5 | 602/1116 | 53.94% | 1.136197 | 787/1512 | 52.05% | 1.092188 |
| Slope 0.105; half 45; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136155 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 45; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136188 | 770/1512 | 50.93% | 1.092126 |
| Slope 0.105; half 50; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136637 | 787/1512 | 52.05% | 1.092683 |
| Slope 0.105; half 50; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136385 | 786/1512 | 51.98% | 1.092434 |
| Slope 0.105; half 50; weighted share 0.5; global share 0.5 | 616/1116 | 55.20% | 1.136303 | 787/1512 | 52.05% | 1.092226 |
| Slope 0.105; half 50; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136230 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 50; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136194 | 770/1512 | 50.93% | 1.092092 |
| Slope 0.105; half 50; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136575 | 787/1512 | 52.05% | 1.092663 |
| Slope 0.105; half 50; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136340 | 786/1512 | 51.98% | 1.092421 |
| Slope 0.105; half 50; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136264 | 787/1512 | 52.05% | 1.092216 |
| Slope 0.105; half 50; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136198 | 771/1512 | 50.99% | 1.092113 |
| Slope 0.105; half 50; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136178 | 770/1512 | 50.93% | 1.092098 |
| Slope 0.105; half 50; weighted share 0.65; global share 0.35 | 610/1116 | 54.66% | 1.136555 | 787/1512 | 52.05% | 1.092653 |
| Slope 0.105; half 50; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136318 | 786/1512 | 51.98% | 1.092414 |
| Slope 0.105; half 50; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.136245 | 787/1512 | 52.05% | 1.092211 |
| Slope 0.105; half 50; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136181 | 771/1512 | 50.99% | 1.092112 |
| Slope 0.105; half 50; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136178 | 770/1512 | 50.93% | 1.092101 |
| Slope 0.105; half 50; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136534 | 787/1512 | 52.05% | 1.092643 |
| Slope 0.105; half 50; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136300 | 786/1512 | 51.98% | 1.092408 |
| Slope 0.105; half 50; weighted share 0.7; global share 0.5 | 615/1116 | 55.11% | 1.136225 | 787/1512 | 52.05% | 1.092207 |
| Slope 0.105; half 50; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.136174 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 50; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136179 | 770/1512 | 50.93% | 1.092104 |
| Slope 0.105; half 50; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136515 | 787/1512 | 52.05% | 1.092636 |
| Slope 0.105; half 50; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136283 | 786/1512 | 51.98% | 1.092401 |
| Slope 0.105; half 50; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136214 | 787/1512 | 52.05% | 1.092202 |
| Slope 0.105; half 50; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136168 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 50; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136180 | 770/1512 | 50.93% | 1.092107 |
| Slope 0.105; half 50; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136500 | 787/1512 | 52.05% | 1.092628 |
| Slope 0.105; half 50; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136278 | 786/1512 | 51.98% | 1.092394 |
| Slope 0.105; half 50; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136207 | 787/1512 | 52.05% | 1.092197 |
| Slope 0.105; half 50; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136162 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 50; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136181 | 770/1512 | 50.93% | 1.092111 |
| Slope 0.105; half 50; weighted share 0.85; global share 0.35 | 601/1116 | 53.85% | 1.136501 | 787/1512 | 52.05% | 1.092621 |
| Slope 0.105; half 50; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136279 | 786/1512 | 51.98% | 1.092388 |
| Slope 0.105; half 50; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136204 | 787/1512 | 52.05% | 1.092193 |
| Slope 0.105; half 50; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136157 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 50; weighted share 0.85; global share 0.65 | 612/1116 | 54.84% | 1.136182 | 770/1512 | 50.93% | 1.092114 |
| Slope 0.105; half 50; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136502 | 787/1512 | 52.05% | 1.092613 |
| Slope 0.105; half 50; weighted share 0.9; global share 0.425 | 602/1116 | 53.94% | 1.136281 | 786/1512 | 51.98% | 1.092381 |
| Slope 0.105; half 50; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136201 | 787/1512 | 52.05% | 1.092191 |
| Slope 0.105; half 50; weighted share 0.9; global share 0.575 | 605/1116 | 54.21% | 1.136155 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 50; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.136182 | 770/1512 | 50.93% | 1.092117 |
| Slope 0.105; half 50; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136505 | 787/1512 | 52.05% | 1.092598 |
| Slope 0.105; half 50; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136285 | 786/1512 | 51.98% | 1.092368 |
| Slope 0.105; half 50; weighted share 1; global share 0.5 | 602/1116 | 53.94% | 1.136197 | 787/1512 | 52.05% | 1.092188 |
| Slope 0.105; half 50; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136155 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 50; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136188 | 770/1512 | 50.93% | 1.092126 |
| Slope 0.105; half 60; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136579 | 787/1512 | 52.05% | 1.092683 |
| Slope 0.105; half 60; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136322 | 786/1512 | 51.98% | 1.092434 |
| Slope 0.105; half 60; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136243 | 787/1512 | 52.05% | 1.092226 |
| Slope 0.105; half 60; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136180 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 60; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136148 | 770/1512 | 50.93% | 1.092092 |
| Slope 0.105; half 60; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136505 | 787/1512 | 52.05% | 1.092663 |
| Slope 0.105; half 60; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136264 | 786/1512 | 51.98% | 1.092421 |
| Slope 0.105; half 60; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136192 | 787/1512 | 52.05% | 1.092216 |
| Slope 0.105; half 60; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136137 | 771/1512 | 50.99% | 1.092113 |
| Slope 0.105; half 60; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136122 | 770/1512 | 50.93% | 1.092098 |
| Slope 0.105; half 60; weighted share 0.65; global share 0.35 | 610/1116 | 54.66% | 1.136479 | 787/1512 | 52.05% | 1.092653 |
| Slope 0.105; half 60; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136235 | 786/1512 | 51.98% | 1.092414 |
| Slope 0.105; half 60; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136167 | 787/1512 | 52.05% | 1.092211 |
| Slope 0.105; half 60; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136115 | 771/1512 | 50.99% | 1.092112 |
| Slope 0.105; half 60; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136116 | 770/1512 | 50.93% | 1.092101 |
| Slope 0.105; half 60; weighted share 0.7; global share 0.35 | 609/1116 | 54.57% | 1.136453 | 787/1512 | 52.05% | 1.092643 |
| Slope 0.105; half 60; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136211 | 786/1512 | 51.98% | 1.092408 |
| Slope 0.105; half 60; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136142 | 787/1512 | 52.05% | 1.092207 |
| Slope 0.105; half 60; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.136102 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 60; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.136111 | 770/1512 | 50.93% | 1.092104 |
| Slope 0.105; half 60; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136427 | 787/1512 | 52.05% | 1.092636 |
| Slope 0.105; half 60; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136186 | 786/1512 | 51.98% | 1.092401 |
| Slope 0.105; half 60; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.136124 | 787/1512 | 52.05% | 1.092202 |
| Slope 0.105; half 60; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136092 | 771/1512 | 50.99% | 1.092111 |
| Slope 0.105; half 60; weighted share 0.75; global share 0.65 | 609/1116 | 54.57% | 1.136106 | 770/1512 | 50.93% | 1.092107 |
| Slope 0.105; half 60; weighted share 0.8; global share 0.35 | 605/1116 | 54.21% | 1.136406 | 787/1512 | 52.05% | 1.092628 |
| Slope 0.105; half 60; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136175 | 786/1512 | 51.98% | 1.092394 |
| Slope 0.105; half 60; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136111 | 787/1512 | 52.05% | 1.092197 |
| Slope 0.105; half 60; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.136081 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 60; weighted share 0.8; global share 0.65 | 609/1116 | 54.57% | 1.136101 | 770/1512 | 50.93% | 1.092111 |
| Slope 0.105; half 60; weighted share 0.85; global share 0.35 | 601/1116 | 53.85% | 1.136401 | 787/1512 | 52.05% | 1.092621 |
| Slope 0.105; half 60; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136169 | 786/1512 | 51.98% | 1.092388 |
| Slope 0.105; half 60; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136102 | 787/1512 | 52.05% | 1.092193 |
| Slope 0.105; half 60; weighted share 0.85; global share 0.575 | 608/1116 | 54.48% | 1.136070 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 60; weighted share 0.85; global share 0.65 | 609/1116 | 54.57% | 1.136096 | 770/1512 | 50.93% | 1.092114 |
| Slope 0.105; half 60; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136397 | 787/1512 | 52.05% | 1.092613 |
| Slope 0.105; half 60; weighted share 0.9; global share 0.425 | 602/1116 | 53.94% | 1.136164 | 786/1512 | 51.98% | 1.092381 |
| Slope 0.105; half 60; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136093 | 787/1512 | 52.05% | 1.092191 |
| Slope 0.105; half 60; weighted share 0.9; global share 0.575 | 605/1116 | 54.21% | 1.136062 | 771/1512 | 50.99% | 1.092110 |
| Slope 0.105; half 60; weighted share 0.9; global share 0.65 | 604/1116 | 54.12% | 1.136090 | 770/1512 | 50.93% | 1.092117 |
| Slope 0.105; half 60; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136388 | 787/1512 | 52.05% | 1.092598 |
| Slope 0.105; half 60; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136154 | 786/1512 | 51.98% | 1.092368 |
| Slope 0.105; half 60; weighted share 1; global share 0.5 | 601/1116 | 53.85% | 1.136077 | 787/1512 | 52.05% | 1.092188 |
| Slope 0.105; half 60; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136048 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.105; half 60; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136084 | 770/1512 | 50.93% | 1.092126 |
| Slope 0.105; half 80; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136244 | 787/1512 | 52.05% | 1.092756 |
| Slope 0.105; half 80; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136033 | 786/1512 | 51.98% | 1.092495 |
| Slope 0.105; half 80; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.135991 | 787/1512 | 52.05% | 1.092273 |
| Slope 0.105; half 80; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.135966 | 771/1512 | 50.99% | 1.092149 |
| Slope 0.105; half 80; weighted share 0.5; global share 0.65 | 606/1116 | 54.30% | 1.135990 | 770/1512 | 50.93% | 1.092110 |
| Slope 0.105; half 80; weighted share 0.6; global share 0.35 | 613/1116 | 54.93% | 1.136085 | 787/1512 | 52.05% | 1.092749 |
| Slope 0.105; half 80; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.135917 | 786/1512 | 51.98% | 1.092494 |
| Slope 0.105; half 80; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.135891 | 787/1512 | 52.05% | 1.092272 |
| Slope 0.105; half 80; weighted share 0.6; global share 0.575 | 615/1116 | 55.11% | 1.135880 | 771/1512 | 50.99% | 1.092153 |
| Slope 0.105; half 80; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.135927 | 770/1512 | 50.93% | 1.092120 |
| Slope 0.105; half 80; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136017 | 787/1512 | 52.05% | 1.092746 |
| Slope 0.105; half 80; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.135859 | 786/1512 | 51.98% | 1.092493 |
| Slope 0.105; half 80; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.135840 | 787/1512 | 52.05% | 1.092272 |
| Slope 0.105; half 80; weighted share 0.65; global share 0.575 | 615/1116 | 55.11% | 1.135837 | 771/1512 | 50.99% | 1.092156 |
| Slope 0.105; half 80; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.135903 | 770/1512 | 50.93% | 1.092125 |
| Slope 0.105; half 80; weighted share 0.7; global share 0.35 | 613/1116 | 54.93% | 1.135949 | 787/1512 | 52.05% | 1.092743 |
| Slope 0.105; half 80; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.135801 | 786/1512 | 51.98% | 1.092492 |
| Slope 0.105; half 80; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.135790 | 787/1512 | 52.05% | 1.092271 |
| Slope 0.105; half 80; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.135803 | 771/1512 | 50.99% | 1.092158 |
| Slope 0.105; half 80; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.135879 | 770/1512 | 50.93% | 1.092130 |
| Slope 0.105; half 80; weighted share 0.75; global share 0.35 | 613/1116 | 54.93% | 1.135884 | 787/1512 | 52.05% | 1.092742 |
| Slope 0.105; half 80; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.135743 | 786/1512 | 51.98% | 1.092492 |
| Slope 0.105; half 80; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.135747 | 787/1512 | 52.05% | 1.092271 |
| Slope 0.105; half 80; weighted share 0.75; global share 0.575 | 615/1116 | 55.11% | 1.135771 | 771/1512 | 50.99% | 1.092161 |
| Slope 0.105; half 80; weighted share 0.75; global share 0.65 | 606/1116 | 54.30% | 1.135855 | 770/1512 | 50.93% | 1.092135 |
| Slope 0.105; half 80; weighted share 0.8; global share 0.35 | 613/1116 | 54.93% | 1.135824 | 787/1512 | 52.05% | 1.092742 |
| Slope 0.105; half 80; weighted share 0.8; global share 0.425 | 614/1116 | 55.02% | 1.135698 | 786/1512 | 51.98% | 1.092491 |
| Slope 0.105; half 80; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.135709 | 787/1512 | 52.05% | 1.092270 |
| Slope 0.105; half 80; weighted share 0.8; global share 0.575 | 614/1116 | 55.02% | 1.135739 | 771/1512 | 50.99% | 1.092164 |
| Slope 0.105; half 80; weighted share 0.8; global share 0.65 | 606/1116 | 54.30% | 1.135831 | 770/1512 | 50.93% | 1.092140 |
| Slope 0.105; half 80; weighted share 0.85; global share 0.35 | 613/1116 | 54.93% | 1.135780 | 787/1512 | 52.05% | 1.092741 |
| Slope 0.105; half 80; weighted share 0.85; global share 0.425 | 614/1116 | 55.02% | 1.135659 | 786/1512 | 51.98% | 1.092491 |
| Slope 0.105; half 80; weighted share 0.85; global share 0.5 | 611/1116 | 54.75% | 1.135674 | 787/1512 | 52.05% | 1.092271 |
| Slope 0.105; half 80; weighted share 0.85; global share 0.575 | 613/1116 | 54.93% | 1.135707 | 771/1512 | 50.99% | 1.092167 |
| Slope 0.105; half 80; weighted share 0.85; global share 0.65 | 606/1116 | 54.30% | 1.135807 | 770/1512 | 50.93% | 1.092145 |
| Slope 0.105; half 80; weighted share 0.9; global share 0.35 | 613/1116 | 54.93% | 1.135736 | 787/1512 | 52.05% | 1.092740 |
| Slope 0.105; half 80; weighted share 0.9; global share 0.425 | 614/1116 | 55.02% | 1.135620 | 786/1512 | 51.98% | 1.092490 |
| Slope 0.105; half 80; weighted share 0.9; global share 0.5 | 614/1116 | 55.02% | 1.135641 | 787/1512 | 52.05% | 1.092273 |
| Slope 0.105; half 80; weighted share 0.9; global share 0.575 | 612/1116 | 54.84% | 1.135678 | 771/1512 | 50.99% | 1.092170 |
| Slope 0.105; half 80; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.135783 | 770/1512 | 50.93% | 1.092150 |
| Slope 0.105; half 80; weighted share 1; global share 0.35 | 614/1116 | 55.02% | 1.135648 | 787/1512 | 52.05% | 1.092739 |
| Slope 0.105; half 80; weighted share 1; global share 0.425 | 613/1116 | 54.93% | 1.135543 | 786/1512 | 51.98% | 1.092489 |
| Slope 0.105; half 80; weighted share 1; global share 0.5 | 612/1116 | 54.84% | 1.135573 | 787/1512 | 52.05% | 1.092280 |
| Slope 0.105; half 80; weighted share 1; global share 0.575 | 613/1116 | 54.93% | 1.135620 | 771/1512 | 50.99% | 1.092182 |
| Slope 0.105; half 80; weighted share 1; global share 0.65 | 606/1116 | 54.30% | 1.135739 | 770/1512 | 50.93% | 1.092161 |
| Slope 0.11; half 15; weighted share 0.5; global share 0.35 | 598/1116 | 53.58% | 1.136884 | 803/1512 | 53.11% | 1.091403 |
| Slope 0.11; half 15; weighted share 0.5; global share 0.425 | 599/1116 | 53.67% | 1.136567 | 802/1512 | 53.04% | 1.091299 |
| Slope 0.11; half 15; weighted share 0.5; global share 0.5 | 602/1116 | 53.94% | 1.136343 | 800/1512 | 52.91% | 1.091268 |
| Slope 0.11; half 15; weighted share 0.5; global share 0.575 | 600/1116 | 53.76% | 1.136181 | 784/1512 | 51.85% | 1.091358 |
| Slope 0.11; half 15; weighted share 0.5; global share 0.65 | 597/1116 | 53.49% | 1.136188 | 775/1512 | 51.26% | 1.091524 |
| Slope 0.11; half 15; weighted share 0.6; global share 0.35 | 595/1116 | 53.32% | 1.137144 | 804/1512 | 53.17% | 1.091188 |
| Slope 0.11; half 15; weighted share 0.6; global share 0.425 | 593/1116 | 53.14% | 1.136757 | 804/1512 | 53.17% | 1.091099 |
| Slope 0.11; half 15; weighted share 0.6; global share 0.5 | 595/1116 | 53.32% | 1.136507 | 803/1512 | 53.11% | 1.091085 |
| Slope 0.11; half 15; weighted share 0.6; global share 0.575 | 600/1116 | 53.76% | 1.136309 | 780/1512 | 51.59% | 1.091225 |
| Slope 0.11; half 15; weighted share 0.6; global share 0.65 | 599/1116 | 53.67% | 1.136227 | 778/1512 | 51.46% | 1.091436 |
| Slope 0.11; half 15; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.137288 | 805/1512 | 53.24% | 1.091090 |
| Slope 0.11; half 15; weighted share 0.65; global share 0.425 | 594/1116 | 53.23% | 1.136873 | 803/1512 | 53.11% | 1.091012 |
| Slope 0.11; half 15; weighted share 0.65; global share 0.5 | 593/1116 | 53.14% | 1.136592 | 805/1512 | 53.24% | 1.091008 |
| Slope 0.11; half 15; weighted share 0.65; global share 0.575 | 598/1116 | 53.58% | 1.136390 | 785/1512 | 51.92% | 1.091160 |
| Slope 0.11; half 15; weighted share 0.65; global share 0.65 | 597/1116 | 53.49% | 1.136275 | 785/1512 | 51.92% | 1.091395 |
| Slope 0.11; half 15; weighted share 0.7; global share 0.35 | 589/1116 | 52.78% | 1.137433 | 805/1512 | 53.24% | 1.091005 |
| Slope 0.11; half 15; weighted share 0.7; global share 0.425 | 593/1116 | 53.14% | 1.137001 | 805/1512 | 53.24% | 1.090931 |
| Slope 0.11; half 15; weighted share 0.7; global share 0.5 | 593/1116 | 53.14% | 1.136680 | 804/1512 | 53.17% | 1.090941 |
| Slope 0.11; half 15; weighted share 0.7; global share 0.575 | 598/1116 | 53.58% | 1.136474 | 789/1512 | 52.18% | 1.091100 |
| Slope 0.11; half 15; weighted share 0.7; global share 0.65 | 597/1116 | 53.49% | 1.136338 | 779/1512 | 51.52% | 1.091353 |
| Slope 0.11; half 15; weighted share 0.75; global share 0.35 | 589/1116 | 52.78% | 1.137581 | 804/1512 | 53.17% | 1.090932 |
| Slope 0.11; half 15; weighted share 0.75; global share 0.425 | 591/1116 | 52.96% | 1.137129 | 805/1512 | 53.24% | 1.090864 |
| Slope 0.11; half 15; weighted share 0.75; global share 0.5 | 595/1116 | 53.32% | 1.136774 | 803/1512 | 53.11% | 1.090881 |
| Slope 0.11; half 15; weighted share 0.75; global share 0.575 | 596/1116 | 53.41% | 1.136558 | 789/1512 | 52.18% | 1.091046 |
| Slope 0.11; half 15; weighted share 0.75; global share 0.65 | 595/1116 | 53.32% | 1.136406 | 783/1512 | 51.79% | 1.091312 |
| Slope 0.11; half 15; weighted share 0.8; global share 0.35 | 584/1116 | 52.33% | 1.137739 | 804/1512 | 53.17% | 1.090860 |
| Slope 0.11; half 15; weighted share 0.8; global share 0.425 | 586/1116 | 52.51% | 1.137260 | 806/1512 | 53.31% | 1.090803 |
| Slope 0.11; half 15; weighted share 0.8; global share 0.5 | 597/1116 | 53.49% | 1.136886 | 804/1512 | 53.17% | 1.090824 |
| Slope 0.11; half 15; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136643 | 791/1512 | 52.31% | 1.090998 |
| Slope 0.11; half 15; weighted share 0.8; global share 0.65 | 597/1116 | 53.49% | 1.136481 | 780/1512 | 51.59% | 1.091273 |
| Slope 0.11; half 15; weighted share 0.85; global share 0.35 | 585/1116 | 52.42% | 1.137924 | 804/1512 | 53.17% | 1.090797 |
| Slope 0.11; half 15; weighted share 0.85; global share 0.425 | 589/1116 | 52.78% | 1.137396 | 805/1512 | 53.24% | 1.090753 |
| Slope 0.11; half 15; weighted share 0.85; global share 0.5 | 592/1116 | 53.05% | 1.137008 | 805/1512 | 53.24% | 1.090781 |
| Slope 0.11; half 15; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136732 | 790/1512 | 52.25% | 1.090957 |
| Slope 0.11; half 15; weighted share 0.85; global share 0.65 | 593/1116 | 53.14% | 1.136558 | 784/1512 | 51.85% | 1.091235 |
| Slope 0.11; half 15; weighted share 0.9; global share 0.35 | 584/1116 | 52.33% | 1.138132 | 805/1512 | 53.24% | 1.090737 |
| Slope 0.11; half 15; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.137536 | 805/1512 | 53.24% | 1.090709 |
| Slope 0.11; half 15; weighted share 0.9; global share 0.5 | 587/1116 | 52.60% | 1.137142 | 805/1512 | 53.24% | 1.090745 |
| Slope 0.11; half 15; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136826 | 790/1512 | 52.25% | 1.090923 |
| Slope 0.11; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136634 | 788/1512 | 52.12% | 1.091199 |
| Slope 0.11; half 15; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.138592 | 805/1512 | 53.24% | 1.090682 |
| Slope 0.11; half 15; weighted share 1; global share 0.425 | 587/1116 | 52.60% | 1.137895 | 805/1512 | 53.24% | 1.090642 |
| Slope 0.11; half 15; weighted share 1; global share 0.5 | 587/1116 | 52.60% | 1.137424 | 806/1512 | 53.31% | 1.090692 |
| Slope 0.11; half 15; weighted share 1; global share 0.575 | 591/1116 | 52.96% | 1.137044 | 790/1512 | 52.25% | 1.090865 |
| Slope 0.11; half 15; weighted share 1; global share 0.65 | 593/1116 | 53.14% | 1.136788 | 788/1512 | 52.12% | 1.091128 |
| Slope 0.11; half 20; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136465 | 803/1512 | 53.11% | 1.091350 |
| Slope 0.11; half 20; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136158 | 801/1512 | 52.98% | 1.091272 |
| Slope 0.11; half 20; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.135984 | 794/1512 | 52.51% | 1.091239 |
| Slope 0.11; half 20; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.135922 | 780/1512 | 51.59% | 1.091318 |
| Slope 0.11; half 20; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.135989 | 771/1512 | 50.99% | 1.091481 |
| Slope 0.11; half 20; weighted share 0.6; global share 0.35 | 604/1116 | 54.12% | 1.136554 | 803/1512 | 53.11% | 1.091115 |
| Slope 0.11; half 20; weighted share 0.6; global share 0.425 | 606/1116 | 54.30% | 1.136242 | 804/1512 | 53.17% | 1.091041 |
| Slope 0.11; half 20; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136048 | 802/1512 | 53.04% | 1.091038 |
| Slope 0.11; half 20; weighted share 0.6; global share 0.575 | 615/1116 | 55.11% | 1.135923 | 782/1512 | 51.72% | 1.091165 |
| Slope 0.11; half 20; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.135985 | 777/1512 | 51.39% | 1.091374 |
| Slope 0.11; half 20; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136610 | 804/1512 | 53.17% | 1.091008 |
| Slope 0.11; half 20; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136288 | 804/1512 | 53.17% | 1.090941 |
| Slope 0.11; half 20; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136090 | 803/1512 | 53.11% | 1.090943 |
| Slope 0.11; half 20; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.135958 | 779/1512 | 51.52% | 1.091094 |
| Slope 0.11; half 20; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.135986 | 780/1512 | 51.59% | 1.091320 |
| Slope 0.11; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136685 | 805/1512 | 53.24% | 1.090903 |
| Slope 0.11; half 20; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136339 | 803/1512 | 53.11% | 1.090840 |
| Slope 0.11; half 20; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136136 | 805/1512 | 53.24% | 1.090855 |
| Slope 0.11; half 20; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136002 | 785/1512 | 51.92% | 1.091024 |
| Slope 0.11; half 20; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.135991 | 784/1512 | 51.85% | 1.091267 |
| Slope 0.11; half 20; weighted share 0.75; global share 0.35 | 595/1116 | 53.32% | 1.136764 | 805/1512 | 53.24% | 1.090807 |
| Slope 0.11; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136391 | 805/1512 | 53.24% | 1.090747 |
| Slope 0.11; half 20; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136181 | 804/1512 | 53.17% | 1.090776 |
| Slope 0.11; half 20; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136046 | 789/1512 | 52.18% | 1.090957 |
| Slope 0.11; half 20; weighted share 0.75; global share 0.65 | 600/1116 | 53.76% | 1.136000 | 779/1512 | 51.52% | 1.091218 |
| Slope 0.11; half 20; weighted share 0.8; global share 0.35 | 595/1116 | 53.32% | 1.136844 | 804/1512 | 53.17% | 1.090715 |
| Slope 0.11; half 20; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136446 | 805/1512 | 53.24% | 1.090663 |
| Slope 0.11; half 20; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136227 | 804/1512 | 53.17% | 1.090703 |
| Slope 0.11; half 20; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136092 | 788/1512 | 52.12% | 1.090892 |
| Slope 0.11; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136022 | 783/1512 | 51.79% | 1.091168 |
| Slope 0.11; half 20; weighted share 0.85; global share 0.35 | 592/1116 | 53.05% | 1.136924 | 804/1512 | 53.17% | 1.090624 |
| Slope 0.11; half 20; weighted share 0.85; global share 0.425 | 590/1116 | 52.87% | 1.136519 | 806/1512 | 53.31% | 1.090586 |
| Slope 0.11; half 20; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136282 | 803/1512 | 53.11% | 1.090634 |
| Slope 0.11; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136140 | 791/1512 | 52.31% | 1.090827 |
| Slope 0.11; half 20; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136066 | 779/1512 | 51.52% | 1.091120 |
| Slope 0.11; half 20; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.137026 | 804/1512 | 53.17% | 1.090534 |
| Slope 0.11; half 20; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.136598 | 806/1512 | 53.31% | 1.090518 |
| Slope 0.11; half 20; weighted share 0.9; global share 0.5 | 597/1116 | 53.49% | 1.136341 | 805/1512 | 53.24% | 1.090573 |
| Slope 0.11; half 20; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136189 | 791/1512 | 52.31% | 1.090769 |
| Slope 0.11; half 20; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136111 | 783/1512 | 51.79% | 1.091072 |
| Slope 0.11; half 20; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137294 | 805/1512 | 53.24% | 1.090384 |
| Slope 0.11; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136773 | 805/1512 | 53.24% | 1.090393 |
| Slope 0.11; half 20; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136478 | 806/1512 | 53.31% | 1.090469 |
| Slope 0.11; half 20; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136288 | 789/1512 | 52.18% | 1.090674 |
| Slope 0.11; half 20; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136202 | 786/1512 | 51.98% | 1.090976 |
| Slope 0.11; half 25; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136656 | 805/1512 | 53.24% | 1.091557 |
| Slope 0.11; half 25; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136308 | 803/1512 | 53.11% | 1.091442 |
| Slope 0.11; half 25; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136144 | 798/1512 | 52.78% | 1.091373 |
| Slope 0.11; half 25; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136093 | 780/1512 | 51.59% | 1.091407 |
| Slope 0.11; half 25; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136138 | 771/1512 | 50.99% | 1.091527 |
| Slope 0.11; half 25; weighted share 0.6; global share 0.35 | 604/1116 | 54.12% | 1.136760 | 802/1512 | 53.04% | 1.091352 |
| Slope 0.11; half 25; weighted share 0.6; global share 0.425 | 605/1116 | 54.21% | 1.136409 | 806/1512 | 53.31% | 1.091233 |
| Slope 0.11; half 25; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136190 | 804/1512 | 53.17% | 1.091190 |
| Slope 0.11; half 25; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.136105 | 782/1512 | 51.72% | 1.091263 |
| Slope 0.11; half 25; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136136 | 776/1512 | 51.32% | 1.091421 |
| Slope 0.11; half 25; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136827 | 804/1512 | 53.17% | 1.091255 |
| Slope 0.11; half 25; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136464 | 804/1512 | 53.17% | 1.091141 |
| Slope 0.11; half 25; weighted share 0.65; global share 0.5 | 605/1116 | 54.21% | 1.136238 | 802/1512 | 53.04% | 1.091104 |
| Slope 0.11; half 25; weighted share 0.65; global share 0.575 | 612/1116 | 54.84% | 1.136118 | 779/1512 | 51.52% | 1.091195 |
| Slope 0.11; half 25; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136147 | 778/1512 | 51.46% | 1.091368 |
| Slope 0.11; half 25; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136894 | 804/1512 | 53.17% | 1.091165 |
| Slope 0.11; half 25; weighted share 0.7; global share 0.425 | 598/1116 | 53.58% | 1.136524 | 803/1512 | 53.11% | 1.091053 |
| Slope 0.11; half 25; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136288 | 805/1512 | 53.24% | 1.091018 |
| Slope 0.11; half 25; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136143 | 783/1512 | 51.79% | 1.091128 |
| Slope 0.11; half 25; weighted share 0.7; global share 0.65 | 605/1116 | 54.21% | 1.136159 | 780/1512 | 51.59% | 1.091317 |
| Slope 0.11; half 25; weighted share 0.75; global share 0.35 | 594/1116 | 53.23% | 1.136962 | 805/1512 | 53.24% | 1.091075 |
| Slope 0.11; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136585 | 804/1512 | 53.17% | 1.090965 |
| Slope 0.11; half 25; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136342 | 805/1512 | 53.24% | 1.090940 |
| Slope 0.11; half 25; weighted share 0.75; global share 0.575 | 604/1116 | 54.12% | 1.136181 | 791/1512 | 52.31% | 1.091062 |
| Slope 0.11; half 25; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136177 | 785/1512 | 51.92% | 1.091268 |
| Slope 0.11; half 25; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137029 | 804/1512 | 53.17% | 1.090995 |
| Slope 0.11; half 25; weighted share 0.8; global share 0.425 | 597/1116 | 53.49% | 1.136646 | 805/1512 | 53.24% | 1.090889 |
| Slope 0.11; half 25; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136395 | 804/1512 | 53.17% | 1.090869 |
| Slope 0.11; half 25; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136232 | 787/1512 | 52.05% | 1.090996 |
| Slope 0.11; half 25; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136198 | 782/1512 | 51.72% | 1.091220 |
| Slope 0.11; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137107 | 804/1512 | 53.17% | 1.090915 |
| Slope 0.11; half 25; weighted share 0.85; global share 0.425 | 591/1116 | 52.96% | 1.136707 | 806/1512 | 53.31% | 1.090818 |
| Slope 0.11; half 25; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136453 | 803/1512 | 53.11% | 1.090803 |
| Slope 0.11; half 25; weighted share 0.85; global share 0.575 | 602/1116 | 53.94% | 1.136283 | 789/1512 | 52.18% | 1.090930 |
| Slope 0.11; half 25; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136224 | 779/1512 | 51.52% | 1.091173 |
| Slope 0.11; half 25; weighted share 0.9; global share 0.35 | 591/1116 | 52.96% | 1.137216 | 804/1512 | 53.17% | 1.090836 |
| Slope 0.11; half 25; weighted share 0.9; global share 0.425 | 591/1116 | 52.96% | 1.136769 | 806/1512 | 53.31% | 1.090749 |
| Slope 0.11; half 25; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136515 | 804/1512 | 53.17% | 1.090739 |
| Slope 0.11; half 25; weighted share 0.9; global share 0.575 | 603/1116 | 54.03% | 1.136333 | 791/1512 | 52.31% | 1.090867 |
| Slope 0.11; half 25; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136253 | 781/1512 | 51.65% | 1.091127 |
| Slope 0.11; half 25; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137473 | 805/1512 | 53.24% | 1.090689 |
| Slope 0.11; half 25; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136920 | 805/1512 | 53.24% | 1.090628 |
| Slope 0.11; half 25; weighted share 1; global share 0.5 | 592/1116 | 53.05% | 1.136648 | 805/1512 | 53.24% | 1.090627 |
| Slope 0.11; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136439 | 790/1512 | 52.25% | 1.090765 |
| Slope 0.11; half 25; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136319 | 788/1512 | 52.12% | 1.091036 |
| Slope 0.11; half 30; weighted share 0.5; global share 0.35 | 611/1116 | 54.75% | 1.136778 | 805/1512 | 53.24% | 1.091567 |
| Slope 0.11; half 30; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136439 | 803/1512 | 53.11% | 1.091451 |
| Slope 0.11; half 30; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136277 | 798/1512 | 52.78% | 1.091380 |
| Slope 0.11; half 30; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136198 | 780/1512 | 51.59% | 1.091412 |
| Slope 0.11; half 30; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136215 | 771/1512 | 50.99% | 1.091529 |
| Slope 0.11; half 30; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136871 | 802/1512 | 53.04% | 1.091364 |
| Slope 0.11; half 30; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136526 | 806/1512 | 53.31% | 1.091243 |
| Slope 0.11; half 30; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136325 | 804/1512 | 53.17% | 1.091198 |
| Slope 0.11; half 30; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136225 | 782/1512 | 51.72% | 1.091268 |
| Slope 0.11; half 30; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136226 | 776/1512 | 51.32% | 1.091423 |
| Slope 0.11; half 30; weighted share 0.65; global share 0.35 | 602/1116 | 53.94% | 1.136927 | 804/1512 | 53.17% | 1.091268 |
| Slope 0.11; half 30; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136570 | 804/1512 | 53.17% | 1.091152 |
| Slope 0.11; half 30; weighted share 0.65; global share 0.5 | 604/1116 | 54.12% | 1.136363 | 802/1512 | 53.04% | 1.091111 |
| Slope 0.11; half 30; weighted share 0.65; global share 0.575 | 610/1116 | 54.66% | 1.136241 | 779/1512 | 51.52% | 1.091200 |
| Slope 0.11; half 30; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136245 | 778/1512 | 51.46% | 1.091371 |
| Slope 0.11; half 30; weighted share 0.7; global share 0.35 | 599/1116 | 53.67% | 1.136984 | 804/1512 | 53.17% | 1.091179 |
| Slope 0.11; half 30; weighted share 0.7; global share 0.425 | 600/1116 | 53.76% | 1.136619 | 803/1512 | 53.11% | 1.091064 |
| Slope 0.11; half 30; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136404 | 805/1512 | 53.24% | 1.091026 |
| Slope 0.11; half 30; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136262 | 783/1512 | 51.79% | 1.091134 |
| Slope 0.11; half 30; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.136264 | 780/1512 | 51.59% | 1.091320 |
| Slope 0.11; half 30; weighted share 0.75; global share 0.35 | 600/1116 | 53.76% | 1.137047 | 805/1512 | 53.24% | 1.091090 |
| Slope 0.11; half 30; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136669 | 804/1512 | 53.17% | 1.090977 |
| Slope 0.11; half 30; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136448 | 805/1512 | 53.24% | 1.090949 |
| Slope 0.11; half 30; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136295 | 791/1512 | 52.31% | 1.091067 |
| Slope 0.11; half 30; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136285 | 785/1512 | 51.92% | 1.091271 |
| Slope 0.11; half 30; weighted share 0.8; global share 0.35 | 598/1116 | 53.58% | 1.137115 | 804/1512 | 53.17% | 1.091011 |
| Slope 0.11; half 30; weighted share 0.8; global share 0.425 | 601/1116 | 53.85% | 1.136723 | 805/1512 | 53.24% | 1.090901 |
| Slope 0.11; half 30; weighted share 0.8; global share 0.5 | 601/1116 | 53.85% | 1.136492 | 804/1512 | 53.17% | 1.090879 |
| Slope 0.11; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136341 | 787/1512 | 52.05% | 1.091001 |
| Slope 0.11; half 30; weighted share 0.8; global share 0.65 | 601/1116 | 53.85% | 1.136307 | 782/1512 | 51.72% | 1.091222 |
| Slope 0.11; half 30; weighted share 0.85; global share 0.35 | 596/1116 | 53.41% | 1.137193 | 804/1512 | 53.17% | 1.090932 |
| Slope 0.11; half 30; weighted share 0.85; global share 0.425 | 599/1116 | 53.67% | 1.136783 | 806/1512 | 53.31% | 1.090830 |
| Slope 0.11; half 30; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136544 | 803/1512 | 53.11% | 1.090813 |
| Slope 0.11; half 30; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136387 | 789/1512 | 52.18% | 1.090935 |
| Slope 0.11; half 30; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136331 | 779/1512 | 51.52% | 1.091176 |
| Slope 0.11; half 30; weighted share 0.9; global share 0.35 | 595/1116 | 53.32% | 1.137280 | 804/1512 | 53.17% | 1.090854 |
| Slope 0.11; half 30; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136844 | 806/1512 | 53.31% | 1.090762 |
| Slope 0.11; half 30; weighted share 0.9; global share 0.5 | 600/1116 | 53.76% | 1.136600 | 804/1512 | 53.17% | 1.090750 |
| Slope 0.11; half 30; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136438 | 791/1512 | 52.31% | 1.090873 |
| Slope 0.11; half 30; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.136357 | 781/1512 | 51.65% | 1.091129 |
| Slope 0.11; half 30; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.137455 | 805/1512 | 53.24% | 1.090708 |
| Slope 0.11; half 30; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136978 | 805/1512 | 53.24% | 1.090643 |
| Slope 0.11; half 30; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136729 | 805/1512 | 53.24% | 1.090639 |
| Slope 0.11; half 30; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136542 | 790/1512 | 52.25% | 1.090772 |
| Slope 0.11; half 30; weighted share 1; global share 0.65 | 597/1116 | 53.49% | 1.136424 | 788/1512 | 52.12% | 1.091038 |
| Slope 0.11; half 35; weighted share 0.5; global share 0.35 | 612/1116 | 54.84% | 1.136780 | 804/1512 | 53.17% | 1.091696 |
| Slope 0.11; half 35; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136446 | 800/1512 | 52.91% | 1.091571 |
| Slope 0.11; half 35; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136288 | 797/1512 | 52.71% | 1.091475 |
| Slope 0.11; half 35; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.136198 | 778/1512 | 51.46% | 1.091489 |
| Slope 0.11; half 35; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136161 | 772/1512 | 51.06% | 1.091580 |
| Slope 0.11; half 35; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136862 | 803/1512 | 53.11% | 1.091511 |
| Slope 0.11; half 35; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136528 | 803/1512 | 53.11% | 1.091380 |
| Slope 0.11; half 35; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136331 | 798/1512 | 52.78% | 1.091312 |
| Slope 0.11; half 35; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136210 | 787/1512 | 52.05% | 1.091359 |
| Slope 0.11; half 35; weighted share 0.6; global share 0.65 | 615/1116 | 55.11% | 1.136158 | 772/1512 | 51.06% | 1.091483 |
| Slope 0.11; half 35; weighted share 0.65; global share 0.35 | 603/1116 | 54.03% | 1.136908 | 802/1512 | 53.04% | 1.091424 |
| Slope 0.11; half 35; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136569 | 805/1512 | 53.24% | 1.091292 |
| Slope 0.11; half 35; weighted share 0.65; global share 0.5 | 605/1116 | 54.21% | 1.136368 | 803/1512 | 53.11% | 1.091234 |
| Slope 0.11; half 35; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136216 | 781/1512 | 51.65% | 1.091298 |
| Slope 0.11; half 35; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136167 | 777/1512 | 51.39% | 1.091435 |
| Slope 0.11; half 35; weighted share 0.7; global share 0.35 | 600/1116 | 53.76% | 1.136955 | 804/1512 | 53.17% | 1.091342 |
| Slope 0.11; half 35; weighted share 0.7; global share 0.425 | 601/1116 | 53.85% | 1.136611 | 804/1512 | 53.17% | 1.091213 |
| Slope 0.11; half 35; weighted share 0.7; global share 0.5 | 600/1116 | 53.76% | 1.136404 | 802/1512 | 53.04% | 1.091158 |
| Slope 0.11; half 35; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136222 | 781/1512 | 51.65% | 1.091238 |
| Slope 0.11; half 35; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136176 | 776/1512 | 51.32% | 1.091388 |
| Slope 0.11; half 35; weighted share 0.75; global share 0.35 | 601/1116 | 53.85% | 1.137003 | 804/1512 | 53.17% | 1.091264 |
| Slope 0.11; half 35; weighted share 0.75; global share 0.425 | 601/1116 | 53.85% | 1.136653 | 803/1512 | 53.11% | 1.091135 |
| Slope 0.11; half 35; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136441 | 805/1512 | 53.24% | 1.091082 |
| Slope 0.11; half 35; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136240 | 786/1512 | 51.98% | 1.091178 |
| Slope 0.11; half 35; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136186 | 779/1512 | 51.52% | 1.091343 |
| Slope 0.11; half 35; weighted share 0.8; global share 0.35 | 599/1116 | 53.67% | 1.137055 | 805/1512 | 53.24% | 1.091187 |
| Slope 0.11; half 35; weighted share 0.8; global share 0.425 | 602/1116 | 53.94% | 1.136698 | 804/1512 | 53.17% | 1.091061 |
| Slope 0.11; half 35; weighted share 0.8; global share 0.5 | 603/1116 | 54.03% | 1.136477 | 804/1512 | 53.17% | 1.091013 |
| Slope 0.11; half 35; weighted share 0.8; global share 0.575 | 600/1116 | 53.76% | 1.136271 | 790/1512 | 52.25% | 1.091118 |
| Slope 0.11; half 35; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.136196 | 784/1512 | 51.85% | 1.091300 |
| Slope 0.11; half 35; weighted share 0.85; global share 0.35 | 596/1116 | 53.41% | 1.137118 | 804/1512 | 53.17% | 1.091120 |
| Slope 0.11; half 35; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136745 | 805/1512 | 53.24% | 1.090998 |
| Slope 0.11; half 35; weighted share 0.85; global share 0.5 | 602/1116 | 53.94% | 1.136517 | 804/1512 | 53.17% | 1.090954 |
| Slope 0.11; half 35; weighted share 0.85; global share 0.575 | 599/1116 | 53.67% | 1.136302 | 787/1512 | 52.05% | 1.091058 |
| Slope 0.11; half 35; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136206 | 782/1512 | 51.72% | 1.091257 |
| Slope 0.11; half 35; weighted share 0.9; global share 0.35 | 596/1116 | 53.41% | 1.137189 | 804/1512 | 53.17% | 1.091052 |
| Slope 0.11; half 35; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136791 | 806/1512 | 53.31% | 1.090936 |
| Slope 0.11; half 35; weighted share 0.9; global share 0.5 | 601/1116 | 53.85% | 1.136558 | 803/1512 | 53.11% | 1.090899 |
| Slope 0.11; half 35; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136338 | 789/1512 | 52.18% | 1.090998 |
| Slope 0.11; half 35; weighted share 0.9; global share 0.65 | 599/1116 | 53.67% | 1.136217 | 781/1512 | 51.65% | 1.091215 |
| Slope 0.11; half 35; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.137332 | 804/1512 | 53.17% | 1.090928 |
| Slope 0.11; half 35; weighted share 1; global share 0.425 | 601/1116 | 53.85% | 1.136889 | 805/1512 | 53.24% | 1.090824 |
| Slope 0.11; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136639 | 805/1512 | 53.24% | 1.090793 |
| Slope 0.11; half 35; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136411 | 790/1512 | 52.25% | 1.090894 |
| Slope 0.11; half 35; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136251 | 783/1512 | 51.79% | 1.091130 |
| Slope 0.11; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136853 | 804/1512 | 53.17% | 1.091696 |
| Slope 0.11; half 40; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136491 | 800/1512 | 52.91% | 1.091571 |
| Slope 0.11; half 40; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136341 | 797/1512 | 52.71% | 1.091475 |
| Slope 0.11; half 40; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136231 | 778/1512 | 51.46% | 1.091489 |
| Slope 0.11; half 40; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136182 | 772/1512 | 51.06% | 1.091580 |
| Slope 0.11; half 40; weighted share 0.6; global share 0.35 | 610/1116 | 54.66% | 1.136884 | 803/1512 | 53.11% | 1.091511 |
| Slope 0.11; half 40; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136537 | 803/1512 | 53.11% | 1.091380 |
| Slope 0.11; half 40; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136332 | 798/1512 | 52.78% | 1.091312 |
| Slope 0.11; half 40; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136220 | 787/1512 | 52.05% | 1.091359 |
| Slope 0.11; half 40; weighted share 0.6; global share 0.65 | 615/1116 | 55.11% | 1.136164 | 772/1512 | 51.06% | 1.091483 |
| Slope 0.11; half 40; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136910 | 802/1512 | 53.04% | 1.091424 |
| Slope 0.11; half 40; weighted share 0.65; global share 0.425 | 613/1116 | 54.93% | 1.136561 | 805/1512 | 53.24% | 1.091292 |
| Slope 0.11; half 40; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136349 | 803/1512 | 53.11% | 1.091234 |
| Slope 0.11; half 40; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136215 | 781/1512 | 51.65% | 1.091298 |
| Slope 0.11; half 40; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136163 | 777/1512 | 51.39% | 1.091435 |
| Slope 0.11; half 40; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136937 | 804/1512 | 53.17% | 1.091342 |
| Slope 0.11; half 40; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.136585 | 804/1512 | 53.17% | 1.091213 |
| Slope 0.11; half 40; weighted share 0.7; global share 0.5 | 609/1116 | 54.57% | 1.136370 | 802/1512 | 53.04% | 1.091158 |
| Slope 0.11; half 40; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.136217 | 781/1512 | 51.65% | 1.091238 |
| Slope 0.11; half 40; weighted share 0.7; global share 0.65 | 617/1116 | 55.29% | 1.136172 | 776/1512 | 51.32% | 1.091388 |
| Slope 0.11; half 40; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.136964 | 804/1512 | 53.17% | 1.091264 |
| Slope 0.11; half 40; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136609 | 803/1512 | 53.11% | 1.091135 |
| Slope 0.11; half 40; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.136397 | 805/1512 | 53.24% | 1.091082 |
| Slope 0.11; half 40; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136222 | 786/1512 | 51.98% | 1.091178 |
| Slope 0.11; half 40; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136182 | 779/1512 | 51.52% | 1.091343 |
| Slope 0.11; half 40; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136996 | 805/1512 | 53.24% | 1.091187 |
| Slope 0.11; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136644 | 804/1512 | 53.17% | 1.091061 |
| Slope 0.11; half 40; weighted share 0.8; global share 0.5 | 611/1116 | 54.75% | 1.136430 | 804/1512 | 53.17% | 1.091013 |
| Slope 0.11; half 40; weighted share 0.8; global share 0.575 | 611/1116 | 54.75% | 1.136233 | 790/1512 | 52.25% | 1.091118 |
| Slope 0.11; half 40; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136192 | 784/1512 | 51.85% | 1.091300 |
| Slope 0.11; half 40; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.137042 | 804/1512 | 53.17% | 1.091120 |
| Slope 0.11; half 40; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136687 | 805/1512 | 53.24% | 1.090998 |
| Slope 0.11; half 40; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136467 | 804/1512 | 53.17% | 1.090954 |
| Slope 0.11; half 40; weighted share 0.85; global share 0.575 | 606/1116 | 54.30% | 1.136260 | 787/1512 | 52.05% | 1.091058 |
| Slope 0.11; half 40; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136202 | 782/1512 | 51.72% | 1.091257 |
| Slope 0.11; half 40; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.137090 | 804/1512 | 53.17% | 1.091052 |
| Slope 0.11; half 40; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136731 | 806/1512 | 53.31% | 1.090936 |
| Slope 0.11; half 40; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136505 | 803/1512 | 53.11% | 1.090899 |
| Slope 0.11; half 40; weighted share 0.9; global share 0.575 | 603/1116 | 54.03% | 1.136293 | 789/1512 | 52.18% | 1.090998 |
| Slope 0.11; half 40; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136211 | 781/1512 | 51.65% | 1.091215 |
| Slope 0.11; half 40; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137222 | 804/1512 | 53.17% | 1.090928 |
| Slope 0.11; half 40; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136817 | 805/1512 | 53.24% | 1.090824 |
| Slope 0.11; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136580 | 805/1512 | 53.24% | 1.090793 |
| Slope 0.11; half 40; weighted share 1; global share 0.575 | 600/1116 | 53.76% | 1.136361 | 790/1512 | 52.25% | 1.090894 |
| Slope 0.11; half 40; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136235 | 783/1512 | 51.79% | 1.091130 |
| Slope 0.11; half 45; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136635 | 788/1512 | 52.12% | 1.092710 |
| Slope 0.11; half 45; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136382 | 787/1512 | 52.05% | 1.092459 |
| Slope 0.11; half 45; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136296 | 786/1512 | 51.98% | 1.092247 |
| Slope 0.11; half 45; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136225 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 45; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136189 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.11; half 45; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136572 | 788/1512 | 52.12% | 1.092689 |
| Slope 0.11; half 45; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136337 | 787/1512 | 52.05% | 1.092445 |
| Slope 0.11; half 45; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136258 | 786/1512 | 51.98% | 1.092237 |
| Slope 0.11; half 45; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136192 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 45; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136173 | 771/1512 | 50.99% | 1.092121 |
| Slope 0.11; half 45; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136552 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.11; half 45; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136314 | 787/1512 | 52.05% | 1.092438 |
| Slope 0.11; half 45; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136239 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.11; half 45; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136176 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 45; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136173 | 771/1512 | 50.99% | 1.092124 |
| Slope 0.11; half 45; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136532 | 788/1512 | 52.12% | 1.092669 |
| Slope 0.11; half 45; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136295 | 787/1512 | 52.05% | 1.092431 |
| Slope 0.11; half 45; weighted share 0.7; global share 0.5 | 610/1116 | 54.66% | 1.136220 | 786/1512 | 51.98% | 1.092227 |
| Slope 0.11; half 45; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136167 | 772/1512 | 51.06% | 1.092133 |
| Slope 0.11; half 45; weighted share 0.7; global share 0.65 | 616/1116 | 55.20% | 1.136173 | 771/1512 | 50.99% | 1.092128 |
| Slope 0.11; half 45; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.136514 | 788/1512 | 52.12% | 1.092661 |
| Slope 0.11; half 45; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136278 | 787/1512 | 52.05% | 1.092425 |
| Slope 0.11; half 45; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136207 | 786/1512 | 51.98% | 1.092222 |
| Slope 0.11; half 45; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136162 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 45; weighted share 0.75; global share 0.65 | 612/1116 | 54.84% | 1.136174 | 771/1512 | 50.99% | 1.092131 |
| Slope 0.11; half 45; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136499 | 788/1512 | 52.12% | 1.092654 |
| Slope 0.11; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136272 | 787/1512 | 52.05% | 1.092418 |
| Slope 0.11; half 45; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136201 | 786/1512 | 51.98% | 1.092216 |
| Slope 0.11; half 45; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136156 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 45; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136175 | 771/1512 | 50.99% | 1.092134 |
| Slope 0.11; half 45; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136499 | 788/1512 | 52.12% | 1.092646 |
| Slope 0.11; half 45; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136274 | 787/1512 | 52.05% | 1.092411 |
| Slope 0.11; half 45; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136198 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.11; half 45; weighted share 0.85; global share 0.575 | 607/1116 | 54.39% | 1.136151 | 772/1512 | 51.06% | 1.092131 |
| Slope 0.11; half 45; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136176 | 771/1512 | 50.99% | 1.092138 |
| Slope 0.11; half 45; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136501 | 788/1512 | 52.12% | 1.092638 |
| Slope 0.11; half 45; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136276 | 787/1512 | 52.05% | 1.092404 |
| Slope 0.11; half 45; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136196 | 786/1512 | 51.98% | 1.092210 |
| Slope 0.11; half 45; weighted share 0.9; global share 0.575 | 604/1116 | 54.12% | 1.136150 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 45; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136177 | 771/1512 | 50.99% | 1.092141 |
| Slope 0.11; half 45; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136504 | 788/1512 | 52.12% | 1.092623 |
| Slope 0.11; half 45; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136281 | 787/1512 | 52.05% | 1.092391 |
| Slope 0.11; half 45; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136191 | 786/1512 | 51.98% | 1.092208 |
| Slope 0.11; half 45; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136151 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 45; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136183 | 771/1512 | 50.99% | 1.092149 |
| Slope 0.11; half 50; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136635 | 788/1512 | 52.12% | 1.092710 |
| Slope 0.11; half 50; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136382 | 787/1512 | 52.05% | 1.092459 |
| Slope 0.11; half 50; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136296 | 786/1512 | 51.98% | 1.092247 |
| Slope 0.11; half 50; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136225 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 50; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136189 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.11; half 50; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136572 | 788/1512 | 52.12% | 1.092689 |
| Slope 0.11; half 50; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136337 | 787/1512 | 52.05% | 1.092445 |
| Slope 0.11; half 50; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136258 | 786/1512 | 51.98% | 1.092237 |
| Slope 0.11; half 50; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136192 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 50; weighted share 0.6; global share 0.65 | 614/1116 | 55.02% | 1.136173 | 771/1512 | 50.99% | 1.092121 |
| Slope 0.11; half 50; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136552 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.11; half 50; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136314 | 787/1512 | 52.05% | 1.092438 |
| Slope 0.11; half 50; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136239 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.11; half 50; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136176 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 50; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136173 | 771/1512 | 50.99% | 1.092124 |
| Slope 0.11; half 50; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136532 | 788/1512 | 52.12% | 1.092669 |
| Slope 0.11; half 50; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136295 | 787/1512 | 52.05% | 1.092431 |
| Slope 0.11; half 50; weighted share 0.7; global share 0.5 | 610/1116 | 54.66% | 1.136220 | 786/1512 | 51.98% | 1.092227 |
| Slope 0.11; half 50; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136167 | 772/1512 | 51.06% | 1.092133 |
| Slope 0.11; half 50; weighted share 0.7; global share 0.65 | 616/1116 | 55.20% | 1.136173 | 771/1512 | 50.99% | 1.092128 |
| Slope 0.11; half 50; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.136514 | 788/1512 | 52.12% | 1.092661 |
| Slope 0.11; half 50; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136278 | 787/1512 | 52.05% | 1.092425 |
| Slope 0.11; half 50; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136207 | 786/1512 | 51.98% | 1.092222 |
| Slope 0.11; half 50; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136162 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 50; weighted share 0.75; global share 0.65 | 612/1116 | 54.84% | 1.136174 | 771/1512 | 50.99% | 1.092131 |
| Slope 0.11; half 50; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136499 | 788/1512 | 52.12% | 1.092654 |
| Slope 0.11; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136272 | 787/1512 | 52.05% | 1.092418 |
| Slope 0.11; half 50; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136201 | 786/1512 | 51.98% | 1.092216 |
| Slope 0.11; half 50; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136156 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 50; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136175 | 771/1512 | 50.99% | 1.092134 |
| Slope 0.11; half 50; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136499 | 788/1512 | 52.12% | 1.092646 |
| Slope 0.11; half 50; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136274 | 787/1512 | 52.05% | 1.092411 |
| Slope 0.11; half 50; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136198 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.11; half 50; weighted share 0.85; global share 0.575 | 607/1116 | 54.39% | 1.136151 | 772/1512 | 51.06% | 1.092131 |
| Slope 0.11; half 50; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136176 | 771/1512 | 50.99% | 1.092138 |
| Slope 0.11; half 50; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136501 | 788/1512 | 52.12% | 1.092638 |
| Slope 0.11; half 50; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136276 | 787/1512 | 52.05% | 1.092404 |
| Slope 0.11; half 50; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136196 | 786/1512 | 51.98% | 1.092210 |
| Slope 0.11; half 50; weighted share 0.9; global share 0.575 | 604/1116 | 54.12% | 1.136150 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 50; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136177 | 771/1512 | 50.99% | 1.092141 |
| Slope 0.11; half 50; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136504 | 788/1512 | 52.12% | 1.092623 |
| Slope 0.11; half 50; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136281 | 787/1512 | 52.05% | 1.092391 |
| Slope 0.11; half 50; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136191 | 786/1512 | 51.98% | 1.092208 |
| Slope 0.11; half 50; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136151 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 50; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136183 | 771/1512 | 50.99% | 1.092149 |
| Slope 0.11; half 60; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136576 | 788/1512 | 52.12% | 1.092710 |
| Slope 0.11; half 60; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136317 | 787/1512 | 52.05% | 1.092459 |
| Slope 0.11; half 60; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136235 | 786/1512 | 51.98% | 1.092247 |
| Slope 0.11; half 60; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136173 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 60; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136143 | 771/1512 | 50.99% | 1.092115 |
| Slope 0.11; half 60; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136502 | 788/1512 | 52.12% | 1.092689 |
| Slope 0.11; half 60; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136259 | 787/1512 | 52.05% | 1.092445 |
| Slope 0.11; half 60; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136185 | 786/1512 | 51.98% | 1.092237 |
| Slope 0.11; half 60; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136130 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 60; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136116 | 771/1512 | 50.99% | 1.092121 |
| Slope 0.11; half 60; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136476 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.11; half 60; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136230 | 787/1512 | 52.05% | 1.092438 |
| Slope 0.11; half 60; weighted share 0.65; global share 0.5 | 613/1116 | 54.93% | 1.136160 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.11; half 60; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136109 | 772/1512 | 51.06% | 1.092134 |
| Slope 0.11; half 60; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.136110 | 771/1512 | 50.99% | 1.092124 |
| Slope 0.11; half 60; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.136450 | 788/1512 | 52.12% | 1.092669 |
| Slope 0.11; half 60; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136204 | 787/1512 | 52.05% | 1.092431 |
| Slope 0.11; half 60; weighted share 0.7; global share 0.5 | 610/1116 | 54.66% | 1.136135 | 786/1512 | 51.98% | 1.092227 |
| Slope 0.11; half 60; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.136095 | 772/1512 | 51.06% | 1.092133 |
| Slope 0.11; half 60; weighted share 0.7; global share 0.65 | 614/1116 | 55.02% | 1.136104 | 771/1512 | 50.99% | 1.092128 |
| Slope 0.11; half 60; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.136425 | 788/1512 | 52.12% | 1.092661 |
| Slope 0.11; half 60; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136180 | 787/1512 | 52.05% | 1.092425 |
| Slope 0.11; half 60; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136116 | 786/1512 | 51.98% | 1.092222 |
| Slope 0.11; half 60; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.136084 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 60; weighted share 0.75; global share 0.65 | 609/1116 | 54.57% | 1.136099 | 771/1512 | 50.99% | 1.092131 |
| Slope 0.11; half 60; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136404 | 788/1512 | 52.12% | 1.092654 |
| Slope 0.11; half 60; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136167 | 787/1512 | 52.05% | 1.092418 |
| Slope 0.11; half 60; weighted share 0.8; global share 0.5 | 612/1116 | 54.84% | 1.136103 | 786/1512 | 51.98% | 1.092216 |
| Slope 0.11; half 60; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.136073 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 60; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136094 | 771/1512 | 50.99% | 1.092134 |
| Slope 0.11; half 60; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.136398 | 788/1512 | 52.12% | 1.092646 |
| Slope 0.11; half 60; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136162 | 787/1512 | 52.05% | 1.092411 |
| Slope 0.11; half 60; weighted share 0.85; global share 0.5 | 608/1116 | 54.48% | 1.136094 | 786/1512 | 51.98% | 1.092213 |
| Slope 0.11; half 60; weighted share 0.85; global share 0.575 | 607/1116 | 54.39% | 1.136063 | 772/1512 | 51.06% | 1.092131 |
| Slope 0.11; half 60; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.136089 | 771/1512 | 50.99% | 1.092138 |
| Slope 0.11; half 60; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.136394 | 788/1512 | 52.12% | 1.092638 |
| Slope 0.11; half 60; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136157 | 787/1512 | 52.05% | 1.092404 |
| Slope 0.11; half 60; weighted share 0.9; global share 0.5 | 605/1116 | 54.21% | 1.136086 | 786/1512 | 51.98% | 1.092210 |
| Slope 0.11; half 60; weighted share 0.9; global share 0.575 | 604/1116 | 54.12% | 1.136055 | 772/1512 | 51.06% | 1.092132 |
| Slope 0.11; half 60; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136084 | 771/1512 | 50.99% | 1.092141 |
| Slope 0.11; half 60; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136385 | 788/1512 | 52.12% | 1.092623 |
| Slope 0.11; half 60; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136148 | 787/1512 | 52.05% | 1.092391 |
| Slope 0.11; half 60; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136069 | 786/1512 | 51.98% | 1.092208 |
| Slope 0.11; half 60; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136041 | 772/1512 | 51.06% | 1.092137 |
| Slope 0.11; half 60; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136077 | 771/1512 | 50.99% | 1.092149 |
| Slope 0.11; half 80; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136243 | 788/1512 | 52.12% | 1.092782 |
| Slope 0.11; half 80; weighted share 0.5; global share 0.425 | 611/1116 | 54.75% | 1.136031 | 787/1512 | 52.05% | 1.092519 |
| Slope 0.11; half 80; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.135986 | 786/1512 | 51.98% | 1.092293 |
| Slope 0.11; half 80; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.135961 | 772/1512 | 51.06% | 1.092170 |
| Slope 0.11; half 80; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.135986 | 771/1512 | 50.99% | 1.092133 |
| Slope 0.11; half 80; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136085 | 788/1512 | 52.12% | 1.092775 |
| Slope 0.11; half 80; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.135915 | 787/1512 | 52.05% | 1.092517 |
| Slope 0.11; half 80; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.135886 | 786/1512 | 51.98% | 1.092292 |
| Slope 0.11; half 80; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.135876 | 772/1512 | 51.06% | 1.092174 |
| Slope 0.11; half 80; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.135922 | 771/1512 | 50.99% | 1.092143 |
| Slope 0.11; half 80; weighted share 0.65; global share 0.35 | 614/1116 | 55.02% | 1.136016 | 788/1512 | 52.12% | 1.092772 |
| Slope 0.11; half 80; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.135858 | 787/1512 | 52.05% | 1.092516 |
| Slope 0.11; half 80; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.135836 | 786/1512 | 51.98% | 1.092291 |
| Slope 0.11; half 80; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.135833 | 772/1512 | 51.06% | 1.092177 |
| Slope 0.11; half 80; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.135897 | 771/1512 | 50.99% | 1.092148 |
| Slope 0.11; half 80; weighted share 0.7; global share 0.35 | 614/1116 | 55.02% | 1.135951 | 788/1512 | 52.12% | 1.092768 |
| Slope 0.11; half 80; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.135800 | 787/1512 | 52.05% | 1.092515 |
| Slope 0.11; half 80; weighted share 0.7; global share 0.5 | 610/1116 | 54.66% | 1.135786 | 786/1512 | 51.98% | 1.092291 |
| Slope 0.11; half 80; weighted share 0.7; global share 0.575 | 614/1116 | 55.02% | 1.135798 | 772/1512 | 51.06% | 1.092179 |
| Slope 0.11; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135872 | 771/1512 | 50.99% | 1.092153 |
| Slope 0.11; half 80; weighted share 0.75; global share 0.35 | 614/1116 | 55.02% | 1.135887 | 788/1512 | 52.12% | 1.092768 |
| Slope 0.11; half 80; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.135743 | 787/1512 | 52.05% | 1.092515 |
| Slope 0.11; half 80; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.135742 | 786/1512 | 51.98% | 1.092290 |
| Slope 0.11; half 80; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.135766 | 772/1512 | 51.06% | 1.092182 |
| Slope 0.11; half 80; weighted share 0.75; global share 0.65 | 606/1116 | 54.30% | 1.135848 | 771/1512 | 50.99% | 1.092157 |
| Slope 0.11; half 80; weighted share 0.8; global share 0.35 | 615/1116 | 55.11% | 1.135827 | 788/1512 | 52.12% | 1.092767 |
| Slope 0.11; half 80; weighted share 0.8; global share 0.425 | 614/1116 | 55.02% | 1.135696 | 787/1512 | 52.05% | 1.092514 |
| Slope 0.11; half 80; weighted share 0.8; global share 0.5 | 614/1116 | 55.02% | 1.135704 | 786/1512 | 51.98% | 1.092289 |
| Slope 0.11; half 80; weighted share 0.8; global share 0.575 | 612/1116 | 54.84% | 1.135734 | 772/1512 | 51.06% | 1.092185 |
| Slope 0.11; half 80; weighted share 0.8; global share 0.65 | 606/1116 | 54.30% | 1.135825 | 771/1512 | 50.99% | 1.092162 |
| Slope 0.11; half 80; weighted share 0.85; global share 0.35 | 614/1116 | 55.02% | 1.135782 | 788/1512 | 52.12% | 1.092766 |
| Slope 0.11; half 80; weighted share 0.85; global share 0.425 | 614/1116 | 55.02% | 1.135658 | 787/1512 | 52.05% | 1.092513 |
| Slope 0.11; half 80; weighted share 0.85; global share 0.5 | 613/1116 | 54.93% | 1.135670 | 786/1512 | 51.98% | 1.092290 |
| Slope 0.11; half 80; weighted share 0.85; global share 0.575 | 611/1116 | 54.75% | 1.135703 | 772/1512 | 51.06% | 1.092187 |
| Slope 0.11; half 80; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.135801 | 771/1512 | 50.99% | 1.092167 |
| Slope 0.11; half 80; weighted share 0.9; global share 0.35 | 614/1116 | 55.02% | 1.135739 | 788/1512 | 52.12% | 1.092765 |
| Slope 0.11; half 80; weighted share 0.9; global share 0.425 | 614/1116 | 55.02% | 1.135620 | 787/1512 | 52.05% | 1.092512 |
| Slope 0.11; half 80; weighted share 0.9; global share 0.5 | 613/1116 | 54.93% | 1.135637 | 786/1512 | 51.98% | 1.092292 |
| Slope 0.11; half 80; weighted share 0.9; global share 0.575 | 612/1116 | 54.84% | 1.135674 | 772/1512 | 51.06% | 1.092192 |
| Slope 0.11; half 80; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.135778 | 771/1512 | 50.99% | 1.092172 |
| Slope 0.11; half 80; weighted share 1; global share 0.35 | 614/1116 | 55.02% | 1.135652 | 788/1512 | 52.12% | 1.092763 |
| Slope 0.11; half 80; weighted share 1; global share 0.425 | 615/1116 | 55.11% | 1.135543 | 787/1512 | 52.05% | 1.092511 |
| Slope 0.11; half 80; weighted share 1; global share 0.5 | 611/1116 | 54.75% | 1.135571 | 786/1512 | 51.98% | 1.092298 |
| Slope 0.11; half 80; weighted share 1; global share 0.575 | 613/1116 | 54.93% | 1.135618 | 772/1512 | 51.06% | 1.092203 |
| Slope 0.11; half 80; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.135734 | 771/1512 | 50.99% | 1.092183 |
| Slope 0.115; half 15; weighted share 0.5; global share 0.35 | 600/1116 | 53.76% | 1.136875 | 803/1512 | 53.11% | 1.091430 |
| Slope 0.115; half 15; weighted share 0.5; global share 0.425 | 599/1116 | 53.67% | 1.136554 | 803/1512 | 53.11% | 1.091327 |
| Slope 0.115; half 15; weighted share 0.5; global share 0.5 | 602/1116 | 53.94% | 1.136327 | 799/1512 | 52.84% | 1.091295 |
| Slope 0.115; half 15; weighted share 0.5; global share 0.575 | 602/1116 | 53.94% | 1.136163 | 785/1512 | 51.92% | 1.091385 |
| Slope 0.115; half 15; weighted share 0.5; global share 0.65 | 597/1116 | 53.49% | 1.136172 | 776/1512 | 51.32% | 1.091551 |
| Slope 0.115; half 15; weighted share 0.6; global share 0.35 | 595/1116 | 53.32% | 1.137127 | 804/1512 | 53.17% | 1.091213 |
| Slope 0.115; half 15; weighted share 0.6; global share 0.425 | 594/1116 | 53.23% | 1.136743 | 804/1512 | 53.17% | 1.091126 |
| Slope 0.115; half 15; weighted share 0.6; global share 0.5 | 594/1116 | 53.23% | 1.136489 | 802/1512 | 53.04% | 1.091114 |
| Slope 0.115; half 15; weighted share 0.6; global share 0.575 | 600/1116 | 53.76% | 1.136293 | 780/1512 | 51.59% | 1.091252 |
| Slope 0.115; half 15; weighted share 0.6; global share 0.65 | 599/1116 | 53.67% | 1.136212 | 783/1512 | 51.79% | 1.091464 |
| Slope 0.115; half 15; weighted share 0.65; global share 0.35 | 597/1116 | 53.49% | 1.137272 | 804/1512 | 53.17% | 1.091115 |
| Slope 0.115; half 15; weighted share 0.65; global share 0.425 | 593/1116 | 53.14% | 1.136854 | 803/1512 | 53.11% | 1.091040 |
| Slope 0.115; half 15; weighted share 0.65; global share 0.5 | 592/1116 | 53.05% | 1.136574 | 805/1512 | 53.24% | 1.091037 |
| Slope 0.115; half 15; weighted share 0.65; global share 0.575 | 599/1116 | 53.67% | 1.136372 | 785/1512 | 51.92% | 1.091187 |
| Slope 0.115; half 15; weighted share 0.65; global share 0.65 | 597/1116 | 53.49% | 1.136257 | 788/1512 | 52.12% | 1.091423 |
| Slope 0.115; half 15; weighted share 0.7; global share 0.35 | 592/1116 | 53.05% | 1.137416 | 805/1512 | 53.24% | 1.091032 |
| Slope 0.115; half 15; weighted share 0.7; global share 0.425 | 592/1116 | 53.05% | 1.136982 | 805/1512 | 53.24% | 1.090957 |
| Slope 0.115; half 15; weighted share 0.7; global share 0.5 | 595/1116 | 53.32% | 1.136664 | 804/1512 | 53.17% | 1.090971 |
| Slope 0.115; half 15; weighted share 0.7; global share 0.575 | 600/1116 | 53.76% | 1.136456 | 790/1512 | 52.25% | 1.091128 |
| Slope 0.115; half 15; weighted share 0.7; global share 0.65 | 599/1116 | 53.67% | 1.136321 | 782/1512 | 51.72% | 1.091382 |
| Slope 0.115; half 15; weighted share 0.75; global share 0.35 | 590/1116 | 52.87% | 1.137566 | 804/1512 | 53.17% | 1.090959 |
| Slope 0.115; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.137110 | 805/1512 | 53.24% | 1.090892 |
| Slope 0.115; half 15; weighted share 0.75; global share 0.5 | 596/1116 | 53.41% | 1.136758 | 804/1512 | 53.17% | 1.090911 |
| Slope 0.115; half 15; weighted share 0.75; global share 0.575 | 597/1116 | 53.49% | 1.136540 | 789/1512 | 52.18% | 1.091075 |
| Slope 0.115; half 15; weighted share 0.75; global share 0.65 | 594/1116 | 53.23% | 1.136394 | 785/1512 | 51.92% | 1.091340 |
| Slope 0.115; half 15; weighted share 0.8; global share 0.35 | 585/1116 | 52.42% | 1.137723 | 804/1512 | 53.17% | 1.090888 |
| Slope 0.115; half 15; weighted share 0.8; global share 0.425 | 587/1116 | 52.60% | 1.137242 | 806/1512 | 53.31% | 1.090833 |
| Slope 0.115; half 15; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136867 | 803/1512 | 53.11% | 1.090855 |
| Slope 0.115; half 15; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136625 | 792/1512 | 52.38% | 1.091026 |
| Slope 0.115; half 15; weighted share 0.8; global share 0.65 | 597/1116 | 53.49% | 1.136470 | 782/1512 | 51.72% | 1.091302 |
| Slope 0.115; half 15; weighted share 0.85; global share 0.35 | 584/1116 | 52.33% | 1.137915 | 804/1512 | 53.17% | 1.090825 |
| Slope 0.115; half 15; weighted share 0.85; global share 0.425 | 590/1116 | 52.87% | 1.137378 | 806/1512 | 53.31% | 1.090783 |
| Slope 0.115; half 15; weighted share 0.85; global share 0.5 | 592/1116 | 53.05% | 1.136989 | 805/1512 | 53.24% | 1.090811 |
| Slope 0.115; half 15; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136715 | 792/1512 | 52.38% | 1.090985 |
| Slope 0.115; half 15; weighted share 0.85; global share 0.65 | 594/1116 | 53.23% | 1.136546 | 786/1512 | 51.98% | 1.091266 |
| Slope 0.115; half 15; weighted share 0.9; global share 0.35 | 586/1116 | 52.51% | 1.138129 | 805/1512 | 53.24% | 1.090767 |
| Slope 0.115; half 15; weighted share 0.9; global share 0.425 | 590/1116 | 52.87% | 1.137519 | 805/1512 | 53.24% | 1.090742 |
| Slope 0.115; half 15; weighted share 0.9; global share 0.5 | 587/1116 | 52.60% | 1.137121 | 805/1512 | 53.24% | 1.090775 |
| Slope 0.115; half 15; weighted share 0.9; global share 0.575 | 597/1116 | 53.49% | 1.136809 | 791/1512 | 52.31% | 1.090952 |
| Slope 0.115; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136623 | 791/1512 | 52.31% | 1.091230 |
| Slope 0.115; half 15; weighted share 1; global share 0.35 | 583/1116 | 52.24% | 1.138587 | 805/1512 | 53.24% | 1.090711 |
| Slope 0.115; half 15; weighted share 1; global share 0.425 | 587/1116 | 52.60% | 1.137891 | 805/1512 | 53.24% | 1.090675 |
| Slope 0.115; half 15; weighted share 1; global share 0.5 | 587/1116 | 52.60% | 1.137404 | 806/1512 | 53.31% | 1.090726 |
| Slope 0.115; half 15; weighted share 1; global share 0.575 | 592/1116 | 53.05% | 1.137027 | 790/1512 | 52.25% | 1.090897 |
| Slope 0.115; half 15; weighted share 1; global share 0.65 | 594/1116 | 53.23% | 1.136776 | 791/1512 | 52.31% | 1.091160 |
| Slope 0.115; half 20; weighted share 0.5; global share 0.35 | 611/1116 | 54.75% | 1.136455 | 804/1512 | 53.17% | 1.091375 |
| Slope 0.115; half 20; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136148 | 801/1512 | 52.98% | 1.091299 |
| Slope 0.115; half 20; weighted share 0.5; global share 0.5 | 616/1116 | 55.20% | 1.135967 | 795/1512 | 52.58% | 1.091264 |
| Slope 0.115; half 20; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.135906 | 781/1512 | 51.65% | 1.091343 |
| Slope 0.115; half 20; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.135972 | 775/1512 | 51.26% | 1.091507 |
| Slope 0.115; half 20; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136544 | 802/1512 | 53.04% | 1.091140 |
| Slope 0.115; half 20; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136228 | 805/1512 | 53.24% | 1.091067 |
| Slope 0.115; half 20; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136032 | 803/1512 | 53.11% | 1.091062 |
| Slope 0.115; half 20; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.135906 | 786/1512 | 51.98% | 1.091190 |
| Slope 0.115; half 20; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.135969 | 781/1512 | 51.65% | 1.091400 |
| Slope 0.115; half 20; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136600 | 804/1512 | 53.17% | 1.091030 |
| Slope 0.115; half 20; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136275 | 804/1512 | 53.17% | 1.090966 |
| Slope 0.115; half 20; weighted share 0.65; global share 0.5 | 603/1116 | 54.03% | 1.136075 | 802/1512 | 53.04% | 1.090968 |
| Slope 0.115; half 20; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.135942 | 781/1512 | 51.65% | 1.091118 |
| Slope 0.115; half 20; weighted share 0.65; global share 0.65 | 606/1116 | 54.30% | 1.135971 | 783/1512 | 51.79% | 1.091346 |
| Slope 0.115; half 20; weighted share 0.7; global share 0.35 | 598/1116 | 53.58% | 1.136673 | 804/1512 | 53.17% | 1.090927 |
| Slope 0.115; half 20; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136327 | 803/1512 | 53.11% | 1.090866 |
| Slope 0.115; half 20; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136121 | 805/1512 | 53.24% | 1.090879 |
| Slope 0.115; half 20; weighted share 0.7; global share 0.575 | 603/1116 | 54.03% | 1.135986 | 785/1512 | 51.92% | 1.091049 |
| Slope 0.115; half 20; weighted share 0.7; global share 0.65 | 606/1116 | 54.30% | 1.135977 | 786/1512 | 51.98% | 1.091294 |
| Slope 0.115; half 20; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.136753 | 805/1512 | 53.24% | 1.090830 |
| Slope 0.115; half 20; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136379 | 804/1512 | 53.17% | 1.090771 |
| Slope 0.115; half 20; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136166 | 804/1512 | 53.17% | 1.090800 |
| Slope 0.115; half 20; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136030 | 790/1512 | 52.25% | 1.090983 |
| Slope 0.115; half 20; weighted share 0.75; global share 0.65 | 599/1116 | 53.67% | 1.135988 | 780/1512 | 51.59% | 1.091244 |
| Slope 0.115; half 20; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.136833 | 804/1512 | 53.17% | 1.090739 |
| Slope 0.115; half 20; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136433 | 805/1512 | 53.24% | 1.090687 |
| Slope 0.115; half 20; weighted share 0.8; global share 0.5 | 602/1116 | 53.94% | 1.136214 | 804/1512 | 53.17% | 1.090727 |
| Slope 0.115; half 20; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136076 | 789/1512 | 52.18% | 1.090918 |
| Slope 0.115; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136013 | 786/1512 | 51.98% | 1.091194 |
| Slope 0.115; half 20; weighted share 0.85; global share 0.35 | 592/1116 | 53.05% | 1.136912 | 804/1512 | 53.17% | 1.090647 |
| Slope 0.115; half 20; weighted share 0.85; global share 0.425 | 593/1116 | 53.14% | 1.136506 | 806/1512 | 53.31% | 1.090610 |
| Slope 0.115; half 20; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136269 | 803/1512 | 53.11% | 1.090659 |
| Slope 0.115; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136124 | 789/1512 | 52.18% | 1.090852 |
| Slope 0.115; half 20; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136058 | 781/1512 | 51.65% | 1.091146 |
| Slope 0.115; half 20; weighted share 0.9; global share 0.35 | 593/1116 | 53.14% | 1.137021 | 804/1512 | 53.17% | 1.090558 |
| Slope 0.115; half 20; weighted share 0.9; global share 0.425 | 591/1116 | 52.96% | 1.136585 | 806/1512 | 53.31% | 1.090544 |
| Slope 0.115; half 20; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136325 | 804/1512 | 53.17% | 1.090596 |
| Slope 0.115; half 20; weighted share 0.9; global share 0.575 | 597/1116 | 53.49% | 1.136173 | 792/1512 | 52.38% | 1.090794 |
| Slope 0.115; half 20; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.136102 | 789/1512 | 52.18% | 1.091098 |
| Slope 0.115; half 20; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137285 | 805/1512 | 53.24% | 1.090408 |
| Slope 0.115; half 20; weighted share 1; global share 0.425 | 592/1116 | 53.05% | 1.136764 | 805/1512 | 53.24% | 1.090419 |
| Slope 0.115; half 20; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136461 | 805/1512 | 53.24% | 1.090492 |
| Slope 0.115; half 20; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136276 | 791/1512 | 52.31% | 1.090698 |
| Slope 0.115; half 20; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136193 | 789/1512 | 52.18% | 1.091002 |
| Slope 0.115; half 25; weighted share 0.5; global share 0.35 | 611/1116 | 54.75% | 1.136651 | 804/1512 | 53.17% | 1.091582 |
| Slope 0.115; half 25; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136303 | 803/1512 | 53.11% | 1.091468 |
| Slope 0.115; half 25; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136131 | 796/1512 | 52.65% | 1.091396 |
| Slope 0.115; half 25; weighted share 0.5; global share 0.575 | 617/1116 | 55.29% | 1.136082 | 781/1512 | 51.65% | 1.091428 |
| Slope 0.115; half 25; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136129 | 774/1512 | 51.19% | 1.091551 |
| Slope 0.115; half 25; weighted share 0.6; global share 0.35 | 605/1116 | 54.21% | 1.136756 | 802/1512 | 53.04% | 1.091377 |
| Slope 0.115; half 25; weighted share 0.6; global share 0.425 | 607/1116 | 54.39% | 1.136402 | 805/1512 | 53.24% | 1.091257 |
| Slope 0.115; half 25; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136180 | 805/1512 | 53.24% | 1.091213 |
| Slope 0.115; half 25; weighted share 0.6; global share 0.575 | 615/1116 | 55.11% | 1.136094 | 784/1512 | 51.85% | 1.091284 |
| Slope 0.115; half 25; weighted share 0.6; global share 0.65 | 611/1116 | 54.75% | 1.136125 | 781/1512 | 51.65% | 1.091445 |
| Slope 0.115; half 25; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136823 | 803/1512 | 53.11% | 1.091278 |
| Slope 0.115; half 25; weighted share 0.65; global share 0.425 | 600/1116 | 53.76% | 1.136457 | 804/1512 | 53.17% | 1.091165 |
| Slope 0.115; half 25; weighted share 0.65; global share 0.5 | 603/1116 | 54.03% | 1.136228 | 801/1512 | 52.98% | 1.091126 |
| Slope 0.115; half 25; weighted share 0.65; global share 0.575 | 611/1116 | 54.75% | 1.136109 | 783/1512 | 51.79% | 1.091216 |
| Slope 0.115; half 25; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.136135 | 780/1512 | 51.59% | 1.091392 |
| Slope 0.115; half 25; weighted share 0.7; global share 0.35 | 597/1116 | 53.49% | 1.136891 | 804/1512 | 53.17% | 1.091187 |
| Slope 0.115; half 25; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136518 | 803/1512 | 53.11% | 1.091077 |
| Slope 0.115; half 25; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136279 | 802/1512 | 53.04% | 1.091040 |
| Slope 0.115; half 25; weighted share 0.7; global share 0.575 | 607/1116 | 54.39% | 1.136132 | 782/1512 | 51.72% | 1.091150 |
| Slope 0.115; half 25; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136148 | 784/1512 | 51.85% | 1.091340 |
| Slope 0.115; half 25; weighted share 0.75; global share 0.35 | 595/1116 | 53.32% | 1.136958 | 805/1512 | 53.24% | 1.091097 |
| Slope 0.115; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136579 | 803/1512 | 53.11% | 1.090989 |
| Slope 0.115; half 25; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136332 | 806/1512 | 53.31% | 1.090961 |
| Slope 0.115; half 25; weighted share 0.75; global share 0.575 | 605/1116 | 54.21% | 1.136170 | 787/1512 | 52.05% | 1.091083 |
| Slope 0.115; half 25; weighted share 0.75; global share 0.65 | 601/1116 | 53.85% | 1.136167 | 787/1512 | 52.05% | 1.091291 |
| Slope 0.115; half 25; weighted share 0.8; global share 0.35 | 595/1116 | 53.32% | 1.137025 | 805/1512 | 53.24% | 1.091018 |
| Slope 0.115; half 25; weighted share 0.8; global share 0.425 | 598/1116 | 53.58% | 1.136640 | 805/1512 | 53.24% | 1.090910 |
| Slope 0.115; half 25; weighted share 0.8; global share 0.5 | 602/1116 | 53.94% | 1.136388 | 804/1512 | 53.17% | 1.090890 |
| Slope 0.115; half 25; weighted share 0.8; global share 0.575 | 602/1116 | 53.94% | 1.136220 | 788/1512 | 52.12% | 1.091017 |
| Slope 0.115; half 25; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136191 | 786/1512 | 51.98% | 1.091243 |
| Slope 0.115; half 25; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.137102 | 804/1512 | 53.17% | 1.090938 |
| Slope 0.115; half 25; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136702 | 805/1512 | 53.24% | 1.090839 |
| Slope 0.115; half 25; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136446 | 803/1512 | 53.11% | 1.090824 |
| Slope 0.115; half 25; weighted share 0.85; global share 0.575 | 602/1116 | 53.94% | 1.136271 | 789/1512 | 52.18% | 1.090951 |
| Slope 0.115; half 25; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136219 | 785/1512 | 51.92% | 1.091196 |
| Slope 0.115; half 25; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.137218 | 804/1512 | 53.17% | 1.090858 |
| Slope 0.115; half 25; weighted share 0.9; global share 0.425 | 592/1116 | 53.05% | 1.136763 | 806/1512 | 53.31% | 1.090770 |
| Slope 0.115; half 25; weighted share 0.9; global share 0.5 | 597/1116 | 53.49% | 1.136507 | 803/1512 | 53.11% | 1.090760 |
| Slope 0.115; half 25; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136321 | 792/1512 | 52.38% | 1.090887 |
| Slope 0.115; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136248 | 782/1512 | 51.72% | 1.091150 |
| Slope 0.115; half 25; weighted share 1; global share 0.35 | 587/1116 | 52.60% | 1.137473 | 804/1512 | 53.17% | 1.090710 |
| Slope 0.115; half 25; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136917 | 805/1512 | 53.24% | 1.090649 |
| Slope 0.115; half 25; weighted share 1; global share 0.5 | 593/1116 | 53.14% | 1.136637 | 805/1512 | 53.24% | 1.090645 |
| Slope 0.115; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136429 | 791/1512 | 52.31% | 1.090786 |
| Slope 0.115; half 25; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136314 | 792/1512 | 52.38% | 1.091059 |
| Slope 0.115; half 30; weighted share 0.5; global share 0.35 | 612/1116 | 54.84% | 1.136776 | 804/1512 | 53.17% | 1.091591 |
| Slope 0.115; half 30; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136435 | 803/1512 | 53.11% | 1.091476 |
| Slope 0.115; half 30; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136267 | 796/1512 | 52.65% | 1.091402 |
| Slope 0.115; half 30; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136189 | 781/1512 | 51.65% | 1.091433 |
| Slope 0.115; half 30; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136208 | 774/1512 | 51.19% | 1.091553 |
| Slope 0.115; half 30; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136870 | 802/1512 | 53.04% | 1.091388 |
| Slope 0.115; half 30; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136520 | 805/1512 | 53.24% | 1.091267 |
| Slope 0.115; half 30; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136315 | 805/1512 | 53.24% | 1.091219 |
| Slope 0.115; half 30; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136216 | 784/1512 | 51.85% | 1.091289 |
| Slope 0.115; half 30; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136218 | 781/1512 | 51.65% | 1.091447 |
| Slope 0.115; half 30; weighted share 0.65; global share 0.35 | 602/1116 | 53.94% | 1.136927 | 803/1512 | 53.11% | 1.091290 |
| Slope 0.115; half 30; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136565 | 804/1512 | 53.17% | 1.091175 |
| Slope 0.115; half 30; weighted share 0.65; global share 0.5 | 601/1116 | 53.85% | 1.136354 | 801/1512 | 52.98% | 1.091133 |
| Slope 0.115; half 30; weighted share 0.65; global share 0.575 | 609/1116 | 54.57% | 1.136233 | 783/1512 | 51.79% | 1.091221 |
| Slope 0.115; half 30; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136236 | 780/1512 | 51.59% | 1.091394 |
| Slope 0.115; half 30; weighted share 0.7; global share 0.35 | 600/1116 | 53.76% | 1.136986 | 804/1512 | 53.17% | 1.091200 |
| Slope 0.115; half 30; weighted share 0.7; global share 0.425 | 601/1116 | 53.85% | 1.136615 | 803/1512 | 53.11% | 1.091087 |
| Slope 0.115; half 30; weighted share 0.7; global share 0.5 | 601/1116 | 53.85% | 1.136396 | 802/1512 | 53.04% | 1.091047 |
| Slope 0.115; half 30; weighted share 0.7; global share 0.575 | 604/1116 | 54.12% | 1.136251 | 782/1512 | 51.72% | 1.091155 |
| Slope 0.115; half 30; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.136255 | 784/1512 | 51.85% | 1.091343 |
| Slope 0.115; half 30; weighted share 0.75; global share 0.35 | 601/1116 | 53.85% | 1.137051 | 805/1512 | 53.24% | 1.091111 |
| Slope 0.115; half 30; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136666 | 803/1512 | 53.11% | 1.091000 |
| Slope 0.115; half 30; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136440 | 806/1512 | 53.31% | 1.090969 |
| Slope 0.115; half 30; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136285 | 787/1512 | 52.05% | 1.091088 |
| Slope 0.115; half 30; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136278 | 787/1512 | 52.05% | 1.091294 |
| Slope 0.115; half 30; weighted share 0.8; global share 0.35 | 600/1116 | 53.76% | 1.137119 | 805/1512 | 53.24% | 1.091033 |
| Slope 0.115; half 30; weighted share 0.8; global share 0.425 | 601/1116 | 53.85% | 1.136723 | 805/1512 | 53.24% | 1.090921 |
| Slope 0.115; half 30; weighted share 0.8; global share 0.5 | 601/1116 | 53.85% | 1.136486 | 804/1512 | 53.17% | 1.090899 |
| Slope 0.115; half 30; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136331 | 788/1512 | 52.12% | 1.091022 |
| Slope 0.115; half 30; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136301 | 786/1512 | 51.98% | 1.091245 |
| Slope 0.115; half 30; weighted share 0.85; global share 0.35 | 597/1116 | 53.49% | 1.137197 | 804/1512 | 53.17% | 1.090954 |
| Slope 0.115; half 30; weighted share 0.85; global share 0.425 | 601/1116 | 53.85% | 1.136784 | 805/1512 | 53.24% | 1.090850 |
| Slope 0.115; half 30; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136539 | 803/1512 | 53.11% | 1.090833 |
| Slope 0.115; half 30; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136377 | 789/1512 | 52.18% | 1.090956 |
| Slope 0.115; half 30; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136328 | 785/1512 | 51.92% | 1.091198 |
| Slope 0.115; half 30; weighted share 0.9; global share 0.35 | 597/1116 | 53.49% | 1.137285 | 804/1512 | 53.17% | 1.090875 |
| Slope 0.115; half 30; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136845 | 806/1512 | 53.31% | 1.090783 |
| Slope 0.115; half 30; weighted share 0.9; global share 0.5 | 600/1116 | 53.76% | 1.136595 | 803/1512 | 53.11% | 1.090770 |
| Slope 0.115; half 30; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136428 | 792/1512 | 52.38% | 1.090893 |
| Slope 0.115; half 30; weighted share 0.9; global share 0.65 | 596/1116 | 53.41% | 1.136354 | 782/1512 | 51.72% | 1.091152 |
| Slope 0.115; half 30; weighted share 1; global share 0.35 | 597/1116 | 53.49% | 1.137460 | 804/1512 | 53.17% | 1.090728 |
| Slope 0.115; half 30; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136979 | 805/1512 | 53.24% | 1.090663 |
| Slope 0.115; half 30; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136725 | 805/1512 | 53.24% | 1.090656 |
| Slope 0.115; half 30; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136534 | 791/1512 | 52.31% | 1.090791 |
| Slope 0.115; half 30; weighted share 1; global share 0.65 | 597/1116 | 53.49% | 1.136420 | 792/1512 | 52.38% | 1.091060 |
| Slope 0.115; half 35; weighted share 0.5; global share 0.35 | 613/1116 | 54.93% | 1.136778 | 801/1512 | 52.98% | 1.091722 |
| Slope 0.115; half 35; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136439 | 798/1512 | 52.78% | 1.091597 |
| Slope 0.115; half 35; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136276 | 797/1512 | 52.71% | 1.091497 |
| Slope 0.115; half 35; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136187 | 778/1512 | 51.46% | 1.091509 |
| Slope 0.115; half 35; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136155 | 774/1512 | 51.19% | 1.091603 |
| Slope 0.115; half 35; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136858 | 803/1512 | 53.11% | 1.091536 |
| Slope 0.115; half 35; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136520 | 803/1512 | 53.11% | 1.091405 |
| Slope 0.115; half 35; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.136320 | 800/1512 | 52.91% | 1.091333 |
| Slope 0.115; half 35; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136199 | 786/1512 | 51.98% | 1.091379 |
| Slope 0.115; half 35; weighted share 0.6; global share 0.65 | 616/1116 | 55.20% | 1.136151 | 777/1512 | 51.39% | 1.091506 |
| Slope 0.115; half 35; weighted share 0.65; global share 0.35 | 603/1116 | 54.03% | 1.136906 | 802/1512 | 53.04% | 1.091448 |
| Slope 0.115; half 35; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136562 | 806/1512 | 53.31% | 1.091316 |
| Slope 0.115; half 35; weighted share 0.65; global share 0.5 | 602/1116 | 53.94% | 1.136357 | 804/1512 | 53.17% | 1.091256 |
| Slope 0.115; half 35; weighted share 0.65; global share 0.575 | 608/1116 | 54.48% | 1.136205 | 782/1512 | 51.72% | 1.091319 |
| Slope 0.115; half 35; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136159 | 780/1512 | 51.59% | 1.091458 |
| Slope 0.115; half 35; weighted share 0.7; global share 0.35 | 601/1116 | 53.85% | 1.136953 | 804/1512 | 53.17% | 1.091365 |
| Slope 0.115; half 35; weighted share 0.7; global share 0.425 | 602/1116 | 53.94% | 1.136603 | 804/1512 | 53.17% | 1.091237 |
| Slope 0.115; half 35; weighted share 0.7; global share 0.5 | 602/1116 | 53.94% | 1.136394 | 802/1512 | 53.04% | 1.091179 |
| Slope 0.115; half 35; weighted share 0.7; global share 0.575 | 603/1116 | 54.03% | 1.136211 | 781/1512 | 51.65% | 1.091258 |
| Slope 0.115; half 35; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136168 | 779/1512 | 51.52% | 1.091411 |
| Slope 0.115; half 35; weighted share 0.75; global share 0.35 | 602/1116 | 53.94% | 1.137001 | 804/1512 | 53.17% | 1.091287 |
| Slope 0.115; half 35; weighted share 0.75; global share 0.425 | 601/1116 | 53.85% | 1.136646 | 803/1512 | 53.11% | 1.091159 |
| Slope 0.115; half 35; weighted share 0.75; global share 0.5 | 603/1116 | 54.03% | 1.136430 | 803/1512 | 53.11% | 1.091102 |
| Slope 0.115; half 35; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136230 | 784/1512 | 51.85% | 1.091198 |
| Slope 0.115; half 35; weighted share 0.75; global share 0.65 | 605/1116 | 54.21% | 1.136177 | 785/1512 | 51.92% | 1.091366 |
| Slope 0.115; half 35; weighted share 0.8; global share 0.35 | 601/1116 | 53.85% | 1.137054 | 805/1512 | 53.24% | 1.091210 |
| Slope 0.115; half 35; weighted share 0.8; global share 0.425 | 602/1116 | 53.94% | 1.136691 | 803/1512 | 53.11% | 1.091084 |
| Slope 0.115; half 35; weighted share 0.8; global share 0.5 | 602/1116 | 53.94% | 1.136467 | 806/1512 | 53.31% | 1.091033 |
| Slope 0.115; half 35; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136261 | 791/1512 | 52.31% | 1.091138 |
| Slope 0.115; half 35; weighted share 0.8; global share 0.65 | 602/1116 | 53.94% | 1.136187 | 786/1512 | 51.98% | 1.091322 |
| Slope 0.115; half 35; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.137116 | 805/1512 | 53.24% | 1.091143 |
| Slope 0.115; half 35; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136738 | 805/1512 | 53.24% | 1.091019 |
| Slope 0.115; half 35; weighted share 0.85; global share 0.5 | 602/1116 | 53.94% | 1.136508 | 804/1512 | 53.17% | 1.090974 |
| Slope 0.115; half 35; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136292 | 788/1512 | 52.12% | 1.091077 |
| Slope 0.115; half 35; weighted share 0.85; global share 0.65 | 601/1116 | 53.85% | 1.136197 | 785/1512 | 51.92% | 1.091279 |
| Slope 0.115; half 35; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137188 | 804/1512 | 53.17% | 1.091075 |
| Slope 0.115; half 35; weighted share 0.9; global share 0.425 | 600/1116 | 53.76% | 1.136785 | 805/1512 | 53.24% | 1.090957 |
| Slope 0.115; half 35; weighted share 0.9; global share 0.5 | 600/1116 | 53.76% | 1.136549 | 804/1512 | 53.17% | 1.090918 |
| Slope 0.115; half 35; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136328 | 789/1512 | 52.18% | 1.091017 |
| Slope 0.115; half 35; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136207 | 786/1512 | 51.98% | 1.091237 |
| Slope 0.115; half 35; weighted share 1; global share 0.35 | 598/1116 | 53.58% | 1.137331 | 804/1512 | 53.17% | 1.090950 |
| Slope 0.115; half 35; weighted share 1; global share 0.425 | 601/1116 | 53.85% | 1.136882 | 806/1512 | 53.31% | 1.090846 |
| Slope 0.115; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136630 | 804/1512 | 53.17% | 1.090810 |
| Slope 0.115; half 35; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136403 | 792/1512 | 52.38% | 1.090912 |
| Slope 0.115; half 35; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136242 | 787/1512 | 52.05% | 1.091152 |
| Slope 0.115; half 40; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136849 | 801/1512 | 52.98% | 1.091722 |
| Slope 0.115; half 40; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136482 | 798/1512 | 52.78% | 1.091597 |
| Slope 0.115; half 40; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.136330 | 797/1512 | 52.71% | 1.091497 |
| Slope 0.115; half 40; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136220 | 778/1512 | 51.46% | 1.091509 |
| Slope 0.115; half 40; weighted share 0.5; global share 0.65 | 613/1116 | 54.93% | 1.136177 | 774/1512 | 51.19% | 1.091603 |
| Slope 0.115; half 40; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136879 | 803/1512 | 53.11% | 1.091536 |
| Slope 0.115; half 40; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136528 | 803/1512 | 53.11% | 1.091405 |
| Slope 0.115; half 40; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136319 | 800/1512 | 52.91% | 1.091333 |
| Slope 0.115; half 40; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136210 | 786/1512 | 51.98% | 1.091379 |
| Slope 0.115; half 40; weighted share 0.6; global share 0.65 | 616/1116 | 55.20% | 1.136158 | 777/1512 | 51.39% | 1.091506 |
| Slope 0.115; half 40; weighted share 0.65; global share 0.35 | 614/1116 | 55.02% | 1.136906 | 802/1512 | 53.04% | 1.091448 |
| Slope 0.115; half 40; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136552 | 806/1512 | 53.31% | 1.091316 |
| Slope 0.115; half 40; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.136337 | 804/1512 | 53.17% | 1.091256 |
| Slope 0.115; half 40; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136205 | 782/1512 | 51.72% | 1.091319 |
| Slope 0.115; half 40; weighted share 0.65; global share 0.65 | 616/1116 | 55.20% | 1.136157 | 780/1512 | 51.59% | 1.091458 |
| Slope 0.115; half 40; weighted share 0.7; global share 0.35 | 613/1116 | 54.93% | 1.136932 | 804/1512 | 53.17% | 1.091365 |
| Slope 0.115; half 40; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136575 | 804/1512 | 53.17% | 1.091237 |
| Slope 0.115; half 40; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.136358 | 802/1512 | 53.04% | 1.091179 |
| Slope 0.115; half 40; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136205 | 781/1512 | 51.65% | 1.091258 |
| Slope 0.115; half 40; weighted share 0.7; global share 0.65 | 614/1116 | 55.02% | 1.136162 | 779/1512 | 51.52% | 1.091411 |
| Slope 0.115; half 40; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136961 | 804/1512 | 53.17% | 1.091287 |
| Slope 0.115; half 40; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136600 | 803/1512 | 53.11% | 1.091159 |
| Slope 0.115; half 40; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136383 | 803/1512 | 53.11% | 1.091102 |
| Slope 0.115; half 40; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136210 | 784/1512 | 51.85% | 1.091198 |
| Slope 0.115; half 40; weighted share 0.75; global share 0.65 | 615/1116 | 55.11% | 1.136171 | 785/1512 | 51.92% | 1.091366 |
| Slope 0.115; half 40; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136993 | 805/1512 | 53.24% | 1.091210 |
| Slope 0.115; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136633 | 803/1512 | 53.11% | 1.091084 |
| Slope 0.115; half 40; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136417 | 806/1512 | 53.31% | 1.091033 |
| Slope 0.115; half 40; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136219 | 791/1512 | 52.31% | 1.091138 |
| Slope 0.115; half 40; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136181 | 786/1512 | 51.98% | 1.091322 |
| Slope 0.115; half 40; weighted share 0.85; global share 0.35 | 602/1116 | 53.94% | 1.137037 | 805/1512 | 53.24% | 1.091143 |
| Slope 0.115; half 40; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136676 | 805/1512 | 53.24% | 1.091019 |
| Slope 0.115; half 40; weighted share 0.85; global share 0.5 | 606/1116 | 54.30% | 1.136454 | 804/1512 | 53.17% | 1.090974 |
| Slope 0.115; half 40; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136247 | 788/1512 | 52.12% | 1.091077 |
| Slope 0.115; half 40; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136190 | 785/1512 | 51.92% | 1.091279 |
| Slope 0.115; half 40; weighted share 0.9; global share 0.35 | 601/1116 | 53.85% | 1.137085 | 804/1512 | 53.17% | 1.091075 |
| Slope 0.115; half 40; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136720 | 805/1512 | 53.24% | 1.090957 |
| Slope 0.115; half 40; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136492 | 804/1512 | 53.17% | 1.090918 |
| Slope 0.115; half 40; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136280 | 789/1512 | 52.18% | 1.091017 |
| Slope 0.115; half 40; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136200 | 786/1512 | 51.98% | 1.091237 |
| Slope 0.115; half 40; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137216 | 804/1512 | 53.17% | 1.090950 |
| Slope 0.115; half 40; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136806 | 806/1512 | 53.31% | 1.090846 |
| Slope 0.115; half 40; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136567 | 804/1512 | 53.17% | 1.090810 |
| Slope 0.115; half 40; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136349 | 792/1512 | 52.38% | 1.090912 |
| Slope 0.115; half 40; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136224 | 787/1512 | 52.05% | 1.091152 |
| Slope 0.115; half 45; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136634 | 788/1512 | 52.12% | 1.092736 |
| Slope 0.115; half 45; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136379 | 787/1512 | 52.05% | 1.092485 |
| Slope 0.115; half 45; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136290 | 786/1512 | 51.98% | 1.092269 |
| Slope 0.115; half 45; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136219 | 773/1512 | 51.12% | 1.092158 |
| Slope 0.115; half 45; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136185 | 774/1512 | 51.19% | 1.092139 |
| Slope 0.115; half 45; weighted share 0.6; global share 0.35 | 613/1116 | 54.93% | 1.136572 | 788/1512 | 52.12% | 1.092715 |
| Slope 0.115; half 45; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136334 | 787/1512 | 52.05% | 1.092471 |
| Slope 0.115; half 45; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136253 | 786/1512 | 51.98% | 1.092259 |
| Slope 0.115; half 45; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136187 | 773/1512 | 51.12% | 1.092156 |
| Slope 0.115; half 45; weighted share 0.6; global share 0.65 | 615/1116 | 55.11% | 1.136168 | 774/1512 | 51.19% | 1.092145 |
| Slope 0.115; half 45; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136552 | 788/1512 | 52.12% | 1.092705 |
| Slope 0.115; half 45; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136312 | 787/1512 | 52.05% | 1.092464 |
| Slope 0.115; half 45; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136234 | 786/1512 | 51.98% | 1.092254 |
| Slope 0.115; half 45; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136171 | 773/1512 | 51.12% | 1.092155 |
| Slope 0.115; half 45; weighted share 0.65; global share 0.65 | 615/1116 | 55.11% | 1.136168 | 774/1512 | 51.19% | 1.092149 |
| Slope 0.115; half 45; weighted share 0.7; global share 0.35 | 614/1116 | 55.02% | 1.136533 | 788/1512 | 52.12% | 1.092695 |
| Slope 0.115; half 45; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136290 | 787/1512 | 52.05% | 1.092457 |
| Slope 0.115; half 45; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136215 | 786/1512 | 51.98% | 1.092249 |
| Slope 0.115; half 45; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136161 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 45; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136168 | 774/1512 | 51.19% | 1.092152 |
| Slope 0.115; half 45; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136515 | 788/1512 | 52.12% | 1.092687 |
| Slope 0.115; half 45; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136273 | 787/1512 | 52.05% | 1.092450 |
| Slope 0.115; half 45; weighted share 0.75; global share 0.5 | 615/1116 | 55.11% | 1.136201 | 786/1512 | 51.98% | 1.092244 |
| Slope 0.115; half 45; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136156 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 45; weighted share 0.75; global share 0.65 | 614/1116 | 55.02% | 1.136168 | 774/1512 | 51.19% | 1.092155 |
| Slope 0.115; half 45; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136501 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.115; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136266 | 787/1512 | 52.05% | 1.092443 |
| Slope 0.115; half 45; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136195 | 786/1512 | 51.98% | 1.092238 |
| Slope 0.115; half 45; weighted share 0.8; global share 0.575 | 610/1116 | 54.66% | 1.136150 | 773/1512 | 51.12% | 1.092153 |
| Slope 0.115; half 45; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136169 | 774/1512 | 51.19% | 1.092158 |
| Slope 0.115; half 45; weighted share 0.85; global share 0.35 | 602/1116 | 53.94% | 1.136499 | 788/1512 | 52.12% | 1.092671 |
| Slope 0.115; half 45; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136269 | 787/1512 | 52.05% | 1.092436 |
| Slope 0.115; half 45; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136192 | 786/1512 | 51.98% | 1.092234 |
| Slope 0.115; half 45; weighted share 0.85; global share 0.575 | 605/1116 | 54.21% | 1.136145 | 773/1512 | 51.12% | 1.092152 |
| Slope 0.115; half 45; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136170 | 774/1512 | 51.19% | 1.092161 |
| Slope 0.115; half 45; weighted share 0.9; global share 0.35 | 601/1116 | 53.85% | 1.136501 | 788/1512 | 52.12% | 1.092663 |
| Slope 0.115; half 45; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136271 | 787/1512 | 52.05% | 1.092429 |
| Slope 0.115; half 45; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136190 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.115; half 45; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136145 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 45; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136172 | 774/1512 | 51.19% | 1.092165 |
| Slope 0.115; half 45; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136506 | 788/1512 | 52.12% | 1.092648 |
| Slope 0.115; half 45; weighted share 1; global share 0.425 | 604/1116 | 54.12% | 1.136276 | 787/1512 | 52.05% | 1.092415 |
| Slope 0.115; half 45; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136186 | 786/1512 | 51.98% | 1.092229 |
| Slope 0.115; half 45; weighted share 1; global share 0.575 | 600/1116 | 53.76% | 1.136147 | 773/1512 | 51.12% | 1.092159 |
| Slope 0.115; half 45; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136179 | 774/1512 | 51.19% | 1.092173 |
| Slope 0.115; half 50; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136634 | 788/1512 | 52.12% | 1.092736 |
| Slope 0.115; half 50; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136379 | 787/1512 | 52.05% | 1.092485 |
| Slope 0.115; half 50; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136290 | 786/1512 | 51.98% | 1.092269 |
| Slope 0.115; half 50; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136219 | 773/1512 | 51.12% | 1.092158 |
| Slope 0.115; half 50; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136185 | 774/1512 | 51.19% | 1.092139 |
| Slope 0.115; half 50; weighted share 0.6; global share 0.35 | 613/1116 | 54.93% | 1.136572 | 788/1512 | 52.12% | 1.092715 |
| Slope 0.115; half 50; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136334 | 787/1512 | 52.05% | 1.092471 |
| Slope 0.115; half 50; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136253 | 786/1512 | 51.98% | 1.092259 |
| Slope 0.115; half 50; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136187 | 773/1512 | 51.12% | 1.092156 |
| Slope 0.115; half 50; weighted share 0.6; global share 0.65 | 615/1116 | 55.11% | 1.136168 | 774/1512 | 51.19% | 1.092145 |
| Slope 0.115; half 50; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136552 | 788/1512 | 52.12% | 1.092705 |
| Slope 0.115; half 50; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136312 | 787/1512 | 52.05% | 1.092464 |
| Slope 0.115; half 50; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136234 | 786/1512 | 51.98% | 1.092254 |
| Slope 0.115; half 50; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136171 | 773/1512 | 51.12% | 1.092155 |
| Slope 0.115; half 50; weighted share 0.65; global share 0.65 | 615/1116 | 55.11% | 1.136168 | 774/1512 | 51.19% | 1.092149 |
| Slope 0.115; half 50; weighted share 0.7; global share 0.35 | 614/1116 | 55.02% | 1.136533 | 788/1512 | 52.12% | 1.092695 |
| Slope 0.115; half 50; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136290 | 787/1512 | 52.05% | 1.092457 |
| Slope 0.115; half 50; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136215 | 786/1512 | 51.98% | 1.092249 |
| Slope 0.115; half 50; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136161 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 50; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136168 | 774/1512 | 51.19% | 1.092152 |
| Slope 0.115; half 50; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136515 | 788/1512 | 52.12% | 1.092687 |
| Slope 0.115; half 50; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136273 | 787/1512 | 52.05% | 1.092450 |
| Slope 0.115; half 50; weighted share 0.75; global share 0.5 | 615/1116 | 55.11% | 1.136201 | 786/1512 | 51.98% | 1.092244 |
| Slope 0.115; half 50; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136156 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 50; weighted share 0.75; global share 0.65 | 614/1116 | 55.02% | 1.136168 | 774/1512 | 51.19% | 1.092155 |
| Slope 0.115; half 50; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136501 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.115; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136266 | 787/1512 | 52.05% | 1.092443 |
| Slope 0.115; half 50; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136195 | 786/1512 | 51.98% | 1.092238 |
| Slope 0.115; half 50; weighted share 0.8; global share 0.575 | 610/1116 | 54.66% | 1.136150 | 773/1512 | 51.12% | 1.092153 |
| Slope 0.115; half 50; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136169 | 774/1512 | 51.19% | 1.092158 |
| Slope 0.115; half 50; weighted share 0.85; global share 0.35 | 602/1116 | 53.94% | 1.136499 | 788/1512 | 52.12% | 1.092671 |
| Slope 0.115; half 50; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136269 | 787/1512 | 52.05% | 1.092436 |
| Slope 0.115; half 50; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136192 | 786/1512 | 51.98% | 1.092234 |
| Slope 0.115; half 50; weighted share 0.85; global share 0.575 | 605/1116 | 54.21% | 1.136145 | 773/1512 | 51.12% | 1.092152 |
| Slope 0.115; half 50; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136170 | 774/1512 | 51.19% | 1.092161 |
| Slope 0.115; half 50; weighted share 0.9; global share 0.35 | 601/1116 | 53.85% | 1.136501 | 788/1512 | 52.12% | 1.092663 |
| Slope 0.115; half 50; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136271 | 787/1512 | 52.05% | 1.092429 |
| Slope 0.115; half 50; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136190 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.115; half 50; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136145 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 50; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136172 | 774/1512 | 51.19% | 1.092165 |
| Slope 0.115; half 50; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136506 | 788/1512 | 52.12% | 1.092648 |
| Slope 0.115; half 50; weighted share 1; global share 0.425 | 604/1116 | 54.12% | 1.136276 | 787/1512 | 52.05% | 1.092415 |
| Slope 0.115; half 50; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136186 | 786/1512 | 51.98% | 1.092229 |
| Slope 0.115; half 50; weighted share 1; global share 0.575 | 600/1116 | 53.76% | 1.136147 | 773/1512 | 51.12% | 1.092159 |
| Slope 0.115; half 50; weighted share 1; global share 0.65 | 602/1116 | 53.94% | 1.136179 | 774/1512 | 51.19% | 1.092173 |
| Slope 0.115; half 60; weighted share 0.5; global share 0.35 | 607/1116 | 54.39% | 1.136575 | 788/1512 | 52.12% | 1.092736 |
| Slope 0.115; half 60; weighted share 0.5; global share 0.425 | 613/1116 | 54.93% | 1.136313 | 787/1512 | 52.05% | 1.092485 |
| Slope 0.115; half 60; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136228 | 786/1512 | 51.98% | 1.092269 |
| Slope 0.115; half 60; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.136166 | 773/1512 | 51.12% | 1.092158 |
| Slope 0.115; half 60; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136138 | 774/1512 | 51.19% | 1.092139 |
| Slope 0.115; half 60; weighted share 0.6; global share 0.35 | 613/1116 | 54.93% | 1.136500 | 788/1512 | 52.12% | 1.092715 |
| Slope 0.115; half 60; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136254 | 787/1512 | 52.05% | 1.092471 |
| Slope 0.115; half 60; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.136178 | 786/1512 | 51.98% | 1.092259 |
| Slope 0.115; half 60; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136124 | 773/1512 | 51.12% | 1.092156 |
| Slope 0.115; half 60; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136110 | 774/1512 | 51.19% | 1.092145 |
| Slope 0.115; half 60; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136475 | 788/1512 | 52.12% | 1.092705 |
| Slope 0.115; half 60; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136226 | 787/1512 | 52.05% | 1.092464 |
| Slope 0.115; half 60; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.136153 | 786/1512 | 51.98% | 1.092254 |
| Slope 0.115; half 60; weighted share 0.65; global share 0.575 | 613/1116 | 54.93% | 1.136102 | 773/1512 | 51.12% | 1.092155 |
| Slope 0.115; half 60; weighted share 0.65; global share 0.65 | 613/1116 | 54.93% | 1.136104 | 774/1512 | 51.19% | 1.092149 |
| Slope 0.115; half 60; weighted share 0.7; global share 0.35 | 614/1116 | 55.02% | 1.136449 | 788/1512 | 52.12% | 1.092695 |
| Slope 0.115; half 60; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136197 | 787/1512 | 52.05% | 1.092457 |
| Slope 0.115; half 60; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136128 | 786/1512 | 51.98% | 1.092249 |
| Slope 0.115; half 60; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136087 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 60; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136098 | 774/1512 | 51.19% | 1.092152 |
| Slope 0.115; half 60; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136425 | 788/1512 | 52.12% | 1.092687 |
| Slope 0.115; half 60; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136174 | 787/1512 | 52.05% | 1.092450 |
| Slope 0.115; half 60; weighted share 0.75; global share 0.5 | 615/1116 | 55.11% | 1.136107 | 786/1512 | 51.98% | 1.092244 |
| Slope 0.115; half 60; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.136076 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 60; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136092 | 774/1512 | 51.19% | 1.092155 |
| Slope 0.115; half 60; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136404 | 788/1512 | 52.12% | 1.092679 |
| Slope 0.115; half 60; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136159 | 787/1512 | 52.05% | 1.092443 |
| Slope 0.115; half 60; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.136095 | 786/1512 | 51.98% | 1.092238 |
| Slope 0.115; half 60; weighted share 0.8; global share 0.575 | 610/1116 | 54.66% | 1.136066 | 773/1512 | 51.12% | 1.092153 |
| Slope 0.115; half 60; weighted share 0.8; global share 0.65 | 610/1116 | 54.66% | 1.136086 | 774/1512 | 51.19% | 1.092158 |
| Slope 0.115; half 60; weighted share 0.85; global share 0.35 | 602/1116 | 53.94% | 1.136396 | 788/1512 | 52.12% | 1.092671 |
| Slope 0.115; half 60; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136155 | 787/1512 | 52.05% | 1.092436 |
| Slope 0.115; half 60; weighted share 0.85; global share 0.5 | 607/1116 | 54.39% | 1.136087 | 786/1512 | 51.98% | 1.092234 |
| Slope 0.115; half 60; weighted share 0.85; global share 0.575 | 606/1116 | 54.30% | 1.136055 | 773/1512 | 51.12% | 1.092152 |
| Slope 0.115; half 60; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.136081 | 774/1512 | 51.19% | 1.092161 |
| Slope 0.115; half 60; weighted share 0.9; global share 0.35 | 601/1116 | 53.85% | 1.136392 | 788/1512 | 52.12% | 1.092663 |
| Slope 0.115; half 60; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136150 | 787/1512 | 52.05% | 1.092429 |
| Slope 0.115; half 60; weighted share 0.9; global share 0.5 | 604/1116 | 54.12% | 1.136078 | 786/1512 | 51.98% | 1.092232 |
| Slope 0.115; half 60; weighted share 0.9; global share 0.575 | 603/1116 | 54.03% | 1.136048 | 773/1512 | 51.12% | 1.092154 |
| Slope 0.115; half 60; weighted share 0.9; global share 0.65 | 604/1116 | 54.12% | 1.136076 | 774/1512 | 51.19% | 1.092165 |
| Slope 0.115; half 60; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.136384 | 788/1512 | 52.12% | 1.092648 |
| Slope 0.115; half 60; weighted share 1; global share 0.425 | 604/1116 | 54.12% | 1.136141 | 787/1512 | 52.05% | 1.092415 |
| Slope 0.115; half 60; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136062 | 786/1512 | 51.98% | 1.092229 |
| Slope 0.115; half 60; weighted share 1; global share 0.575 | 602/1116 | 53.94% | 1.136036 | 773/1512 | 51.12% | 1.092159 |
| Slope 0.115; half 60; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136071 | 774/1512 | 51.19% | 1.092173 |
| Slope 0.115; half 80; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136246 | 788/1512 | 52.12% | 1.092808 |
| Slope 0.115; half 80; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136029 | 787/1512 | 52.05% | 1.092544 |
| Slope 0.115; half 80; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.135981 | 786/1512 | 51.98% | 1.092316 |
| Slope 0.115; half 80; weighted share 0.5; global share 0.575 | 613/1116 | 54.93% | 1.135956 | 773/1512 | 51.12% | 1.092191 |
| Slope 0.115; half 80; weighted share 0.5; global share 0.65 | 607/1116 | 54.39% | 1.135982 | 774/1512 | 51.19% | 1.092156 |
| Slope 0.115; half 80; weighted share 0.6; global share 0.35 | 614/1116 | 55.02% | 1.136087 | 788/1512 | 52.12% | 1.092801 |
| Slope 0.115; half 80; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.135914 | 787/1512 | 52.05% | 1.092542 |
| Slope 0.115; half 80; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.135882 | 786/1512 | 51.98% | 1.092314 |
| Slope 0.115; half 80; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.135872 | 773/1512 | 51.12% | 1.092195 |
| Slope 0.115; half 80; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.135917 | 774/1512 | 51.19% | 1.092166 |
| Slope 0.115; half 80; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136021 | 788/1512 | 52.12% | 1.092797 |
| Slope 0.115; half 80; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.135857 | 787/1512 | 52.05% | 1.092541 |
| Slope 0.115; half 80; weighted share 0.65; global share 0.5 | 608/1116 | 54.48% | 1.135832 | 786/1512 | 51.98% | 1.092313 |
| Slope 0.115; half 80; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.135830 | 773/1512 | 51.12% | 1.092198 |
| Slope 0.115; half 80; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.135892 | 774/1512 | 51.19% | 1.092170 |
| Slope 0.115; half 80; weighted share 0.7; global share 0.35 | 615/1116 | 55.11% | 1.135956 | 788/1512 | 52.12% | 1.092794 |
| Slope 0.115; half 80; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.135800 | 787/1512 | 52.05% | 1.092540 |
| Slope 0.115; half 80; weighted share 0.7; global share 0.5 | 610/1116 | 54.66% | 1.135782 | 786/1512 | 51.98% | 1.092312 |
| Slope 0.115; half 80; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.135793 | 773/1512 | 51.12% | 1.092200 |
| Slope 0.115; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135867 | 774/1512 | 51.19% | 1.092175 |
| Slope 0.115; half 80; weighted share 0.75; global share 0.35 | 615/1116 | 55.11% | 1.135893 | 788/1512 | 52.12% | 1.092793 |
| Slope 0.115; half 80; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.135743 | 787/1512 | 52.05% | 1.092539 |
| Slope 0.115; half 80; weighted share 0.75; global share 0.5 | 612/1116 | 54.84% | 1.135737 | 786/1512 | 51.98% | 1.092312 |
| Slope 0.115; half 80; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.135761 | 773/1512 | 51.12% | 1.092203 |
| Slope 0.115; half 80; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.135843 | 774/1512 | 51.19% | 1.092180 |
| Slope 0.115; half 80; weighted share 0.8; global share 0.35 | 615/1116 | 55.11% | 1.135834 | 788/1512 | 52.12% | 1.092792 |
| Slope 0.115; half 80; weighted share 0.8; global share 0.425 | 614/1116 | 55.02% | 1.135695 | 787/1512 | 52.05% | 1.092538 |
| Slope 0.115; half 80; weighted share 0.8; global share 0.5 | 611/1116 | 54.75% | 1.135700 | 786/1512 | 51.98% | 1.092311 |
| Slope 0.115; half 80; weighted share 0.8; global share 0.575 | 611/1116 | 54.75% | 1.135730 | 773/1512 | 51.12% | 1.092205 |
| Slope 0.115; half 80; weighted share 0.8; global share 0.65 | 607/1116 | 54.39% | 1.135819 | 774/1512 | 51.19% | 1.092185 |
| Slope 0.115; half 80; weighted share 0.85; global share 0.35 | 615/1116 | 55.11% | 1.135787 | 788/1512 | 52.12% | 1.092790 |
| Slope 0.115; half 80; weighted share 0.85; global share 0.425 | 615/1116 | 55.11% | 1.135657 | 787/1512 | 52.05% | 1.092537 |
| Slope 0.115; half 80; weighted share 0.85; global share 0.5 | 611/1116 | 54.75% | 1.135667 | 786/1512 | 51.98% | 1.092311 |
| Slope 0.115; half 80; weighted share 0.85; global share 0.575 | 611/1116 | 54.75% | 1.135698 | 773/1512 | 51.12% | 1.092208 |
| Slope 0.115; half 80; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.135796 | 774/1512 | 51.19% | 1.092189 |
| Slope 0.115; half 80; weighted share 0.9; global share 0.35 | 615/1116 | 55.11% | 1.135744 | 788/1512 | 52.12% | 1.092789 |
| Slope 0.115; half 80; weighted share 0.9; global share 0.425 | 614/1116 | 55.02% | 1.135619 | 787/1512 | 52.05% | 1.092536 |
| Slope 0.115; half 80; weighted share 0.9; global share 0.5 | 610/1116 | 54.66% | 1.135634 | 786/1512 | 51.98% | 1.092313 |
| Slope 0.115; half 80; weighted share 0.9; global share 0.575 | 612/1116 | 54.84% | 1.135670 | 773/1512 | 51.12% | 1.092213 |
| Slope 0.115; half 80; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.135772 | 774/1512 | 51.19% | 1.092194 |
| Slope 0.115; half 80; weighted share 1; global share 0.35 | 614/1116 | 55.02% | 1.135659 | 788/1512 | 52.12% | 1.092787 |
| Slope 0.115; half 80; weighted share 1; global share 0.425 | 614/1116 | 55.02% | 1.135544 | 787/1512 | 52.05% | 1.092534 |
| Slope 0.115; half 80; weighted share 1; global share 0.5 | 610/1116 | 54.66% | 1.135568 | 786/1512 | 51.98% | 1.092319 |
| Slope 0.115; half 80; weighted share 1; global share 0.575 | 613/1116 | 54.93% | 1.135616 | 773/1512 | 51.12% | 1.092225 |
| Slope 0.115; half 80; weighted share 1; global share 0.65 | 607/1116 | 54.39% | 1.135730 | 774/1512 | 51.19% | 1.092205 |
| Slope 0.125; half 15; weighted share 0.5; global share 0.35 | 600/1116 | 53.76% | 1.136854 | 806/1512 | 53.31% | 1.091484 |
| Slope 0.125; half 15; weighted share 0.5; global share 0.425 | 599/1116 | 53.67% | 1.136520 | 803/1512 | 53.11% | 1.091385 |
| Slope 0.125; half 15; weighted share 0.5; global share 0.5 | 600/1116 | 53.76% | 1.136287 | 797/1512 | 52.71% | 1.091352 |
| Slope 0.125; half 15; weighted share 0.5; global share 0.575 | 600/1116 | 53.76% | 1.136114 | 786/1512 | 51.98% | 1.091439 |
| Slope 0.125; half 15; weighted share 0.5; global share 0.65 | 597/1116 | 53.49% | 1.136110 | 773/1512 | 51.12% | 1.091606 |
| Slope 0.125; half 15; weighted share 0.6; global share 0.35 | 595/1116 | 53.32% | 1.137091 | 806/1512 | 53.31% | 1.091263 |
| Slope 0.125; half 15; weighted share 0.6; global share 0.425 | 597/1116 | 53.49% | 1.136704 | 805/1512 | 53.24% | 1.091182 |
| Slope 0.125; half 15; weighted share 0.6; global share 0.5 | 599/1116 | 53.67% | 1.136438 | 802/1512 | 53.04% | 1.091176 |
| Slope 0.125; half 15; weighted share 0.6; global share 0.575 | 599/1116 | 53.67% | 1.136237 | 782/1512 | 51.72% | 1.091307 |
| Slope 0.125; half 15; weighted share 0.6; global share 0.65 | 597/1116 | 53.49% | 1.136146 | 777/1512 | 51.39% | 1.091520 |
| Slope 0.125; half 15; weighted share 0.65; global share 0.35 | 590/1116 | 52.87% | 1.137232 | 807/1512 | 53.37% | 1.091165 |
| Slope 0.125; half 15; weighted share 0.65; global share 0.425 | 596/1116 | 53.41% | 1.136809 | 805/1512 | 53.24% | 1.091096 |
| Slope 0.125; half 15; weighted share 0.65; global share 0.5 | 594/1116 | 53.23% | 1.136524 | 803/1512 | 53.11% | 1.091098 |
| Slope 0.125; half 15; weighted share 0.65; global share 0.575 | 598/1116 | 53.58% | 1.136314 | 787/1512 | 52.05% | 1.091244 |
| Slope 0.125; half 15; weighted share 0.65; global share 0.65 | 600/1116 | 53.76% | 1.136190 | 784/1512 | 51.85% | 1.091479 |
| Slope 0.125; half 15; weighted share 0.7; global share 0.35 | 594/1116 | 53.23% | 1.137375 | 808/1512 | 53.44% | 1.091086 |
| Slope 0.125; half 15; weighted share 0.7; global share 0.425 | 594/1116 | 53.23% | 1.136936 | 804/1512 | 53.17% | 1.091012 |
| Slope 0.125; half 15; weighted share 0.7; global share 0.5 | 593/1116 | 53.14% | 1.136617 | 806/1512 | 53.31% | 1.091034 |
| Slope 0.125; half 15; weighted share 0.7; global share 0.575 | 598/1116 | 53.58% | 1.136393 | 791/1512 | 52.31% | 1.091188 |
| Slope 0.125; half 15; weighted share 0.7; global share 0.65 | 602/1116 | 53.94% | 1.136261 | 777/1512 | 51.39% | 1.091438 |
| Slope 0.125; half 15; weighted share 0.75; global share 0.35 | 589/1116 | 52.78% | 1.137527 | 808/1512 | 53.44% | 1.091013 |
| Slope 0.125; half 15; weighted share 0.75; global share 0.425 | 589/1116 | 52.78% | 1.137062 | 806/1512 | 53.31% | 1.090949 |
| Slope 0.125; half 15; weighted share 0.75; global share 0.5 | 594/1116 | 53.23% | 1.136709 | 805/1512 | 53.24% | 1.090974 |
| Slope 0.125; half 15; weighted share 0.75; global share 0.575 | 597/1116 | 53.49% | 1.136476 | 788/1512 | 52.12% | 1.091135 |
| Slope 0.125; half 15; weighted share 0.75; global share 0.65 | 597/1116 | 53.49% | 1.136336 | 782/1512 | 51.72% | 1.091399 |
| Slope 0.125; half 15; weighted share 0.8; global share 0.35 | 584/1116 | 52.33% | 1.137689 | 807/1512 | 53.37% | 1.090945 |
| Slope 0.125; half 15; weighted share 0.8; global share 0.425 | 591/1116 | 52.96% | 1.137196 | 806/1512 | 53.31% | 1.090893 |
| Slope 0.125; half 15; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136811 | 804/1512 | 53.17% | 1.090919 |
| Slope 0.125; half 15; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136563 | 790/1512 | 52.25% | 1.091086 |
| Slope 0.125; half 15; weighted share 0.8; global share 0.65 | 593/1116 | 53.14% | 1.136412 | 778/1512 | 51.46% | 1.091363 |
| Slope 0.125; half 15; weighted share 0.85; global share 0.35 | 582/1116 | 52.15% | 1.137899 | 807/1512 | 53.37% | 1.090883 |
| Slope 0.125; half 15; weighted share 0.85; global share 0.425 | 591/1116 | 52.96% | 1.137330 | 807/1512 | 53.37% | 1.090846 |
| Slope 0.125; half 15; weighted share 0.85; global share 0.5 | 591/1116 | 52.96% | 1.136933 | 804/1512 | 53.17% | 1.090872 |
| Slope 0.125; half 15; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136656 | 792/1512 | 52.38% | 1.091045 |
| Slope 0.125; half 15; weighted share 0.85; global share 0.65 | 592/1116 | 53.05% | 1.136488 | 785/1512 | 51.92% | 1.091328 |
| Slope 0.125; half 15; weighted share 0.9; global share 0.35 | 585/1116 | 52.42% | 1.138110 | 807/1512 | 53.37% | 1.090826 |
| Slope 0.125; half 15; weighted share 0.9; global share 0.425 | 589/1116 | 52.78% | 1.137486 | 807/1512 | 53.37% | 1.090807 |
| Slope 0.125; half 15; weighted share 0.9; global share 0.5 | 592/1116 | 53.05% | 1.137066 | 806/1512 | 53.31% | 1.090838 |
| Slope 0.125; half 15; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136750 | 791/1512 | 52.31% | 1.091017 |
| Slope 0.125; half 15; weighted share 0.9; global share 0.65 | 594/1116 | 53.23% | 1.136563 | 790/1512 | 52.25% | 1.091292 |
| Slope 0.125; half 15; weighted share 1; global share 0.35 | 586/1116 | 52.51% | 1.138564 | 808/1512 | 53.44% | 1.090773 |
| Slope 0.125; half 15; weighted share 1; global share 0.425 | 587/1116 | 52.60% | 1.137867 | 806/1512 | 53.31% | 1.090741 |
| Slope 0.125; half 15; weighted share 1; global share 0.5 | 590/1116 | 52.87% | 1.137358 | 807/1512 | 53.37% | 1.090796 |
| Slope 0.125; half 15; weighted share 1; global share 0.575 | 593/1116 | 53.14% | 1.136967 | 790/1512 | 52.25% | 1.090963 |
| Slope 0.125; half 15; weighted share 1; global share 0.65 | 595/1116 | 53.32% | 1.136716 | 787/1512 | 52.05% | 1.091223 |
| Slope 0.125; half 20; weighted share 0.5; global share 0.35 | 614/1116 | 55.02% | 1.136432 | 807/1512 | 53.37% | 1.091425 |
| Slope 0.125; half 20; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136119 | 804/1512 | 53.17% | 1.091355 |
| Slope 0.125; half 20; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.135927 | 797/1512 | 52.71% | 1.091315 |
| Slope 0.125; half 20; weighted share 0.5; global share 0.575 | 616/1116 | 55.20% | 1.135857 | 780/1512 | 51.59% | 1.091392 |
| Slope 0.125; half 20; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.135909 | 774/1512 | 51.19% | 1.091559 |
| Slope 0.125; half 20; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136517 | 805/1512 | 53.24% | 1.091190 |
| Slope 0.125; half 20; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136189 | 806/1512 | 53.31% | 1.091119 |
| Slope 0.125; half 20; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.135985 | 805/1512 | 53.24% | 1.091114 |
| Slope 0.125; half 20; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.135851 | 781/1512 | 51.65% | 1.091239 |
| Slope 0.125; half 20; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.135902 | 776/1512 | 51.32% | 1.091451 |
| Slope 0.125; half 20; weighted share 0.65; global share 0.35 | 601/1116 | 53.85% | 1.136571 | 806/1512 | 53.31% | 1.091076 |
| Slope 0.125; half 20; weighted share 0.65; global share 0.425 | 603/1116 | 54.03% | 1.136240 | 805/1512 | 53.24% | 1.091018 |
| Slope 0.125; half 20; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136028 | 802/1512 | 53.04% | 1.091022 |
| Slope 0.125; half 20; weighted share 0.65; global share 0.575 | 605/1116 | 54.21% | 1.135888 | 780/1512 | 51.59% | 1.091169 |
| Slope 0.125; half 20; weighted share 0.65; global share 0.65 | 606/1116 | 54.30% | 1.135904 | 776/1512 | 51.32% | 1.091398 |
| Slope 0.125; half 20; weighted share 0.7; global share 0.35 | 592/1116 | 53.05% | 1.136643 | 807/1512 | 53.37% | 1.090973 |
| Slope 0.125; half 20; weighted share 0.7; global share 0.425 | 602/1116 | 53.94% | 1.136292 | 805/1512 | 53.24% | 1.090918 |
| Slope 0.125; half 20; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136073 | 803/1512 | 53.11% | 1.090931 |
| Slope 0.125; half 20; weighted share 0.7; global share 0.575 | 601/1116 | 53.85% | 1.135927 | 783/1512 | 51.79% | 1.091101 |
| Slope 0.125; half 20; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.135913 | 782/1512 | 51.72% | 1.091346 |
| Slope 0.125; half 20; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.136722 | 807/1512 | 53.37% | 1.090877 |
| Slope 0.125; half 20; weighted share 0.75; global share 0.425 | 599/1116 | 53.67% | 1.136343 | 804/1512 | 53.17% | 1.090821 |
| Slope 0.125; half 20; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136120 | 806/1512 | 53.31% | 1.090851 |
| Slope 0.125; half 20; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.135971 | 790/1512 | 52.25% | 1.091034 |
| Slope 0.125; half 20; weighted share 0.75; global share 0.65 | 599/1116 | 53.67% | 1.135928 | 774/1512 | 51.19% | 1.091296 |
| Slope 0.125; half 20; weighted share 0.8; global share 0.35 | 595/1116 | 53.32% | 1.136801 | 808/1512 | 53.44% | 1.090785 |
| Slope 0.125; half 20; weighted share 0.8; global share 0.425 | 593/1116 | 53.14% | 1.136395 | 806/1512 | 53.31% | 1.090736 |
| Slope 0.125; half 20; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136170 | 805/1512 | 53.24% | 1.090778 |
| Slope 0.125; half 20; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136016 | 787/1512 | 52.05% | 1.090969 |
| Slope 0.125; half 20; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.135958 | 783/1512 | 51.79% | 1.091246 |
| Slope 0.125; half 20; weighted share 0.85; global share 0.35 | 591/1116 | 52.96% | 1.136884 | 807/1512 | 53.37% | 1.090694 |
| Slope 0.125; half 20; weighted share 0.85; global share 0.425 | 597/1116 | 53.49% | 1.136467 | 806/1512 | 53.31% | 1.090661 |
| Slope 0.125; half 20; weighted share 0.85; global share 0.5 | 598/1116 | 53.58% | 1.136221 | 805/1512 | 53.24% | 1.090710 |
| Slope 0.125; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.136063 | 788/1512 | 52.12% | 1.090904 |
| Slope 0.125; half 20; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136002 | 778/1512 | 51.46% | 1.091198 |
| Slope 0.125; half 20; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.136999 | 807/1512 | 53.37% | 1.090606 |
| Slope 0.125; half 20; weighted share 0.9; global share 0.425 | 594/1116 | 53.23% | 1.136547 | 807/1512 | 53.37% | 1.090596 |
| Slope 0.125; half 20; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136277 | 804/1512 | 53.17% | 1.090647 |
| Slope 0.125; half 20; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136111 | 791/1512 | 52.31% | 1.090843 |
| Slope 0.125; half 20; weighted share 0.9; global share 0.65 | 596/1116 | 53.41% | 1.136046 | 779/1512 | 51.52% | 1.091150 |
| Slope 0.125; half 20; weighted share 1; global share 0.35 | 589/1116 | 52.78% | 1.137256 | 807/1512 | 53.37% | 1.090459 |
| Slope 0.125; half 20; weighted share 1; global share 0.425 | 591/1116 | 52.96% | 1.136734 | 806/1512 | 53.31% | 1.090470 |
| Slope 0.125; half 20; weighted share 1; global share 0.5 | 591/1116 | 52.96% | 1.136409 | 806/1512 | 53.31% | 1.090541 |
| Slope 0.125; half 20; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136221 | 790/1512 | 52.25% | 1.090746 |
| Slope 0.125; half 20; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136139 | 787/1512 | 52.05% | 1.091054 |
| Slope 0.125; half 25; weighted share 0.5; global share 0.35 | 614/1116 | 55.02% | 1.136639 | 807/1512 | 53.37% | 1.091632 |
| Slope 0.125; half 25; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136282 | 805/1512 | 53.24% | 1.091520 |
| Slope 0.125; half 25; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136089 | 799/1512 | 52.84% | 1.091443 |
| Slope 0.125; half 25; weighted share 0.5; global share 0.575 | 618/1116 | 55.38% | 1.136035 | 779/1512 | 51.52% | 1.091471 |
| Slope 0.125; half 25; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136073 | 771/1512 | 50.99% | 1.091600 |
| Slope 0.125; half 25; weighted share 0.6; global share 0.35 | 606/1116 | 54.30% | 1.136742 | 806/1512 | 53.31% | 1.091426 |
| Slope 0.125; half 25; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136376 | 806/1512 | 53.31% | 1.091306 |
| Slope 0.125; half 25; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136145 | 799/1512 | 52.84% | 1.091259 |
| Slope 0.125; half 25; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136045 | 782/1512 | 51.72% | 1.091327 |
| Slope 0.125; half 25; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136069 | 776/1512 | 51.32% | 1.091492 |
| Slope 0.125; half 25; weighted share 0.65; global share 0.35 | 600/1116 | 53.76% | 1.136808 | 805/1512 | 53.24% | 1.091324 |
| Slope 0.125; half 25; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136436 | 806/1512 | 53.31% | 1.091214 |
| Slope 0.125; half 25; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136193 | 803/1512 | 53.11% | 1.091172 |
| Slope 0.125; half 25; weighted share 0.65; global share 0.575 | 607/1116 | 54.39% | 1.136062 | 784/1512 | 51.85% | 1.091259 |
| Slope 0.125; half 25; weighted share 0.65; global share 0.65 | 608/1116 | 54.48% | 1.136075 | 775/1512 | 51.26% | 1.091438 |
| Slope 0.125; half 25; weighted share 0.7; global share 0.35 | 591/1116 | 52.96% | 1.136875 | 807/1512 | 53.37% | 1.091232 |
| Slope 0.125; half 25; weighted share 0.7; global share 0.425 | 600/1116 | 53.76% | 1.136496 | 805/1512 | 53.24% | 1.091125 |
| Slope 0.125; half 25; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136242 | 803/1512 | 53.11% | 1.091085 |
| Slope 0.125; half 25; weighted share 0.7; global share 0.575 | 602/1116 | 53.94% | 1.136082 | 780/1512 | 51.59% | 1.091193 |
| Slope 0.125; half 25; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136089 | 778/1512 | 51.46% | 1.091387 |
| Slope 0.125; half 25; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.136941 | 807/1512 | 53.37% | 1.091143 |
| Slope 0.125; half 25; weighted share 0.75; global share 0.425 | 598/1116 | 53.58% | 1.136556 | 804/1512 | 53.17% | 1.091037 |
| Slope 0.125; half 25; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136297 | 806/1512 | 53.31% | 1.091004 |
| Slope 0.125; half 25; weighted share 0.75; global share 0.575 | 602/1116 | 53.94% | 1.136119 | 785/1512 | 51.92% | 1.091126 |
| Slope 0.125; half 25; weighted share 0.75; global share 0.65 | 601/1116 | 53.85% | 1.136112 | 783/1512 | 51.79% | 1.091338 |
| Slope 0.125; half 25; weighted share 0.8; global share 0.35 | 594/1116 | 53.23% | 1.137008 | 808/1512 | 53.44% | 1.091063 |
| Slope 0.125; half 25; weighted share 0.8; global share 0.425 | 592/1116 | 53.05% | 1.136616 | 805/1512 | 53.24% | 1.090953 |
| Slope 0.125; half 25; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136355 | 805/1512 | 53.24% | 1.090933 |
| Slope 0.125; half 25; weighted share 0.8; global share 0.575 | 601/1116 | 53.85% | 1.136168 | 789/1512 | 52.18% | 1.091060 |
| Slope 0.125; half 25; weighted share 0.8; global share 0.65 | 598/1116 | 53.58% | 1.136139 | 781/1512 | 51.65% | 1.091289 |
| Slope 0.125; half 25; weighted share 0.85; global share 0.35 | 590/1116 | 52.87% | 1.137088 | 808/1512 | 53.44% | 1.090983 |
| Slope 0.125; half 25; weighted share 0.85; global share 0.425 | 596/1116 | 53.41% | 1.136676 | 806/1512 | 53.31% | 1.090881 |
| Slope 0.125; half 25; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136413 | 805/1512 | 53.24% | 1.090867 |
| Slope 0.125; half 25; weighted share 0.85; global share 0.575 | 601/1116 | 53.85% | 1.136218 | 788/1512 | 52.12% | 1.090995 |
| Slope 0.125; half 25; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.136167 | 780/1512 | 51.59% | 1.091242 |
| Slope 0.125; half 25; weighted share 0.9; global share 0.35 | 592/1116 | 53.05% | 1.137209 | 807/1512 | 53.37% | 1.090903 |
| Slope 0.125; half 25; weighted share 0.9; global share 0.425 | 593/1116 | 53.14% | 1.136738 | 806/1512 | 53.31% | 1.090814 |
| Slope 0.125; half 25; weighted share 0.9; global share 0.5 | 600/1116 | 53.76% | 1.136470 | 804/1512 | 53.17% | 1.090803 |
| Slope 0.125; half 25; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136267 | 788/1512 | 52.12% | 1.090930 |
| Slope 0.125; half 25; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.136194 | 778/1512 | 51.46% | 1.091196 |
| Slope 0.125; half 25; weighted share 1; global share 0.35 | 589/1116 | 52.78% | 1.137461 | 807/1512 | 53.37% | 1.090753 |
| Slope 0.125; half 25; weighted share 1; global share 0.425 | 590/1116 | 52.87% | 1.136899 | 807/1512 | 53.37% | 1.090693 |
| Slope 0.125; half 25; weighted share 1; global share 0.5 | 594/1116 | 53.23% | 1.136598 | 806/1512 | 53.31% | 1.090684 |
| Slope 0.125; half 25; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136381 | 790/1512 | 52.25% | 1.090828 |
| Slope 0.125; half 25; weighted share 1; global share 0.65 | 597/1116 | 53.49% | 1.136263 | 788/1512 | 52.12% | 1.091104 |
| Slope 0.125; half 30; weighted share 0.5; global share 0.35 | 614/1116 | 55.02% | 1.136768 | 807/1512 | 53.37% | 1.091640 |
| Slope 0.125; half 30; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136416 | 805/1512 | 53.24% | 1.091527 |
| Slope 0.125; half 30; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136230 | 799/1512 | 52.84% | 1.091448 |
| Slope 0.125; half 30; weighted share 0.5; global share 0.575 | 616/1116 | 55.20% | 1.136148 | 779/1512 | 51.52% | 1.091474 |
| Slope 0.125; half 30; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136156 | 771/1512 | 50.99% | 1.091601 |
| Slope 0.125; half 30; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136863 | 806/1512 | 53.31% | 1.091435 |
| Slope 0.125; half 30; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136498 | 806/1512 | 53.31% | 1.091314 |
| Slope 0.125; half 30; weighted share 0.6; global share 0.5 | 606/1116 | 54.30% | 1.136282 | 799/1512 | 52.84% | 1.091265 |
| Slope 0.125; half 30; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136172 | 782/1512 | 51.72% | 1.091330 |
| Slope 0.125; half 30; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136168 | 776/1512 | 51.32% | 1.091494 |
| Slope 0.125; half 30; weighted share 0.65; global share 0.35 | 602/1116 | 53.94% | 1.136922 | 805/1512 | 53.24% | 1.091335 |
| Slope 0.125; half 30; weighted share 0.65; global share 0.425 | 601/1116 | 53.85% | 1.136548 | 806/1512 | 53.31% | 1.091222 |
| Slope 0.125; half 30; weighted share 0.65; global share 0.5 | 607/1116 | 54.39% | 1.136321 | 803/1512 | 53.11% | 1.091178 |
| Slope 0.125; half 30; weighted share 0.65; global share 0.575 | 607/1116 | 54.39% | 1.136188 | 784/1512 | 51.85% | 1.091263 |
| Slope 0.125; half 30; weighted share 0.65; global share 0.65 | 609/1116 | 54.57% | 1.136182 | 775/1512 | 51.26% | 1.091440 |
| Slope 0.125; half 30; weighted share 0.7; global share 0.35 | 600/1116 | 53.76% | 1.136985 | 807/1512 | 53.37% | 1.091243 |
| Slope 0.125; half 30; weighted share 0.7; global share 0.425 | 599/1116 | 53.67% | 1.136598 | 805/1512 | 53.24% | 1.091134 |
| Slope 0.125; half 30; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136362 | 803/1512 | 53.11% | 1.091092 |
| Slope 0.125; half 30; weighted share 0.7; global share 0.575 | 602/1116 | 53.94% | 1.136204 | 780/1512 | 51.59% | 1.091197 |
| Slope 0.125; half 30; weighted share 0.7; global share 0.65 | 609/1116 | 54.57% | 1.136202 | 778/1512 | 51.46% | 1.091389 |
| Slope 0.125; half 30; weighted share 0.75; global share 0.35 | 602/1116 | 53.94% | 1.137050 | 807/1512 | 53.37% | 1.091155 |
| Slope 0.125; half 30; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136652 | 804/1512 | 53.17% | 1.091046 |
| Slope 0.125; half 30; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136409 | 806/1512 | 53.31% | 1.091011 |
| Slope 0.125; half 30; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136237 | 785/1512 | 51.92% | 1.091130 |
| Slope 0.125; half 30; weighted share 0.75; global share 0.65 | 603/1116 | 54.03% | 1.136226 | 783/1512 | 51.79% | 1.091340 |
| Slope 0.125; half 30; weighted share 0.8; global share 0.35 | 600/1116 | 53.76% | 1.137118 | 808/1512 | 53.44% | 1.091076 |
| Slope 0.125; half 30; weighted share 0.8; global share 0.425 | 600/1116 | 53.76% | 1.136712 | 805/1512 | 53.24% | 1.090962 |
| Slope 0.125; half 30; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136458 | 805/1512 | 53.24% | 1.090940 |
| Slope 0.125; half 30; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136283 | 789/1512 | 52.18% | 1.091064 |
| Slope 0.125; half 30; weighted share 0.8; global share 0.65 | 600/1116 | 53.76% | 1.136252 | 781/1512 | 51.65% | 1.091291 |
| Slope 0.125; half 30; weighted share 0.85; global share 0.35 | 598/1116 | 53.58% | 1.137196 | 808/1512 | 53.44% | 1.090997 |
| Slope 0.125; half 30; weighted share 0.85; global share 0.425 | 600/1116 | 53.76% | 1.136772 | 806/1512 | 53.31% | 1.090891 |
| Slope 0.125; half 30; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136513 | 805/1512 | 53.24% | 1.090875 |
| Slope 0.125; half 30; weighted share 0.85; global share 0.575 | 596/1116 | 53.41% | 1.136329 | 788/1512 | 52.12% | 1.090999 |
| Slope 0.125; half 30; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136278 | 780/1512 | 51.59% | 1.091244 |
| Slope 0.125; half 30; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137284 | 807/1512 | 53.37% | 1.090918 |
| Slope 0.125; half 30; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136833 | 806/1512 | 53.31% | 1.090825 |
| Slope 0.125; half 30; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136571 | 804/1512 | 53.17% | 1.090811 |
| Slope 0.125; half 30; weighted share 0.9; global share 0.575 | 597/1116 | 53.49% | 1.136381 | 788/1512 | 52.12% | 1.090933 |
| Slope 0.125; half 30; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.136304 | 778/1512 | 51.46% | 1.091197 |
| Slope 0.125; half 30; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137460 | 807/1512 | 53.37% | 1.090769 |
| Slope 0.125; half 30; weighted share 1; global share 0.425 | 599/1116 | 53.67% | 1.136966 | 807/1512 | 53.37% | 1.090704 |
| Slope 0.125; half 30; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136696 | 806/1512 | 53.31% | 1.090693 |
| Slope 0.125; half 30; weighted share 1; global share 0.575 | 597/1116 | 53.49% | 1.136493 | 790/1512 | 52.25% | 1.090833 |
| Slope 0.125; half 30; weighted share 1; global share 0.65 | 595/1116 | 53.32% | 1.136374 | 788/1512 | 52.12% | 1.091105 |
| Slope 0.125; half 35; weighted share 0.5; global share 0.35 | 614/1116 | 55.02% | 1.136761 | 805/1512 | 53.24% | 1.091775 |
| Slope 0.125; half 35; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136409 | 799/1512 | 52.84% | 1.091648 |
| Slope 0.125; half 35; weighted share 0.5; global share 0.5 | 613/1116 | 54.93% | 1.136230 | 798/1512 | 52.78% | 1.091543 |
| Slope 0.125; half 35; weighted share 0.5; global share 0.575 | 617/1116 | 55.29% | 1.136138 | 779/1512 | 51.52% | 1.091551 |
| Slope 0.125; half 35; weighted share 0.5; global share 0.65 | 615/1116 | 55.11% | 1.136105 | 770/1512 | 50.93% | 1.091651 |
| Slope 0.125; half 35; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136834 | 806/1512 | 53.31% | 1.091585 |
| Slope 0.125; half 35; weighted share 0.6; global share 0.425 | 608/1116 | 54.48% | 1.136485 | 803/1512 | 53.11% | 1.091456 |
| Slope 0.125; half 35; weighted share 0.6; global share 0.5 | 606/1116 | 54.30% | 1.136276 | 798/1512 | 52.78% | 1.091377 |
| Slope 0.125; half 35; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136149 | 785/1512 | 51.92% | 1.091421 |
| Slope 0.125; half 35; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136100 | 772/1512 | 51.06% | 1.091553 |
| Slope 0.125; half 35; weighted share 0.65; global share 0.35 | 603/1116 | 54.03% | 1.136880 | 805/1512 | 53.24% | 1.091497 |
| Slope 0.125; half 35; weighted share 0.65; global share 0.425 | 602/1116 | 53.94% | 1.136526 | 806/1512 | 53.31% | 1.091365 |
| Slope 0.125; half 35; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136312 | 805/1512 | 53.24% | 1.091299 |
| Slope 0.125; half 35; weighted share 0.65; global share 0.575 | 607/1116 | 54.39% | 1.136154 | 781/1512 | 51.65% | 1.091360 |
| Slope 0.125; half 35; weighted share 0.65; global share 0.65 | 612/1116 | 54.84% | 1.136104 | 776/1512 | 51.32% | 1.091504 |
| Slope 0.125; half 35; weighted share 0.7; global share 0.35 | 601/1116 | 53.85% | 1.136926 | 805/1512 | 53.24% | 1.091409 |
| Slope 0.125; half 35; weighted share 0.7; global share 0.425 | 600/1116 | 53.76% | 1.136566 | 805/1512 | 53.24% | 1.091286 |
| Slope 0.125; half 35; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136348 | 802/1512 | 53.04% | 1.091222 |
| Slope 0.125; half 35; weighted share 0.7; global share 0.575 | 602/1116 | 53.94% | 1.136160 | 779/1512 | 51.52% | 1.091299 |
| Slope 0.125; half 35; weighted share 0.7; global share 0.65 | 612/1116 | 54.84% | 1.136113 | 777/1512 | 51.39% | 1.091457 |
| Slope 0.125; half 35; weighted share 0.75; global share 0.35 | 603/1116 | 54.03% | 1.136974 | 807/1512 | 53.37% | 1.091331 |
| Slope 0.125; half 35; weighted share 0.75; global share 0.425 | 601/1116 | 53.85% | 1.136607 | 805/1512 | 53.24% | 1.091208 |
| Slope 0.125; half 35; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136384 | 804/1512 | 53.17% | 1.091144 |
| Slope 0.125; half 35; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136181 | 782/1512 | 51.72% | 1.091238 |
| Slope 0.125; half 35; weighted share 0.75; global share 0.65 | 606/1116 | 54.30% | 1.136121 | 782/1512 | 51.72% | 1.091412 |
| Slope 0.125; half 35; weighted share 0.8; global share 0.35 | 601/1116 | 53.85% | 1.137025 | 807/1512 | 53.37% | 1.091257 |
| Slope 0.125; half 35; weighted share 0.8; global share 0.425 | 601/1116 | 53.85% | 1.136652 | 804/1512 | 53.17% | 1.091130 |
| Slope 0.125; half 35; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136421 | 806/1512 | 53.31% | 1.091073 |
| Slope 0.125; half 35; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.136212 | 785/1512 | 51.92% | 1.091178 |
| Slope 0.125; half 35; weighted share 0.8; global share 0.65 | 604/1116 | 54.12% | 1.136130 | 781/1512 | 51.65% | 1.091367 |
| Slope 0.125; half 35; weighted share 0.85; global share 0.35 | 599/1116 | 53.67% | 1.137086 | 808/1512 | 53.44% | 1.091189 |
| Slope 0.125; half 35; weighted share 0.85; global share 0.425 | 601/1116 | 53.85% | 1.136698 | 805/1512 | 53.24% | 1.091062 |
| Slope 0.125; half 35; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136461 | 805/1512 | 53.24% | 1.091015 |
| Slope 0.125; half 35; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136243 | 789/1512 | 52.18% | 1.091117 |
| Slope 0.125; half 35; weighted share 0.85; global share 0.65 | 603/1116 | 54.03% | 1.136138 | 782/1512 | 51.72% | 1.091324 |
| Slope 0.125; half 35; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.137157 | 808/1512 | 53.44% | 1.091121 |
| Slope 0.125; half 35; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136744 | 806/1512 | 53.31% | 1.090999 |
| Slope 0.125; half 35; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136501 | 805/1512 | 53.24% | 1.090959 |
| Slope 0.125; half 35; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136279 | 788/1512 | 52.12% | 1.091056 |
| Slope 0.125; half 35; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136147 | 780/1512 | 51.59% | 1.091281 |
| Slope 0.125; half 35; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.137298 | 807/1512 | 53.37% | 1.090993 |
| Slope 0.125; half 35; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136839 | 807/1512 | 53.37% | 1.090890 |
| Slope 0.125; half 35; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136581 | 804/1512 | 53.17% | 1.090847 |
| Slope 0.125; half 35; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136352 | 791/1512 | 52.31% | 1.090949 |
| Slope 0.125; half 35; weighted share 1; global share 0.65 | 598/1116 | 53.58% | 1.136182 | 784/1512 | 51.85% | 1.091195 |
| Slope 0.125; half 40; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136827 | 805/1512 | 53.24% | 1.091775 |
| Slope 0.125; half 40; weighted share 0.5; global share 0.425 | 607/1116 | 54.39% | 1.136449 | 799/1512 | 52.84% | 1.091648 |
| Slope 0.125; half 40; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136284 | 798/1512 | 52.78% | 1.091543 |
| Slope 0.125; half 40; weighted share 0.5; global share 0.575 | 616/1116 | 55.20% | 1.136172 | 779/1512 | 51.52% | 1.091551 |
| Slope 0.125; half 40; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136128 | 770/1512 | 50.93% | 1.091651 |
| Slope 0.125; half 40; weighted share 0.6; global share 0.35 | 611/1116 | 54.75% | 1.136852 | 806/1512 | 53.31% | 1.091585 |
| Slope 0.125; half 40; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136491 | 803/1512 | 53.11% | 1.091456 |
| Slope 0.125; half 40; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136272 | 798/1512 | 52.78% | 1.091377 |
| Slope 0.125; half 40; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136160 | 785/1512 | 51.92% | 1.091421 |
| Slope 0.125; half 40; weighted share 0.6; global share 0.65 | 613/1116 | 54.93% | 1.136106 | 772/1512 | 51.06% | 1.091553 |
| Slope 0.125; half 40; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136876 | 805/1512 | 53.24% | 1.091497 |
| Slope 0.125; half 40; weighted share 0.65; global share 0.425 | 614/1116 | 55.02% | 1.136513 | 806/1512 | 53.31% | 1.091365 |
| Slope 0.125; half 40; weighted share 0.65; global share 0.5 | 616/1116 | 55.20% | 1.136291 | 805/1512 | 53.24% | 1.091299 |
| Slope 0.125; half 40; weighted share 0.65; global share 0.575 | 615/1116 | 55.11% | 1.136154 | 781/1512 | 51.65% | 1.091360 |
| Slope 0.125; half 40; weighted share 0.65; global share 0.65 | 618/1116 | 55.38% | 1.136103 | 776/1512 | 51.32% | 1.091504 |
| Slope 0.125; half 40; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.136902 | 805/1512 | 53.24% | 1.091409 |
| Slope 0.125; half 40; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.136536 | 805/1512 | 53.24% | 1.091286 |
| Slope 0.125; half 40; weighted share 0.7; global share 0.5 | 613/1116 | 54.93% | 1.136311 | 802/1512 | 53.04% | 1.091222 |
| Slope 0.125; half 40; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136149 | 779/1512 | 51.52% | 1.091299 |
| Slope 0.125; half 40; weighted share 0.7; global share 0.65 | 616/1116 | 55.20% | 1.136104 | 777/1512 | 51.39% | 1.091457 |
| Slope 0.125; half 40; weighted share 0.75; global share 0.35 | 611/1116 | 54.75% | 1.136928 | 807/1512 | 53.37% | 1.091331 |
| Slope 0.125; half 40; weighted share 0.75; global share 0.425 | 612/1116 | 54.84% | 1.136558 | 805/1512 | 53.24% | 1.091208 |
| Slope 0.125; half 40; weighted share 0.75; global share 0.5 | 613/1116 | 54.93% | 1.136331 | 804/1512 | 53.17% | 1.091144 |
| Slope 0.125; half 40; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136154 | 782/1512 | 51.72% | 1.091238 |
| Slope 0.125; half 40; weighted share 0.75; global share 0.65 | 614/1116 | 55.02% | 1.136112 | 782/1512 | 51.72% | 1.091412 |
| Slope 0.125; half 40; weighted share 0.8; global share 0.35 | 606/1116 | 54.30% | 1.136959 | 807/1512 | 53.37% | 1.091257 |
| Slope 0.125; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136587 | 804/1512 | 53.17% | 1.091130 |
| Slope 0.125; half 40; weighted share 0.8; global share 0.5 | 608/1116 | 54.48% | 1.136364 | 806/1512 | 53.31% | 1.091073 |
| Slope 0.125; half 40; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136163 | 785/1512 | 51.92% | 1.091178 |
| Slope 0.125; half 40; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.136120 | 781/1512 | 51.65% | 1.091367 |
| Slope 0.125; half 40; weighted share 0.85; global share 0.35 | 603/1116 | 54.03% | 1.136998 | 808/1512 | 53.44% | 1.091189 |
| Slope 0.125; half 40; weighted share 0.85; global share 0.425 | 604/1116 | 54.12% | 1.136628 | 805/1512 | 53.24% | 1.091062 |
| Slope 0.125; half 40; weighted share 0.85; global share 0.5 | 604/1116 | 54.12% | 1.136400 | 805/1512 | 53.24% | 1.091015 |
| Slope 0.125; half 40; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136191 | 789/1512 | 52.18% | 1.091117 |
| Slope 0.125; half 40; weighted share 0.85; global share 0.65 | 609/1116 | 54.57% | 1.136128 | 782/1512 | 51.72% | 1.091324 |
| Slope 0.125; half 40; weighted share 0.9; global share 0.35 | 603/1116 | 54.03% | 1.137045 | 808/1512 | 53.44% | 1.091121 |
| Slope 0.125; half 40; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136670 | 806/1512 | 53.31% | 1.090999 |
| Slope 0.125; half 40; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136437 | 805/1512 | 53.24% | 1.090959 |
| Slope 0.125; half 40; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136224 | 788/1512 | 52.12% | 1.091056 |
| Slope 0.125; half 40; weighted share 0.9; global share 0.65 | 608/1116 | 54.48% | 1.136136 | 780/1512 | 51.59% | 1.091281 |
| Slope 0.125; half 40; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.137171 | 807/1512 | 53.37% | 1.090993 |
| Slope 0.125; half 40; weighted share 1; global share 0.425 | 602/1116 | 53.94% | 1.136755 | 807/1512 | 53.37% | 1.090890 |
| Slope 0.125; half 40; weighted share 1; global share 0.5 | 600/1116 | 53.76% | 1.136510 | 804/1512 | 53.17% | 1.090847 |
| Slope 0.125; half 40; weighted share 1; global share 0.575 | 600/1116 | 53.76% | 1.136291 | 791/1512 | 52.31% | 1.090949 |
| Slope 0.125; half 40; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136156 | 784/1512 | 51.85% | 1.091195 |
| Slope 0.125; half 45; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136616 | 791/1512 | 52.31% | 1.092791 |
| Slope 0.125; half 45; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136352 | 790/1512 | 52.25% | 1.092537 |
| Slope 0.125; half 45; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136252 | 788/1512 | 52.12% | 1.092316 |
| Slope 0.125; half 45; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136178 | 772/1512 | 51.06% | 1.092202 |
| Slope 0.125; half 45; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136139 | 770/1512 | 50.93% | 1.092188 |
| Slope 0.125; half 45; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136550 | 791/1512 | 52.31% | 1.092767 |
| Slope 0.125; half 45; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136304 | 790/1512 | 52.25% | 1.092523 |
| Slope 0.125; half 45; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136214 | 788/1512 | 52.12% | 1.092305 |
| Slope 0.125; half 45; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136145 | 772/1512 | 51.06% | 1.092199 |
| Slope 0.125; half 45; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136120 | 770/1512 | 50.93% | 1.092194 |
| Slope 0.125; half 45; weighted share 0.65; global share 0.35 | 616/1116 | 55.20% | 1.136529 | 791/1512 | 52.31% | 1.092757 |
| Slope 0.125; half 45; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136281 | 790/1512 | 52.25% | 1.092516 |
| Slope 0.125; half 45; weighted share 0.65; global share 0.5 | 617/1116 | 55.29% | 1.136194 | 788/1512 | 52.12% | 1.092300 |
| Slope 0.125; half 45; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136129 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 45; weighted share 0.65; global share 0.65 | 617/1116 | 55.29% | 1.136118 | 770/1512 | 50.93% | 1.092197 |
| Slope 0.125; half 45; weighted share 0.7; global share 0.35 | 613/1116 | 54.93% | 1.136509 | 791/1512 | 52.31% | 1.092746 |
| Slope 0.125; half 45; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136258 | 790/1512 | 52.25% | 1.092508 |
| Slope 0.125; half 45; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136175 | 788/1512 | 52.12% | 1.092294 |
| Slope 0.125; half 45; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136114 | 772/1512 | 51.06% | 1.092197 |
| Slope 0.125; half 45; weighted share 0.7; global share 0.65 | 615/1116 | 55.11% | 1.136117 | 770/1512 | 50.93% | 1.092200 |
| Slope 0.125; half 45; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136490 | 791/1512 | 52.31% | 1.092738 |
| Slope 0.125; half 45; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136238 | 790/1512 | 52.25% | 1.092501 |
| Slope 0.125; half 45; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136156 | 788/1512 | 52.12% | 1.092289 |
| Slope 0.125; half 45; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136108 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 45; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136117 | 770/1512 | 50.93% | 1.092203 |
| Slope 0.125; half 45; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136475 | 791/1512 | 52.31% | 1.092730 |
| Slope 0.125; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136226 | 790/1512 | 52.25% | 1.092494 |
| Slope 0.125; half 45; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136149 | 788/1512 | 52.12% | 1.092283 |
| Slope 0.125; half 45; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136103 | 772/1512 | 51.06% | 1.092195 |
| Slope 0.125; half 45; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136117 | 770/1512 | 50.93% | 1.092206 |
| Slope 0.125; half 45; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136469 | 791/1512 | 52.31% | 1.092722 |
| Slope 0.125; half 45; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136228 | 790/1512 | 52.25% | 1.092487 |
| Slope 0.125; half 45; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136147 | 788/1512 | 52.12% | 1.092278 |
| Slope 0.125; half 45; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136097 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 45; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.136116 | 770/1512 | 50.93% | 1.092209 |
| Slope 0.125; half 45; weighted share 0.9; global share 0.35 | 604/1116 | 54.12% | 1.136470 | 791/1512 | 52.31% | 1.092713 |
| Slope 0.125; half 45; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136230 | 790/1512 | 52.25% | 1.092479 |
| Slope 0.125; half 45; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136144 | 788/1512 | 52.12% | 1.092276 |
| Slope 0.125; half 45; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136097 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 45; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136116 | 770/1512 | 50.93% | 1.092212 |
| Slope 0.125; half 45; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.136473 | 791/1512 | 52.31% | 1.092697 |
| Slope 0.125; half 45; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136233 | 790/1512 | 52.25% | 1.092465 |
| Slope 0.125; half 45; weighted share 1; global share 0.5 | 601/1116 | 53.85% | 1.136139 | 788/1512 | 52.12% | 1.092273 |
| Slope 0.125; half 45; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136097 | 772/1512 | 51.06% | 1.092203 |
| Slope 0.125; half 45; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136120 | 770/1512 | 50.93% | 1.092221 |
| Slope 0.125; half 50; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136616 | 791/1512 | 52.31% | 1.092791 |
| Slope 0.125; half 50; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136352 | 790/1512 | 52.25% | 1.092537 |
| Slope 0.125; half 50; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136252 | 788/1512 | 52.12% | 1.092316 |
| Slope 0.125; half 50; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136178 | 772/1512 | 51.06% | 1.092202 |
| Slope 0.125; half 50; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136139 | 770/1512 | 50.93% | 1.092188 |
| Slope 0.125; half 50; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136550 | 791/1512 | 52.31% | 1.092767 |
| Slope 0.125; half 50; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136304 | 790/1512 | 52.25% | 1.092523 |
| Slope 0.125; half 50; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136214 | 788/1512 | 52.12% | 1.092305 |
| Slope 0.125; half 50; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136145 | 772/1512 | 51.06% | 1.092199 |
| Slope 0.125; half 50; weighted share 0.6; global share 0.65 | 612/1116 | 54.84% | 1.136120 | 770/1512 | 50.93% | 1.092194 |
| Slope 0.125; half 50; weighted share 0.65; global share 0.35 | 616/1116 | 55.20% | 1.136529 | 791/1512 | 52.31% | 1.092757 |
| Slope 0.125; half 50; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136281 | 790/1512 | 52.25% | 1.092516 |
| Slope 0.125; half 50; weighted share 0.65; global share 0.5 | 617/1116 | 55.29% | 1.136194 | 788/1512 | 52.12% | 1.092300 |
| Slope 0.125; half 50; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136129 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 50; weighted share 0.65; global share 0.65 | 617/1116 | 55.29% | 1.136118 | 770/1512 | 50.93% | 1.092197 |
| Slope 0.125; half 50; weighted share 0.7; global share 0.35 | 613/1116 | 54.93% | 1.136509 | 791/1512 | 52.31% | 1.092746 |
| Slope 0.125; half 50; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136258 | 790/1512 | 52.25% | 1.092508 |
| Slope 0.125; half 50; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136175 | 788/1512 | 52.12% | 1.092294 |
| Slope 0.125; half 50; weighted share 0.7; global share 0.575 | 610/1116 | 54.66% | 1.136114 | 772/1512 | 51.06% | 1.092197 |
| Slope 0.125; half 50; weighted share 0.7; global share 0.65 | 615/1116 | 55.11% | 1.136117 | 770/1512 | 50.93% | 1.092200 |
| Slope 0.125; half 50; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136490 | 791/1512 | 52.31% | 1.092738 |
| Slope 0.125; half 50; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136238 | 790/1512 | 52.25% | 1.092501 |
| Slope 0.125; half 50; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136156 | 788/1512 | 52.12% | 1.092289 |
| Slope 0.125; half 50; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136108 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 50; weighted share 0.75; global share 0.65 | 613/1116 | 54.93% | 1.136117 | 770/1512 | 50.93% | 1.092203 |
| Slope 0.125; half 50; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136475 | 791/1512 | 52.31% | 1.092730 |
| Slope 0.125; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136226 | 790/1512 | 52.25% | 1.092494 |
| Slope 0.125; half 50; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136149 | 788/1512 | 52.12% | 1.092283 |
| Slope 0.125; half 50; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136103 | 772/1512 | 51.06% | 1.092195 |
| Slope 0.125; half 50; weighted share 0.8; global share 0.65 | 613/1116 | 54.93% | 1.136117 | 770/1512 | 50.93% | 1.092206 |
| Slope 0.125; half 50; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136469 | 791/1512 | 52.31% | 1.092722 |
| Slope 0.125; half 50; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136228 | 790/1512 | 52.25% | 1.092487 |
| Slope 0.125; half 50; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136147 | 788/1512 | 52.12% | 1.092278 |
| Slope 0.125; half 50; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136097 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 50; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.136116 | 770/1512 | 50.93% | 1.092209 |
| Slope 0.125; half 50; weighted share 0.9; global share 0.35 | 604/1116 | 54.12% | 1.136470 | 791/1512 | 52.31% | 1.092713 |
| Slope 0.125; half 50; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136230 | 790/1512 | 52.25% | 1.092479 |
| Slope 0.125; half 50; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136144 | 788/1512 | 52.12% | 1.092276 |
| Slope 0.125; half 50; weighted share 0.9; global share 0.575 | 601/1116 | 53.85% | 1.136097 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 50; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136116 | 770/1512 | 50.93% | 1.092212 |
| Slope 0.125; half 50; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.136473 | 791/1512 | 52.31% | 1.092697 |
| Slope 0.125; half 50; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136233 | 790/1512 | 52.25% | 1.092465 |
| Slope 0.125; half 50; weighted share 1; global share 0.5 | 601/1116 | 53.85% | 1.136139 | 788/1512 | 52.12% | 1.092273 |
| Slope 0.125; half 50; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.136097 | 772/1512 | 51.06% | 1.092203 |
| Slope 0.125; half 50; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136120 | 770/1512 | 50.93% | 1.092221 |
| Slope 0.125; half 60; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136555 | 791/1512 | 52.31% | 1.092791 |
| Slope 0.125; half 60; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136283 | 790/1512 | 52.25% | 1.092537 |
| Slope 0.125; half 60; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136188 | 788/1512 | 52.12% | 1.092316 |
| Slope 0.125; half 60; weighted share 0.5; global share 0.575 | 616/1116 | 55.20% | 1.136123 | 772/1512 | 51.06% | 1.092202 |
| Slope 0.125; half 60; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.136091 | 770/1512 | 50.93% | 1.092188 |
| Slope 0.125; half 60; weighted share 0.6; global share 0.35 | 612/1116 | 54.84% | 1.136476 | 791/1512 | 52.31% | 1.092767 |
| Slope 0.125; half 60; weighted share 0.6; global share 0.425 | 614/1116 | 55.02% | 1.136221 | 790/1512 | 52.25% | 1.092523 |
| Slope 0.125; half 60; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136137 | 788/1512 | 52.12% | 1.092305 |
| Slope 0.125; half 60; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.136080 | 772/1512 | 51.06% | 1.092199 |
| Slope 0.125; half 60; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136060 | 770/1512 | 50.93% | 1.092194 |
| Slope 0.125; half 60; weighted share 0.65; global share 0.35 | 616/1116 | 55.20% | 1.136449 | 791/1512 | 52.31% | 1.092757 |
| Slope 0.125; half 60; weighted share 0.65; global share 0.425 | 616/1116 | 55.20% | 1.136191 | 790/1512 | 52.25% | 1.092516 |
| Slope 0.125; half 60; weighted share 0.65; global share 0.5 | 617/1116 | 55.29% | 1.136111 | 788/1512 | 52.12% | 1.092300 |
| Slope 0.125; half 60; weighted share 0.65; global share 0.575 | 616/1116 | 55.20% | 1.136058 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 60; weighted share 0.65; global share 0.65 | 614/1116 | 55.02% | 1.136052 | 770/1512 | 50.93% | 1.092197 |
| Slope 0.125; half 60; weighted share 0.7; global share 0.35 | 613/1116 | 54.93% | 1.136422 | 791/1512 | 52.31% | 1.092746 |
| Slope 0.125; half 60; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136162 | 790/1512 | 52.25% | 1.092508 |
| Slope 0.125; half 60; weighted share 0.7; global share 0.5 | 614/1116 | 55.02% | 1.136085 | 788/1512 | 52.12% | 1.092294 |
| Slope 0.125; half 60; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136038 | 772/1512 | 51.06% | 1.092197 |
| Slope 0.125; half 60; weighted share 0.7; global share 0.65 | 613/1116 | 54.93% | 1.136045 | 770/1512 | 50.93% | 1.092200 |
| Slope 0.125; half 60; weighted share 0.75; global share 0.35 | 612/1116 | 54.84% | 1.136397 | 791/1512 | 52.31% | 1.092738 |
| Slope 0.125; half 60; weighted share 0.75; global share 0.425 | 614/1116 | 55.02% | 1.136134 | 790/1512 | 52.25% | 1.092501 |
| Slope 0.125; half 60; weighted share 0.75; global share 0.5 | 614/1116 | 55.02% | 1.136059 | 788/1512 | 52.12% | 1.092289 |
| Slope 0.125; half 60; weighted share 0.75; global share 0.575 | 612/1116 | 54.84% | 1.136026 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 60; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136038 | 770/1512 | 50.93% | 1.092203 |
| Slope 0.125; half 60; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136375 | 791/1512 | 52.31% | 1.092730 |
| Slope 0.125; half 60; weighted share 0.8; global share 0.425 | 610/1116 | 54.66% | 1.136116 | 790/1512 | 52.25% | 1.092494 |
| Slope 0.125; half 60; weighted share 0.8; global share 0.5 | 609/1116 | 54.57% | 1.136046 | 788/1512 | 52.12% | 1.092283 |
| Slope 0.125; half 60; weighted share 0.8; global share 0.575 | 611/1116 | 54.75% | 1.136015 | 772/1512 | 51.06% | 1.092195 |
| Slope 0.125; half 60; weighted share 0.8; global share 0.65 | 612/1116 | 54.84% | 1.136031 | 770/1512 | 50.93% | 1.092206 |
| Slope 0.125; half 60; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136362 | 791/1512 | 52.31% | 1.092722 |
| Slope 0.125; half 60; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136110 | 790/1512 | 52.25% | 1.092487 |
| Slope 0.125; half 60; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136037 | 788/1512 | 52.12% | 1.092278 |
| Slope 0.125; half 60; weighted share 0.85; global share 0.575 | 606/1116 | 54.30% | 1.136004 | 772/1512 | 51.06% | 1.092196 |
| Slope 0.125; half 60; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.136024 | 770/1512 | 50.93% | 1.092209 |
| Slope 0.125; half 60; weighted share 0.9; global share 0.35 | 604/1116 | 54.12% | 1.136357 | 791/1512 | 52.31% | 1.092713 |
| Slope 0.125; half 60; weighted share 0.9; global share 0.425 | 605/1116 | 54.21% | 1.136104 | 790/1512 | 52.25% | 1.092479 |
| Slope 0.125; half 60; weighted share 0.9; global share 0.5 | 603/1116 | 54.03% | 1.136028 | 788/1512 | 52.12% | 1.092276 |
| Slope 0.125; half 60; weighted share 0.9; global share 0.575 | 603/1116 | 54.03% | 1.135997 | 772/1512 | 51.06% | 1.092198 |
| Slope 0.125; half 60; weighted share 0.9; global share 0.65 | 605/1116 | 54.21% | 1.136018 | 770/1512 | 50.93% | 1.092212 |
| Slope 0.125; half 60; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.136346 | 791/1512 | 52.31% | 1.092697 |
| Slope 0.125; half 60; weighted share 1; global share 0.425 | 604/1116 | 54.12% | 1.136093 | 790/1512 | 52.25% | 1.092465 |
| Slope 0.125; half 60; weighted share 1; global share 0.5 | 601/1116 | 53.85% | 1.136010 | 788/1512 | 52.12% | 1.092273 |
| Slope 0.125; half 60; weighted share 1; global share 0.575 | 603/1116 | 54.03% | 1.135982 | 772/1512 | 51.06% | 1.092203 |
| Slope 0.125; half 60; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136009 | 770/1512 | 50.93% | 1.092221 |
| Slope 0.125; half 80; weighted share 0.5; global share 0.35 | 609/1116 | 54.57% | 1.136244 | 791/1512 | 52.31% | 1.092862 |
| Slope 0.125; half 80; weighted share 0.5; global share 0.425 | 607/1116 | 54.39% | 1.136012 | 790/1512 | 52.25% | 1.092596 |
| Slope 0.125; half 80; weighted share 0.5; global share 0.5 | 609/1116 | 54.57% | 1.135952 | 788/1512 | 52.12% | 1.092362 |
| Slope 0.125; half 80; weighted share 0.5; global share 0.575 | 617/1116 | 55.29% | 1.135923 | 772/1512 | 51.06% | 1.092234 |
| Slope 0.125; half 80; weighted share 0.5; global share 0.65 | 608/1116 | 54.48% | 1.135938 | 770/1512 | 50.93% | 1.092203 |
| Slope 0.125; half 80; weighted share 0.6; global share 0.35 | 614/1116 | 55.02% | 1.136086 | 791/1512 | 52.31% | 1.092853 |
| Slope 0.125; half 80; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.135896 | 790/1512 | 52.25% | 1.092593 |
| Slope 0.125; half 80; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.135854 | 788/1512 | 52.12% | 1.092359 |
| Slope 0.125; half 80; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.135839 | 772/1512 | 51.06% | 1.092238 |
| Slope 0.125; half 80; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.135872 | 770/1512 | 50.93% | 1.092212 |
| Slope 0.125; half 80; weighted share 0.65; global share 0.35 | 615/1116 | 55.11% | 1.136020 | 791/1512 | 52.31% | 1.092848 |
| Slope 0.125; half 80; weighted share 0.65; global share 0.425 | 612/1116 | 54.84% | 1.135839 | 790/1512 | 52.25% | 1.092591 |
| Slope 0.125; half 80; weighted share 0.65; global share 0.5 | 612/1116 | 54.84% | 1.135804 | 788/1512 | 52.12% | 1.092358 |
| Slope 0.125; half 80; weighted share 0.65; global share 0.575 | 616/1116 | 55.20% | 1.135797 | 772/1512 | 51.06% | 1.092240 |
| Slope 0.125; half 80; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.135845 | 770/1512 | 50.93% | 1.092216 |
| Slope 0.125; half 80; weighted share 0.7; global share 0.35 | 615/1116 | 55.11% | 1.135954 | 791/1512 | 52.31% | 1.092845 |
| Slope 0.125; half 80; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.135782 | 790/1512 | 52.25% | 1.092590 |
| Slope 0.125; half 80; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.135755 | 788/1512 | 52.12% | 1.092357 |
| Slope 0.125; half 80; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.135757 | 772/1512 | 51.06% | 1.092242 |
| Slope 0.125; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135821 | 770/1512 | 50.93% | 1.092221 |
| Slope 0.125; half 80; weighted share 0.75; global share 0.35 | 615/1116 | 55.11% | 1.135891 | 791/1512 | 52.31% | 1.092843 |
| Slope 0.125; half 80; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.135725 | 790/1512 | 52.25% | 1.092589 |
| Slope 0.125; half 80; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.135706 | 788/1512 | 52.12% | 1.092356 |
| Slope 0.125; half 80; weighted share 0.75; global share 0.575 | 615/1116 | 55.11% | 1.135726 | 772/1512 | 51.06% | 1.092245 |
| Slope 0.125; half 80; weighted share 0.75; global share 0.65 | 608/1116 | 54.48% | 1.135796 | 770/1512 | 50.93% | 1.092225 |
| Slope 0.125; half 80; weighted share 0.8; global share 0.35 | 615/1116 | 55.11% | 1.135832 | 791/1512 | 52.31% | 1.092841 |
| Slope 0.125; half 80; weighted share 0.8; global share 0.425 | 614/1116 | 55.02% | 1.135675 | 790/1512 | 52.25% | 1.092587 |
| Slope 0.125; half 80; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.135669 | 788/1512 | 52.12% | 1.092354 |
| Slope 0.125; half 80; weighted share 0.8; global share 0.575 | 615/1116 | 55.11% | 1.135695 | 772/1512 | 51.06% | 1.092247 |
| Slope 0.125; half 80; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.135772 | 770/1512 | 50.93% | 1.092230 |
| Slope 0.125; half 80; weighted share 0.85; global share 0.35 | 615/1116 | 55.11% | 1.135782 | 791/1512 | 52.31% | 1.092840 |
| Slope 0.125; half 80; weighted share 0.85; global share 0.425 | 614/1116 | 55.02% | 1.135637 | 790/1512 | 52.25% | 1.092586 |
| Slope 0.125; half 80; weighted share 0.85; global share 0.5 | 609/1116 | 54.57% | 1.135637 | 788/1512 | 52.12% | 1.092354 |
| Slope 0.125; half 80; weighted share 0.85; global share 0.575 | 614/1116 | 55.02% | 1.135664 | 772/1512 | 51.06% | 1.092250 |
| Slope 0.125; half 80; weighted share 0.85; global share 0.65 | 607/1116 | 54.39% | 1.135747 | 770/1512 | 50.93% | 1.092234 |
| Slope 0.125; half 80; weighted share 0.9; global share 0.35 | 614/1116 | 55.02% | 1.135740 | 791/1512 | 52.31% | 1.092838 |
| Slope 0.125; half 80; weighted share 0.9; global share 0.425 | 614/1116 | 55.02% | 1.135600 | 790/1512 | 52.25% | 1.092584 |
| Slope 0.125; half 80; weighted share 0.9; global share 0.5 | 609/1116 | 54.57% | 1.135604 | 788/1512 | 52.12% | 1.092356 |
| Slope 0.125; half 80; weighted share 0.9; global share 0.575 | 615/1116 | 55.11% | 1.135636 | 772/1512 | 51.06% | 1.092256 |
| Slope 0.125; half 80; weighted share 0.9; global share 0.65 | 606/1116 | 54.30% | 1.135723 | 770/1512 | 50.93% | 1.092239 |
| Slope 0.125; half 80; weighted share 1; global share 0.35 | 613/1116 | 54.93% | 1.135655 | 791/1512 | 52.31% | 1.092835 |
| Slope 0.125; half 80; weighted share 1; global share 0.425 | 615/1116 | 55.11% | 1.135524 | 790/1512 | 52.25% | 1.092581 |
| Slope 0.125; half 80; weighted share 1; global share 0.5 | 609/1116 | 54.57% | 1.135539 | 788/1512 | 52.12% | 1.092361 |
| Slope 0.125; half 80; weighted share 1; global share 0.575 | 616/1116 | 55.20% | 1.135582 | 772/1512 | 51.06% | 1.092267 |
| Slope 0.125; half 80; weighted share 1; global share 0.65 | 606/1116 | 54.30% | 1.135679 | 770/1512 | 50.93% | 1.092251 |
| Slope 0.14; half 15; weighted share 0.5; global share 0.35 | 599/1116 | 53.67% | 1.136812 | 807/1512 | 53.37% | 1.091564 |
| Slope 0.14; half 15; weighted share 0.5; global share 0.425 | 602/1116 | 53.94% | 1.136468 | 803/1512 | 53.11% | 1.091473 |
| Slope 0.14; half 15; weighted share 0.5; global share 0.5 | 601/1116 | 53.85% | 1.136210 | 794/1512 | 52.51% | 1.091437 |
| Slope 0.14; half 15; weighted share 0.5; global share 0.575 | 601/1116 | 53.85% | 1.136022 | 786/1512 | 51.98% | 1.091526 |
| Slope 0.14; half 15; weighted share 0.5; global share 0.65 | 597/1116 | 53.49% | 1.135990 | 776/1512 | 51.32% | 1.091690 |
| Slope 0.14; half 15; weighted share 0.6; global share 0.35 | 595/1116 | 53.32% | 1.137037 | 805/1512 | 53.24% | 1.091342 |
| Slope 0.14; half 15; weighted share 0.6; global share 0.425 | 601/1116 | 53.85% | 1.136649 | 807/1512 | 53.37% | 1.091266 |
| Slope 0.14; half 15; weighted share 0.6; global share 0.5 | 597/1116 | 53.49% | 1.136362 | 804/1512 | 53.17% | 1.091272 |
| Slope 0.14; half 15; weighted share 0.6; global share 0.575 | 595/1116 | 53.32% | 1.136143 | 784/1512 | 51.85% | 1.091396 |
| Slope 0.14; half 15; weighted share 0.6; global share 0.65 | 599/1116 | 53.67% | 1.136024 | 780/1512 | 51.59% | 1.091605 |
| Slope 0.14; half 15; weighted share 0.65; global share 0.35 | 591/1116 | 52.96% | 1.137169 | 806/1512 | 53.31% | 1.091243 |
| Slope 0.14; half 15; weighted share 0.65; global share 0.425 | 597/1116 | 53.49% | 1.136740 | 807/1512 | 53.37% | 1.091179 |
| Slope 0.14; half 15; weighted share 0.65; global share 0.5 | 593/1116 | 53.14% | 1.136443 | 803/1512 | 53.11% | 1.091195 |
| Slope 0.14; half 15; weighted share 0.65; global share 0.575 | 599/1116 | 53.67% | 1.136211 | 783/1512 | 51.79% | 1.091337 |
| Slope 0.14; half 15; weighted share 0.65; global share 0.65 | 600/1116 | 53.76% | 1.136076 | 785/1512 | 51.92% | 1.091566 |
| Slope 0.14; half 15; weighted share 0.7; global share 0.35 | 593/1116 | 53.14% | 1.137311 | 807/1512 | 53.37% | 1.091166 |
| Slope 0.14; half 15; weighted share 0.7; global share 0.425 | 589/1116 | 52.78% | 1.136859 | 806/1512 | 53.31% | 1.091101 |
| Slope 0.14; half 15; weighted share 0.7; global share 0.5 | 595/1116 | 53.32% | 1.136529 | 806/1512 | 53.31% | 1.091127 |
| Slope 0.14; half 15; weighted share 0.7; global share 0.575 | 597/1116 | 53.49% | 1.136286 | 786/1512 | 51.98% | 1.091282 |
| Slope 0.14; half 15; weighted share 0.7; global share 0.65 | 599/1116 | 53.67% | 1.136147 | 775/1512 | 51.26% | 1.091529 |
| Slope 0.14; half 15; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.137469 | 808/1512 | 53.44% | 1.091094 |
| Slope 0.14; half 15; weighted share 0.75; global share 0.425 | 590/1116 | 52.87% | 1.136989 | 806/1512 | 53.31% | 1.091037 |
| Slope 0.14; half 15; weighted share 0.75; global share 0.5 | 595/1116 | 53.32% | 1.136620 | 806/1512 | 53.31% | 1.091070 |
| Slope 0.14; half 15; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136370 | 790/1512 | 52.25% | 1.091230 |
| Slope 0.14; half 15; weighted share 0.75; global share 0.65 | 601/1116 | 53.85% | 1.136221 | 782/1512 | 51.72% | 1.091493 |
| Slope 0.14; half 15; weighted share 0.8; global share 0.35 | 586/1116 | 52.51% | 1.137656 | 808/1512 | 53.44% | 1.091030 |
| Slope 0.14; half 15; weighted share 0.8; global share 0.425 | 589/1116 | 52.78% | 1.137129 | 808/1512 | 53.44% | 1.090986 |
| Slope 0.14; half 15; weighted share 0.8; global share 0.5 | 593/1116 | 53.14% | 1.136719 | 805/1512 | 53.24% | 1.091017 |
| Slope 0.14; half 15; weighted share 0.8; global share 0.575 | 601/1116 | 53.85% | 1.136457 | 788/1512 | 52.12% | 1.091182 |
| Slope 0.14; half 15; weighted share 0.8; global share 0.65 | 594/1116 | 53.23% | 1.136296 | 778/1512 | 51.46% | 1.091458 |
| Slope 0.14; half 15; weighted share 0.85; global share 0.35 | 586/1116 | 52.51% | 1.137864 | 807/1512 | 53.37% | 1.090970 |
| Slope 0.14; half 15; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.137276 | 808/1512 | 53.44% | 1.090943 |
| Slope 0.14; half 15; weighted share 0.85; global share 0.5 | 594/1116 | 53.23% | 1.136846 | 804/1512 | 53.17% | 1.090971 |
| Slope 0.14; half 15; weighted share 0.85; global share 0.575 | 600/1116 | 53.76% | 1.136549 | 787/1512 | 52.05% | 1.091141 |
| Slope 0.14; half 15; weighted share 0.85; global share 0.65 | 591/1116 | 52.96% | 1.136370 | 779/1512 | 51.52% | 1.091424 |
| Slope 0.14; half 15; weighted share 0.9; global share 0.35 | 584/1116 | 52.33% | 1.138071 | 807/1512 | 53.37% | 1.090921 |
| Slope 0.14; half 15; weighted share 0.9; global share 0.425 | 596/1116 | 53.41% | 1.137441 | 809/1512 | 53.51% | 1.090905 |
| Slope 0.14; half 15; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136986 | 804/1512 | 53.17% | 1.090936 |
| Slope 0.14; half 15; weighted share 0.9; global share 0.575 | 599/1116 | 53.67% | 1.136646 | 790/1512 | 52.25% | 1.091114 |
| Slope 0.14; half 15; weighted share 0.9; global share 0.65 | 591/1116 | 52.96% | 1.136447 | 783/1512 | 51.79% | 1.091390 |
| Slope 0.14; half 15; weighted share 1; global share 0.35 | 588/1116 | 52.69% | 1.138526 | 807/1512 | 53.37% | 1.090870 |
| Slope 0.14; half 15; weighted share 1; global share 0.425 | 585/1116 | 52.42% | 1.137826 | 807/1512 | 53.37% | 1.090849 |
| Slope 0.14; half 15; weighted share 1; global share 0.5 | 590/1116 | 52.87% | 1.137278 | 804/1512 | 53.17% | 1.090900 |
| Slope 0.14; half 15; weighted share 1; global share 0.575 | 589/1116 | 52.78% | 1.136874 | 789/1512 | 52.18% | 1.091062 |
| Slope 0.14; half 15; weighted share 1; global share 0.65 | 595/1116 | 53.32% | 1.136611 | 785/1512 | 51.92% | 1.091324 |
| Slope 0.14; half 20; weighted share 0.5; global share 0.35 | 613/1116 | 54.93% | 1.136398 | 804/1512 | 53.17% | 1.091502 |
| Slope 0.14; half 20; weighted share 0.5; global share 0.425 | 615/1116 | 55.11% | 1.136065 | 805/1512 | 53.24% | 1.091438 |
| Slope 0.14; half 20; weighted share 0.5; global share 0.5 | 614/1116 | 55.02% | 1.135855 | 799/1512 | 52.84% | 1.091397 |
| Slope 0.14; half 20; weighted share 0.5; global share 0.575 | 612/1116 | 54.84% | 1.135760 | 781/1512 | 51.65% | 1.091467 |
| Slope 0.14; half 20; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.135791 | 776/1512 | 51.32% | 1.091637 |
| Slope 0.14; half 20; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136478 | 805/1512 | 53.24% | 1.091265 |
| Slope 0.14; half 20; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.136142 | 805/1512 | 53.24% | 1.091198 |
| Slope 0.14; half 20; weighted share 0.6; global share 0.5 | 609/1116 | 54.57% | 1.135909 | 800/1512 | 52.91% | 1.091203 |
| Slope 0.14; half 20; weighted share 0.6; global share 0.575 | 608/1116 | 54.48% | 1.135762 | 784/1512 | 51.85% | 1.091316 |
| Slope 0.14; half 20; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.135777 | 776/1512 | 51.32% | 1.091529 |
| Slope 0.14; half 20; weighted share 0.65; global share 0.35 | 602/1116 | 53.94% | 1.136523 | 804/1512 | 53.17% | 1.091151 |
| Slope 0.14; half 20; weighted share 0.65; global share 0.425 | 605/1116 | 54.21% | 1.136185 | 807/1512 | 53.37% | 1.091095 |
| Slope 0.14; half 20; weighted share 0.65; global share 0.5 | 605/1116 | 54.21% | 1.135946 | 804/1512 | 53.17% | 1.091109 |
| Slope 0.14; half 20; weighted share 0.65; global share 0.575 | 605/1116 | 54.21% | 1.135791 | 785/1512 | 51.92% | 1.091248 |
| Slope 0.14; half 20; weighted share 0.65; global share 0.65 | 606/1116 | 54.30% | 1.135777 | 779/1512 | 51.52% | 1.091477 |
| Slope 0.14; half 20; weighted share 0.7; global share 0.35 | 596/1116 | 53.41% | 1.136590 | 805/1512 | 53.24% | 1.091043 |
| Slope 0.14; half 20; weighted share 0.7; global share 0.425 | 603/1116 | 54.03% | 1.136231 | 806/1512 | 53.31% | 1.090997 |
| Slope 0.14; half 20; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.135990 | 803/1512 | 53.11% | 1.091018 |
| Slope 0.14; half 20; weighted share 0.7; global share 0.575 | 600/1116 | 53.76% | 1.135825 | 781/1512 | 51.65% | 1.091181 |
| Slope 0.14; half 20; weighted share 0.7; global share 0.65 | 605/1116 | 54.21% | 1.135788 | 784/1512 | 51.85% | 1.091425 |
| Slope 0.14; half 20; weighted share 0.75; global share 0.35 | 597/1116 | 53.49% | 1.136668 | 806/1512 | 53.31% | 1.090947 |
| Slope 0.14; half 20; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136281 | 806/1512 | 53.31% | 1.090905 |
| Slope 0.14; half 20; weighted share 0.75; global share 0.5 | 601/1116 | 53.85% | 1.136039 | 804/1512 | 53.17% | 1.090933 |
| Slope 0.14; half 20; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.135862 | 785/1512 | 51.92% | 1.091114 |
| Slope 0.14; half 20; weighted share 0.75; global share 0.65 | 601/1116 | 53.85% | 1.135810 | 776/1512 | 51.32% | 1.091374 |
| Slope 0.14; half 20; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.136749 | 806/1512 | 53.31% | 1.090855 |
| Slope 0.14; half 20; weighted share 0.8; global share 0.425 | 595/1116 | 53.32% | 1.136332 | 805/1512 | 53.24% | 1.090814 |
| Slope 0.14; half 20; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136088 | 807/1512 | 53.37% | 1.090861 |
| Slope 0.14; half 20; weighted share 0.8; global share 0.575 | 599/1116 | 53.67% | 1.135904 | 790/1512 | 52.25% | 1.091047 |
| Slope 0.14; half 20; weighted share 0.8; global share 0.65 | 598/1116 | 53.58% | 1.135844 | 780/1512 | 51.59% | 1.091324 |
| Slope 0.14; half 20; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.136843 | 807/1512 | 53.37% | 1.090766 |
| Slope 0.14; half 20; weighted share 0.85; global share 0.425 | 594/1116 | 53.23% | 1.136404 | 806/1512 | 53.31% | 1.090738 |
| Slope 0.14; half 20; weighted share 0.85; global share 0.5 | 599/1116 | 53.67% | 1.136137 | 805/1512 | 53.24% | 1.090796 |
| Slope 0.14; half 20; weighted share 0.85; global share 0.575 | 598/1116 | 53.58% | 1.135954 | 787/1512 | 52.05% | 1.090982 |
| Slope 0.14; half 20; weighted share 0.85; global share 0.65 | 599/1116 | 53.67% | 1.135889 | 783/1512 | 51.79% | 1.091275 |
| Slope 0.14; half 20; weighted share 0.9; global share 0.35 | 593/1116 | 53.14% | 1.136960 | 807/1512 | 53.37% | 1.090684 |
| Slope 0.14; half 20; weighted share 0.9; global share 0.425 | 598/1116 | 53.58% | 1.136486 | 807/1512 | 53.37% | 1.090673 |
| Slope 0.14; half 20; weighted share 0.9; global share 0.5 | 594/1116 | 53.23% | 1.136187 | 805/1512 | 53.24% | 1.090734 |
| Slope 0.14; half 20; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136005 | 789/1512 | 52.18% | 1.090918 |
| Slope 0.14; half 20; weighted share 0.9; global share 0.65 | 597/1116 | 53.49% | 1.135935 | 779/1512 | 51.52% | 1.091227 |
| Slope 0.14; half 20; weighted share 1; global share 0.35 | 589/1116 | 52.78% | 1.137206 | 806/1512 | 53.31% | 1.090534 |
| Slope 0.14; half 20; weighted share 1; global share 0.425 | 590/1116 | 52.87% | 1.136680 | 808/1512 | 53.44% | 1.090551 |
| Slope 0.14; half 20; weighted share 1; global share 0.5 | 595/1116 | 53.32% | 1.136318 | 804/1512 | 53.17% | 1.090619 |
| Slope 0.14; half 20; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136119 | 791/1512 | 52.31% | 1.090819 |
| Slope 0.14; half 20; weighted share 1; global share 0.65 | 601/1116 | 53.85% | 1.136027 | 785/1512 | 51.92% | 1.091134 |
| Slope 0.14; half 25; weighted share 0.5; global share 0.35 | 612/1116 | 54.84% | 1.136621 | 804/1512 | 53.17% | 1.091708 |
| Slope 0.14; half 25; weighted share 0.5; global share 0.425 | 614/1116 | 55.02% | 1.136243 | 801/1512 | 52.98% | 1.091598 |
| Slope 0.14; half 25; weighted share 0.5; global share 0.5 | 615/1116 | 55.11% | 1.136013 | 797/1512 | 52.71% | 1.091520 |
| Slope 0.14; half 25; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.135940 | 783/1512 | 51.79% | 1.091535 |
| Slope 0.14; half 25; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.135956 | 776/1512 | 51.32% | 1.091672 |
| Slope 0.14; half 25; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136717 | 805/1512 | 53.24% | 1.091499 |
| Slope 0.14; half 25; weighted share 0.6; global share 0.425 | 610/1116 | 54.66% | 1.136339 | 805/1512 | 53.24% | 1.091381 |
| Slope 0.14; half 25; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136078 | 800/1512 | 52.91% | 1.091336 |
| Slope 0.14; half 25; weighted share 0.6; global share 0.575 | 609/1116 | 54.57% | 1.135956 | 781/1512 | 51.65% | 1.091393 |
| Slope 0.14; half 25; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.135952 | 779/1512 | 51.52% | 1.091564 |
| Slope 0.14; half 25; weighted share 0.65; global share 0.35 | 601/1116 | 53.85% | 1.136781 | 805/1512 | 53.24% | 1.091397 |
| Slope 0.14; half 25; weighted share 0.65; global share 0.425 | 605/1116 | 54.21% | 1.136397 | 807/1512 | 53.37% | 1.091287 |
| Slope 0.14; half 25; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136126 | 805/1512 | 53.24% | 1.091246 |
| Slope 0.14; half 25; weighted share 0.65; global share 0.575 | 605/1116 | 54.21% | 1.135968 | 784/1512 | 51.85% | 1.091327 |
| Slope 0.14; half 25; weighted share 0.65; global share 0.65 | 605/1116 | 54.21% | 1.135955 | 780/1512 | 51.59% | 1.091511 |
| Slope 0.14; half 25; weighted share 0.7; global share 0.35 | 595/1116 | 53.32% | 1.136846 | 804/1512 | 53.17% | 1.091298 |
| Slope 0.14; half 25; weighted share 0.7; global share 0.425 | 603/1116 | 54.03% | 1.136456 | 806/1512 | 53.31% | 1.091198 |
| Slope 0.14; half 25; weighted share 0.7; global share 0.5 | 605/1116 | 54.21% | 1.136178 | 802/1512 | 53.04% | 1.091159 |
| Slope 0.14; half 25; weighted share 0.7; global share 0.575 | 601/1116 | 53.85% | 1.135992 | 780/1512 | 51.59% | 1.091261 |
| Slope 0.14; half 25; weighted share 0.7; global share 0.65 | 603/1116 | 54.03% | 1.135973 | 784/1512 | 51.85% | 1.091460 |
| Slope 0.14; half 25; weighted share 0.75; global share 0.35 | 596/1116 | 53.41% | 1.136911 | 806/1512 | 53.31% | 1.091212 |
| Slope 0.14; half 25; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136514 | 806/1512 | 53.31% | 1.091109 |
| Slope 0.14; half 25; weighted share 0.75; global share 0.5 | 602/1116 | 53.94% | 1.136234 | 804/1512 | 53.17% | 1.091074 |
| Slope 0.14; half 25; weighted share 0.75; global share 0.575 | 601/1116 | 53.85% | 1.136029 | 787/1512 | 52.05% | 1.091195 |
| Slope 0.14; half 25; weighted share 0.75; global share 0.65 | 601/1116 | 53.85% | 1.135999 | 785/1512 | 51.92% | 1.091410 |
| Slope 0.14; half 25; weighted share 0.8; global share 0.35 | 596/1116 | 53.41% | 1.136977 | 806/1512 | 53.31% | 1.091132 |
| Slope 0.14; half 25; weighted share 0.8; global share 0.425 | 595/1116 | 53.32% | 1.136572 | 805/1512 | 53.24% | 1.091021 |
| Slope 0.14; half 25; weighted share 0.8; global share 0.5 | 600/1116 | 53.76% | 1.136290 | 806/1512 | 53.31% | 1.091003 |
| Slope 0.14; half 25; weighted share 0.8; global share 0.575 | 598/1116 | 53.58% | 1.136075 | 792/1512 | 52.38% | 1.091129 |
| Slope 0.14; half 25; weighted share 0.8; global share 0.65 | 599/1116 | 53.67% | 1.136026 | 783/1512 | 51.79% | 1.091361 |
| Slope 0.14; half 25; weighted share 0.85; global share 0.35 | 594/1116 | 53.23% | 1.137068 | 807/1512 | 53.37% | 1.091051 |
| Slope 0.14; half 25; weighted share 0.85; global share 0.425 | 595/1116 | 53.32% | 1.136632 | 806/1512 | 53.31% | 1.090944 |
| Slope 0.14; half 25; weighted share 0.85; global share 0.5 | 601/1116 | 53.85% | 1.136346 | 805/1512 | 53.24% | 1.090937 |
| Slope 0.14; half 25; weighted share 0.85; global share 0.575 | 597/1116 | 53.49% | 1.136124 | 788/1512 | 52.12% | 1.091063 |
| Slope 0.14; half 25; weighted share 0.85; global share 0.65 | 598/1116 | 53.58% | 1.136052 | 784/1512 | 51.85% | 1.091314 |
| Slope 0.14; half 25; weighted share 0.9; global share 0.35 | 593/1116 | 53.14% | 1.137191 | 807/1512 | 53.37% | 1.090971 |
| Slope 0.14; half 25; weighted share 0.9; global share 0.425 | 599/1116 | 53.67% | 1.136697 | 807/1512 | 53.37% | 1.090879 |
| Slope 0.14; half 25; weighted share 0.9; global share 0.5 | 596/1116 | 53.41% | 1.136403 | 805/1512 | 53.24% | 1.090873 |
| Slope 0.14; half 25; weighted share 0.9; global share 0.575 | 600/1116 | 53.76% | 1.136175 | 789/1512 | 52.18% | 1.090998 |
| Slope 0.14; half 25; weighted share 0.9; global share 0.65 | 598/1116 | 53.58% | 1.136078 | 780/1512 | 51.59% | 1.091267 |
| Slope 0.14; half 25; weighted share 1; global share 0.35 | 589/1116 | 52.78% | 1.137439 | 806/1512 | 53.31% | 1.090818 |
| Slope 0.14; half 25; weighted share 1; global share 0.425 | 593/1116 | 53.14% | 1.136863 | 808/1512 | 53.44% | 1.090759 |
| Slope 0.14; half 25; weighted share 1; global share 0.5 | 596/1116 | 53.41% | 1.136528 | 804/1512 | 53.17% | 1.090747 |
| Slope 0.14; half 25; weighted share 1; global share 0.575 | 596/1116 | 53.41% | 1.136288 | 792/1512 | 52.38% | 1.090892 |
| Slope 0.14; half 25; weighted share 1; global share 0.65 | 599/1116 | 53.67% | 1.136155 | 785/1512 | 51.92% | 1.091177 |
| Slope 0.14; half 30; weighted share 0.5; global share 0.35 | 612/1116 | 54.84% | 1.136758 | 804/1512 | 53.17% | 1.091714 |
| Slope 0.14; half 30; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136378 | 801/1512 | 52.98% | 1.091604 |
| Slope 0.14; half 30; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136157 | 797/1512 | 52.71% | 1.091524 |
| Slope 0.14; half 30; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136062 | 783/1512 | 51.79% | 1.091538 |
| Slope 0.14; half 30; weighted share 0.5; global share 0.65 | 610/1116 | 54.66% | 1.136045 | 776/1512 | 51.32% | 1.091674 |
| Slope 0.14; half 30; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136853 | 805/1512 | 53.24% | 1.091507 |
| Slope 0.14; half 30; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136465 | 805/1512 | 53.24% | 1.091387 |
| Slope 0.14; half 30; weighted share 0.6; global share 0.5 | 611/1116 | 54.75% | 1.136216 | 800/1512 | 52.91% | 1.091340 |
| Slope 0.14; half 30; weighted share 0.6; global share 0.575 | 610/1116 | 54.66% | 1.136085 | 781/1512 | 51.65% | 1.091396 |
| Slope 0.14; half 30; weighted share 0.6; global share 0.65 | 607/1116 | 54.39% | 1.136059 | 779/1512 | 51.52% | 1.091565 |
| Slope 0.14; half 30; weighted share 0.65; global share 0.35 | 603/1116 | 54.03% | 1.136916 | 805/1512 | 53.24% | 1.091405 |
| Slope 0.14; half 30; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136517 | 807/1512 | 53.37% | 1.091293 |
| Slope 0.14; half 30; weighted share 0.65; global share 0.5 | 606/1116 | 54.30% | 1.136258 | 805/1512 | 53.24% | 1.091250 |
| Slope 0.14; half 30; weighted share 0.65; global share 0.575 | 605/1116 | 54.21% | 1.136097 | 784/1512 | 51.85% | 1.091329 |
| Slope 0.14; half 30; weighted share 0.65; global share 0.65 | 602/1116 | 53.94% | 1.136070 | 780/1512 | 51.59% | 1.091513 |
| Slope 0.14; half 30; weighted share 0.7; global share 0.35 | 602/1116 | 53.94% | 1.136978 | 804/1512 | 53.17% | 1.091307 |
| Slope 0.14; half 30; weighted share 0.7; global share 0.425 | 603/1116 | 54.03% | 1.136573 | 806/1512 | 53.31% | 1.091205 |
| Slope 0.14; half 30; weighted share 0.7; global share 0.5 | 604/1116 | 54.12% | 1.136302 | 802/1512 | 53.04% | 1.091164 |
| Slope 0.14; half 30; weighted share 0.7; global share 0.575 | 600/1116 | 53.76% | 1.136118 | 780/1512 | 51.59% | 1.091264 |
| Slope 0.14; half 30; weighted share 0.7; global share 0.65 | 603/1116 | 54.03% | 1.136090 | 784/1512 | 51.85% | 1.091461 |
| Slope 0.14; half 30; weighted share 0.75; global share 0.35 | 600/1116 | 53.76% | 1.137043 | 806/1512 | 53.31% | 1.091221 |
| Slope 0.14; half 30; weighted share 0.75; global share 0.425 | 600/1116 | 53.76% | 1.136628 | 806/1512 | 53.31% | 1.091116 |
| Slope 0.14; half 30; weighted share 0.75; global share 0.5 | 600/1116 | 53.76% | 1.136352 | 804/1512 | 53.17% | 1.091079 |
| Slope 0.14; half 30; weighted share 0.75; global share 0.575 | 598/1116 | 53.58% | 1.136153 | 787/1512 | 52.05% | 1.091198 |
| Slope 0.14; half 30; weighted share 0.75; global share 0.65 | 602/1116 | 53.94% | 1.136116 | 785/1512 | 51.92% | 1.091411 |
| Slope 0.14; half 30; weighted share 0.8; global share 0.35 | 600/1116 | 53.76% | 1.137111 | 806/1512 | 53.31% | 1.091141 |
| Slope 0.14; half 30; weighted share 0.8; global share 0.425 | 602/1116 | 53.94% | 1.136688 | 805/1512 | 53.24% | 1.091028 |
| Slope 0.14; half 30; weighted share 0.8; global share 0.5 | 599/1116 | 53.67% | 1.136407 | 806/1512 | 53.31% | 1.091009 |
| Slope 0.14; half 30; weighted share 0.8; global share 0.575 | 595/1116 | 53.32% | 1.136196 | 792/1512 | 52.38% | 1.091132 |
| Slope 0.14; half 30; weighted share 0.8; global share 0.65 | 603/1116 | 54.03% | 1.136141 | 783/1512 | 51.79% | 1.091362 |
| Slope 0.14; half 30; weighted share 0.85; global share 0.35 | 600/1116 | 53.76% | 1.137190 | 807/1512 | 53.37% | 1.091062 |
| Slope 0.14; half 30; weighted share 0.85; global share 0.425 | 602/1116 | 53.94% | 1.136748 | 806/1512 | 53.31% | 1.090952 |
| Slope 0.14; half 30; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136464 | 805/1512 | 53.24% | 1.090943 |
| Slope 0.14; half 30; weighted share 0.85; global share 0.575 | 594/1116 | 53.23% | 1.136243 | 788/1512 | 52.12% | 1.091066 |
| Slope 0.14; half 30; weighted share 0.85; global share 0.65 | 600/1116 | 53.76% | 1.136167 | 784/1512 | 51.85% | 1.091314 |
| Slope 0.14; half 30; weighted share 0.9; global share 0.35 | 598/1116 | 53.58% | 1.137277 | 807/1512 | 53.37% | 1.090982 |
| Slope 0.14; half 30; weighted share 0.9; global share 0.425 | 601/1116 | 53.85% | 1.136809 | 807/1512 | 53.37% | 1.090887 |
| Slope 0.14; half 30; weighted share 0.9; global share 0.5 | 598/1116 | 53.58% | 1.136522 | 805/1512 | 53.24% | 1.090879 |
| Slope 0.14; half 30; weighted share 0.9; global share 0.575 | 596/1116 | 53.41% | 1.136297 | 789/1512 | 52.18% | 1.091001 |
| Slope 0.14; half 30; weighted share 0.9; global share 0.65 | 600/1116 | 53.76% | 1.136193 | 780/1512 | 51.59% | 1.091268 |
| Slope 0.14; half 30; weighted share 1; global share 0.35 | 599/1116 | 53.67% | 1.137452 | 806/1512 | 53.31% | 1.090830 |
| Slope 0.14; half 30; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136942 | 808/1512 | 53.44% | 1.090767 |
| Slope 0.14; half 30; weighted share 1; global share 0.5 | 597/1116 | 53.49% | 1.136640 | 804/1512 | 53.17% | 1.090754 |
| Slope 0.14; half 30; weighted share 1; global share 0.575 | 595/1116 | 53.32% | 1.136417 | 792/1512 | 52.38% | 1.090895 |
| Slope 0.14; half 30; weighted share 1; global share 0.65 | 600/1116 | 53.76% | 1.136274 | 785/1512 | 51.92% | 1.091178 |
| Slope 0.14; half 35; weighted share 0.5; global share 0.35 | 612/1116 | 54.84% | 1.136726 | 803/1512 | 53.11% | 1.091855 |
| Slope 0.14; half 35; weighted share 0.5; global share 0.425 | 612/1116 | 54.84% | 1.136356 | 802/1512 | 53.04% | 1.091726 |
| Slope 0.14; half 35; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136143 | 797/1512 | 52.71% | 1.091617 |
| Slope 0.14; half 35; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136043 | 778/1512 | 51.46% | 1.091613 |
| Slope 0.14; half 35; weighted share 0.5; global share 0.65 | 612/1116 | 54.84% | 1.136005 | 775/1512 | 51.26% | 1.091722 |
| Slope 0.14; half 35; weighted share 0.6; global share 0.35 | 608/1116 | 54.48% | 1.136790 | 806/1512 | 53.31% | 1.091661 |
| Slope 0.14; half 35; weighted share 0.6; global share 0.425 | 609/1116 | 54.57% | 1.136423 | 803/1512 | 53.11% | 1.091532 |
| Slope 0.14; half 35; weighted share 0.6; global share 0.5 | 610/1116 | 54.66% | 1.136195 | 796/1512 | 52.65% | 1.091451 |
| Slope 0.14; half 35; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136051 | 786/1512 | 51.98% | 1.091483 |
| Slope 0.14; half 35; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.135996 | 779/1512 | 51.52% | 1.091624 |
| Slope 0.14; half 35; weighted share 0.65; global share 0.35 | 604/1116 | 54.12% | 1.136834 | 805/1512 | 53.24% | 1.091571 |
| Slope 0.14; half 35; weighted share 0.65; global share 0.425 | 604/1116 | 54.12% | 1.136462 | 804/1512 | 53.17% | 1.091437 |
| Slope 0.14; half 35; weighted share 0.65; global share 0.5 | 605/1116 | 54.21% | 1.136230 | 800/1512 | 52.91% | 1.091370 |
| Slope 0.14; half 35; weighted share 0.65; global share 0.575 | 608/1116 | 54.48% | 1.136055 | 784/1512 | 51.85% | 1.091422 |
| Slope 0.14; half 35; weighted share 0.65; global share 0.65 | 606/1116 | 54.30% | 1.135996 | 776/1512 | 51.32% | 1.091575 |
| Slope 0.14; half 35; weighted share 0.7; global share 0.35 | 603/1116 | 54.03% | 1.136878 | 804/1512 | 53.17% | 1.091482 |
| Slope 0.14; half 35; weighted share 0.7; global share 0.425 | 603/1116 | 54.03% | 1.136502 | 807/1512 | 53.37% | 1.091359 |
| Slope 0.14; half 35; weighted share 0.7; global share 0.5 | 603/1116 | 54.03% | 1.136264 | 804/1512 | 53.17% | 1.091292 |
| Slope 0.14; half 35; weighted share 0.7; global share 0.575 | 603/1116 | 54.03% | 1.136067 | 785/1512 | 51.92% | 1.091361 |
| Slope 0.14; half 35; weighted share 0.7; global share 0.65 | 607/1116 | 54.39% | 1.136002 | 780/1512 | 51.59% | 1.091528 |
| Slope 0.14; half 35; weighted share 0.75; global share 0.35 | 601/1116 | 53.85% | 1.136924 | 804/1512 | 53.17% | 1.091398 |
| Slope 0.14; half 35; weighted share 0.75; global share 0.425 | 601/1116 | 53.85% | 1.136542 | 806/1512 | 53.31% | 1.091280 |
| Slope 0.14; half 35; weighted share 0.75; global share 0.5 | 599/1116 | 53.67% | 1.136299 | 803/1512 | 53.11% | 1.091214 |
| Slope 0.14; half 35; weighted share 0.75; global share 0.575 | 600/1116 | 53.76% | 1.136090 | 781/1512 | 51.65% | 1.091299 |
| Slope 0.14; half 35; weighted share 0.75; global share 0.65 | 604/1116 | 54.12% | 1.136008 | 785/1512 | 51.92% | 1.091481 |
| Slope 0.14; half 35; weighted share 0.8; global share 0.35 | 601/1116 | 53.85% | 1.136974 | 806/1512 | 53.31% | 1.091327 |
| Slope 0.14; half 35; weighted share 0.8; global share 0.425 | 603/1116 | 54.03% | 1.136586 | 806/1512 | 53.31% | 1.091201 |
| Slope 0.14; half 35; weighted share 0.8; global share 0.5 | 598/1116 | 53.58% | 1.136335 | 803/1512 | 53.11% | 1.091140 |
| Slope 0.14; half 35; weighted share 0.8; global share 0.575 | 597/1116 | 53.49% | 1.136120 | 785/1512 | 51.92% | 1.091238 |
| Slope 0.14; half 35; weighted share 0.8; global share 0.65 | 605/1116 | 54.21% | 1.136016 | 782/1512 | 51.72% | 1.091435 |
| Slope 0.14; half 35; weighted share 0.85; global share 0.35 | 601/1116 | 53.85% | 1.137034 | 806/1512 | 53.31% | 1.091258 |
| Slope 0.14; half 35; weighted share 0.85; global share 0.425 | 603/1116 | 54.03% | 1.136630 | 805/1512 | 53.24% | 1.091127 |
| Slope 0.14; half 35; weighted share 0.85; global share 0.5 | 600/1116 | 53.76% | 1.136374 | 806/1512 | 53.31% | 1.091083 |
| Slope 0.14; half 35; weighted share 0.85; global share 0.575 | 596/1116 | 53.41% | 1.136151 | 791/1512 | 52.31% | 1.091177 |
| Slope 0.14; half 35; weighted share 0.85; global share 0.65 | 602/1116 | 53.94% | 1.136023 | 783/1512 | 51.79% | 1.091391 |
| Slope 0.14; half 35; weighted share 0.9; global share 0.35 | 599/1116 | 53.67% | 1.137103 | 807/1512 | 53.37% | 1.091190 |
| Slope 0.14; half 35; weighted share 0.9; global share 0.425 | 601/1116 | 53.85% | 1.136674 | 806/1512 | 53.31% | 1.091063 |
| Slope 0.14; half 35; weighted share 0.9; global share 0.5 | 599/1116 | 53.67% | 1.136413 | 805/1512 | 53.24% | 1.091026 |
| Slope 0.14; half 35; weighted share 0.9; global share 0.575 | 598/1116 | 53.58% | 1.136186 | 788/1512 | 52.12% | 1.091116 |
| Slope 0.14; half 35; weighted share 0.9; global share 0.65 | 602/1116 | 53.94% | 1.136031 | 784/1512 | 51.85% | 1.091347 |
| Slope 0.14; half 35; weighted share 1; global share 0.35 | 600/1116 | 53.76% | 1.137247 | 806/1512 | 53.31% | 1.091059 |
| Slope 0.14; half 35; weighted share 1; global share 0.425 | 600/1116 | 53.76% | 1.136770 | 807/1512 | 53.37% | 1.090957 |
| Slope 0.14; half 35; weighted share 1; global share 0.5 | 599/1116 | 53.67% | 1.136491 | 804/1512 | 53.17% | 1.090913 |
| Slope 0.14; half 35; weighted share 1; global share 0.575 | 598/1116 | 53.58% | 1.136256 | 790/1512 | 52.25% | 1.091005 |
| Slope 0.14; half 35; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136076 | 782/1512 | 51.72% | 1.091263 |
| Slope 0.14; half 40; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136785 | 803/1512 | 53.11% | 1.091855 |
| Slope 0.14; half 40; weighted share 0.5; global share 0.425 | 610/1116 | 54.66% | 1.136390 | 802/1512 | 53.04% | 1.091726 |
| Slope 0.14; half 40; weighted share 0.5; global share 0.5 | 612/1116 | 54.84% | 1.136197 | 797/1512 | 52.71% | 1.091617 |
| Slope 0.14; half 40; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136078 | 778/1512 | 51.46% | 1.091613 |
| Slope 0.14; half 40; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136030 | 775/1512 | 51.26% | 1.091722 |
| Slope 0.14; half 40; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136803 | 806/1512 | 53.31% | 1.091661 |
| Slope 0.14; half 40; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136426 | 803/1512 | 53.11% | 1.091532 |
| Slope 0.14; half 40; weighted share 0.6; global share 0.5 | 614/1116 | 55.02% | 1.136190 | 796/1512 | 52.65% | 1.091451 |
| Slope 0.14; half 40; weighted share 0.6; global share 0.575 | 613/1116 | 54.93% | 1.136063 | 786/1512 | 51.98% | 1.091483 |
| Slope 0.14; half 40; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.136004 | 779/1512 | 51.52% | 1.091624 |
| Slope 0.14; half 40; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136826 | 805/1512 | 53.24% | 1.091571 |
| Slope 0.14; half 40; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136446 | 804/1512 | 53.17% | 1.091437 |
| Slope 0.14; half 40; weighted share 0.65; global share 0.5 | 615/1116 | 55.11% | 1.136205 | 800/1512 | 52.91% | 1.091370 |
| Slope 0.14; half 40; weighted share 0.65; global share 0.575 | 615/1116 | 55.11% | 1.136055 | 784/1512 | 51.85% | 1.091422 |
| Slope 0.14; half 40; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.135993 | 776/1512 | 51.32% | 1.091575 |
| Slope 0.14; half 40; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.136848 | 804/1512 | 53.17% | 1.091482 |
| Slope 0.14; half 40; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136467 | 807/1512 | 53.37% | 1.091359 |
| Slope 0.14; half 40; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136224 | 804/1512 | 53.17% | 1.091292 |
| Slope 0.14; half 40; weighted share 0.7; global share 0.575 | 612/1116 | 54.84% | 1.136048 | 785/1512 | 51.92% | 1.091361 |
| Slope 0.14; half 40; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.135989 | 780/1512 | 51.59% | 1.091528 |
| Slope 0.14; half 40; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136873 | 804/1512 | 53.17% | 1.091398 |
| Slope 0.14; half 40; weighted share 0.75; global share 0.425 | 612/1116 | 54.84% | 1.136487 | 806/1512 | 53.31% | 1.091280 |
| Slope 0.14; half 40; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136242 | 803/1512 | 53.11% | 1.091214 |
| Slope 0.14; half 40; weighted share 0.75; global share 0.575 | 610/1116 | 54.66% | 1.136049 | 781/1512 | 51.65% | 1.091299 |
| Slope 0.14; half 40; weighted share 0.75; global share 0.65 | 612/1116 | 54.84% | 1.135995 | 785/1512 | 51.92% | 1.091481 |
| Slope 0.14; half 40; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136901 | 806/1512 | 53.31% | 1.091327 |
| Slope 0.14; half 40; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136512 | 806/1512 | 53.31% | 1.091201 |
| Slope 0.14; half 40; weighted share 0.8; global share 0.5 | 606/1116 | 54.30% | 1.136268 | 803/1512 | 53.11% | 1.091140 |
| Slope 0.14; half 40; weighted share 0.8; global share 0.575 | 609/1116 | 54.57% | 1.136064 | 785/1512 | 51.92% | 1.091238 |
| Slope 0.14; half 40; weighted share 0.8; global share 0.65 | 615/1116 | 55.11% | 1.136001 | 782/1512 | 51.72% | 1.091435 |
| Slope 0.14; half 40; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136931 | 806/1512 | 53.31% | 1.091258 |
| Slope 0.14; half 40; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136548 | 805/1512 | 53.24% | 1.091127 |
| Slope 0.14; half 40; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136303 | 806/1512 | 53.31% | 1.091083 |
| Slope 0.14; half 40; weighted share 0.85; global share 0.575 | 605/1116 | 54.21% | 1.136090 | 791/1512 | 52.31% | 1.091177 |
| Slope 0.14; half 40; weighted share 0.85; global share 0.65 | 611/1116 | 54.75% | 1.136008 | 783/1512 | 51.79% | 1.091391 |
| Slope 0.14; half 40; weighted share 0.9; global share 0.35 | 602/1116 | 53.94% | 1.136975 | 807/1512 | 53.37% | 1.091190 |
| Slope 0.14; half 40; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136588 | 806/1512 | 53.31% | 1.091063 |
| Slope 0.14; half 40; weighted share 0.9; global share 0.5 | 601/1116 | 53.85% | 1.136338 | 805/1512 | 53.24% | 1.091026 |
| Slope 0.14; half 40; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136122 | 788/1512 | 52.12% | 1.091116 |
| Slope 0.14; half 40; weighted share 0.9; global share 0.65 | 608/1116 | 54.48% | 1.136015 | 784/1512 | 51.85% | 1.091347 |
| Slope 0.14; half 40; weighted share 1; global share 0.35 | 602/1116 | 53.94% | 1.137100 | 806/1512 | 53.31% | 1.091059 |
| Slope 0.14; half 40; weighted share 1; global share 0.425 | 602/1116 | 53.94% | 1.136670 | 807/1512 | 53.37% | 1.090957 |
| Slope 0.14; half 40; weighted share 1; global share 0.5 | 603/1116 | 54.03% | 1.136407 | 804/1512 | 53.17% | 1.090913 |
| Slope 0.14; half 40; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.136185 | 790/1512 | 52.25% | 1.091005 |
| Slope 0.14; half 40; weighted share 1; global share 0.65 | 604/1116 | 54.12% | 1.136034 | 782/1512 | 51.72% | 1.091263 |
| Slope 0.14; half 45; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136588 | 791/1512 | 52.31% | 1.092878 |
| Slope 0.14; half 45; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136298 | 791/1512 | 52.31% | 1.092617 |
| Slope 0.14; half 45; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136175 | 790/1512 | 52.25% | 1.092393 |
| Slope 0.14; half 45; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136093 | 774/1512 | 51.19% | 1.092268 |
| Slope 0.14; half 45; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136046 | 772/1512 | 51.06% | 1.092262 |
| Slope 0.14; half 45; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136517 | 791/1512 | 52.31% | 1.092847 |
| Slope 0.14; half 45; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136245 | 791/1512 | 52.31% | 1.092601 |
| Slope 0.14; half 45; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136134 | 790/1512 | 52.25% | 1.092381 |
| Slope 0.14; half 45; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136059 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 45; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136023 | 772/1512 | 51.06% | 1.092267 |
| Slope 0.14; half 45; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136495 | 792/1512 | 52.38% | 1.092835 |
| Slope 0.14; half 45; weighted share 0.65; global share 0.425 | 616/1116 | 55.20% | 1.136221 | 791/1512 | 52.31% | 1.092593 |
| Slope 0.14; half 45; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.136114 | 790/1512 | 52.25% | 1.092374 |
| Slope 0.14; half 45; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136041 | 774/1512 | 51.19% | 1.092264 |
| Slope 0.14; half 45; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136014 | 772/1512 | 51.06% | 1.092270 |
| Slope 0.14; half 45; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.136473 | 792/1512 | 52.38% | 1.092824 |
| Slope 0.14; half 45; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136197 | 791/1512 | 52.31% | 1.092586 |
| Slope 0.14; half 45; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136094 | 790/1512 | 52.25% | 1.092368 |
| Slope 0.14; half 45; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136024 | 774/1512 | 51.19% | 1.092262 |
| Slope 0.14; half 45; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136011 | 772/1512 | 51.06% | 1.092272 |
| Slope 0.14; half 45; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136453 | 792/1512 | 52.38% | 1.092815 |
| Slope 0.14; half 45; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136174 | 791/1512 | 52.31% | 1.092578 |
| Slope 0.14; half 45; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136073 | 790/1512 | 52.25% | 1.092363 |
| Slope 0.14; half 45; weighted share 0.75; global share 0.575 | 609/1116 | 54.57% | 1.136014 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 45; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136009 | 772/1512 | 51.06% | 1.092275 |
| Slope 0.14; half 45; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136436 | 792/1512 | 52.38% | 1.092806 |
| Slope 0.14; half 45; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136159 | 791/1512 | 52.31% | 1.092570 |
| Slope 0.14; half 45; weighted share 0.8; global share 0.5 | 606/1116 | 54.30% | 1.136061 | 790/1512 | 52.25% | 1.092357 |
| Slope 0.14; half 45; weighted share 0.8; global share 0.575 | 608/1116 | 54.48% | 1.136007 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 45; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.136007 | 772/1512 | 51.06% | 1.092278 |
| Slope 0.14; half 45; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136422 | 792/1512 | 52.38% | 1.092797 |
| Slope 0.14; half 45; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136156 | 791/1512 | 52.31% | 1.092563 |
| Slope 0.14; half 45; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136057 | 790/1512 | 52.25% | 1.092351 |
| Slope 0.14; half 45; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136002 | 774/1512 | 51.19% | 1.092263 |
| Slope 0.14; half 45; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136006 | 772/1512 | 51.06% | 1.092281 |
| Slope 0.14; half 45; weighted share 0.9; global share 0.35 | 602/1116 | 53.94% | 1.136422 | 792/1512 | 52.38% | 1.092788 |
| Slope 0.14; half 45; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136156 | 791/1512 | 52.31% | 1.092555 |
| Slope 0.14; half 45; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136054 | 790/1512 | 52.25% | 1.092349 |
| Slope 0.14; half 45; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136001 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 45; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136005 | 772/1512 | 51.06% | 1.092285 |
| Slope 0.14; half 45; weighted share 1; global share 0.35 | 602/1116 | 53.94% | 1.136427 | 791/1512 | 52.31% | 1.092771 |
| Slope 0.14; half 45; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136159 | 791/1512 | 52.31% | 1.092539 |
| Slope 0.14; half 45; weighted share 1; global share 0.5 | 604/1116 | 54.12% | 1.136046 | 790/1512 | 52.25% | 1.092346 |
| Slope 0.14; half 45; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.135998 | 774/1512 | 51.19% | 1.092269 |
| Slope 0.14; half 45; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136008 | 772/1512 | 51.06% | 1.092293 |
| Slope 0.14; half 50; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136588 | 791/1512 | 52.31% | 1.092878 |
| Slope 0.14; half 50; weighted share 0.5; global share 0.425 | 609/1116 | 54.57% | 1.136298 | 791/1512 | 52.31% | 1.092617 |
| Slope 0.14; half 50; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136175 | 790/1512 | 52.25% | 1.092393 |
| Slope 0.14; half 50; weighted share 0.5; global share 0.575 | 614/1116 | 55.02% | 1.136093 | 774/1512 | 51.19% | 1.092268 |
| Slope 0.14; half 50; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.136046 | 772/1512 | 51.06% | 1.092262 |
| Slope 0.14; half 50; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136517 | 791/1512 | 52.31% | 1.092847 |
| Slope 0.14; half 50; weighted share 0.6; global share 0.425 | 613/1116 | 54.93% | 1.136245 | 791/1512 | 52.31% | 1.092601 |
| Slope 0.14; half 50; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136134 | 790/1512 | 52.25% | 1.092381 |
| Slope 0.14; half 50; weighted share 0.6; global share 0.575 | 612/1116 | 54.84% | 1.136059 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 50; weighted share 0.6; global share 0.65 | 609/1116 | 54.57% | 1.136023 | 772/1512 | 51.06% | 1.092267 |
| Slope 0.14; half 50; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136495 | 792/1512 | 52.38% | 1.092835 |
| Slope 0.14; half 50; weighted share 0.65; global share 0.425 | 616/1116 | 55.20% | 1.136221 | 791/1512 | 52.31% | 1.092593 |
| Slope 0.14; half 50; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.136114 | 790/1512 | 52.25% | 1.092374 |
| Slope 0.14; half 50; weighted share 0.65; global share 0.575 | 614/1116 | 55.02% | 1.136041 | 774/1512 | 51.19% | 1.092264 |
| Slope 0.14; half 50; weighted share 0.65; global share 0.65 | 610/1116 | 54.66% | 1.136014 | 772/1512 | 51.06% | 1.092270 |
| Slope 0.14; half 50; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.136473 | 792/1512 | 52.38% | 1.092824 |
| Slope 0.14; half 50; weighted share 0.7; global share 0.425 | 614/1116 | 55.02% | 1.136197 | 791/1512 | 52.31% | 1.092586 |
| Slope 0.14; half 50; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136094 | 790/1512 | 52.25% | 1.092368 |
| Slope 0.14; half 50; weighted share 0.7; global share 0.575 | 611/1116 | 54.75% | 1.136024 | 774/1512 | 51.19% | 1.092262 |
| Slope 0.14; half 50; weighted share 0.7; global share 0.65 | 610/1116 | 54.66% | 1.136011 | 772/1512 | 51.06% | 1.092272 |
| Slope 0.14; half 50; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136453 | 792/1512 | 52.38% | 1.092815 |
| Slope 0.14; half 50; weighted share 0.75; global share 0.425 | 613/1116 | 54.93% | 1.136174 | 791/1512 | 52.31% | 1.092578 |
| Slope 0.14; half 50; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.136073 | 790/1512 | 52.25% | 1.092363 |
| Slope 0.14; half 50; weighted share 0.75; global share 0.575 | 609/1116 | 54.57% | 1.136014 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 50; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.136009 | 772/1512 | 51.06% | 1.092275 |
| Slope 0.14; half 50; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136436 | 792/1512 | 52.38% | 1.092806 |
| Slope 0.14; half 50; weighted share 0.8; global share 0.425 | 609/1116 | 54.57% | 1.136159 | 791/1512 | 52.31% | 1.092570 |
| Slope 0.14; half 50; weighted share 0.8; global share 0.5 | 606/1116 | 54.30% | 1.136061 | 790/1512 | 52.25% | 1.092357 |
| Slope 0.14; half 50; weighted share 0.8; global share 0.575 | 608/1116 | 54.48% | 1.136007 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 50; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.136007 | 772/1512 | 51.06% | 1.092278 |
| Slope 0.14; half 50; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136422 | 792/1512 | 52.38% | 1.092797 |
| Slope 0.14; half 50; weighted share 0.85; global share 0.425 | 606/1116 | 54.30% | 1.136156 | 791/1512 | 52.31% | 1.092563 |
| Slope 0.14; half 50; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.136057 | 790/1512 | 52.25% | 1.092351 |
| Slope 0.14; half 50; weighted share 0.85; global share 0.575 | 604/1116 | 54.12% | 1.136002 | 774/1512 | 51.19% | 1.092263 |
| Slope 0.14; half 50; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.136006 | 772/1512 | 51.06% | 1.092281 |
| Slope 0.14; half 50; weighted share 0.9; global share 0.35 | 602/1116 | 53.94% | 1.136422 | 792/1512 | 52.38% | 1.092788 |
| Slope 0.14; half 50; weighted share 0.9; global share 0.425 | 604/1116 | 54.12% | 1.136156 | 791/1512 | 52.31% | 1.092555 |
| Slope 0.14; half 50; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.136054 | 790/1512 | 52.25% | 1.092349 |
| Slope 0.14; half 50; weighted share 0.9; global share 0.575 | 602/1116 | 53.94% | 1.136001 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 50; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.136005 | 772/1512 | 51.06% | 1.092285 |
| Slope 0.14; half 50; weighted share 1; global share 0.35 | 602/1116 | 53.94% | 1.136427 | 791/1512 | 52.31% | 1.092771 |
| Slope 0.14; half 50; weighted share 1; global share 0.425 | 603/1116 | 54.03% | 1.136159 | 791/1512 | 52.31% | 1.092539 |
| Slope 0.14; half 50; weighted share 1; global share 0.5 | 604/1116 | 54.12% | 1.136046 | 790/1512 | 52.25% | 1.092346 |
| Slope 0.14; half 50; weighted share 1; global share 0.575 | 599/1116 | 53.67% | 1.135998 | 774/1512 | 51.19% | 1.092269 |
| Slope 0.14; half 50; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.136008 | 772/1512 | 51.06% | 1.092293 |
| Slope 0.14; half 60; weighted share 0.5; global share 0.35 | 608/1116 | 54.48% | 1.136521 | 791/1512 | 52.31% | 1.092878 |
| Slope 0.14; half 60; weighted share 0.5; global share 0.425 | 608/1116 | 54.48% | 1.136226 | 791/1512 | 52.31% | 1.092617 |
| Slope 0.14; half 60; weighted share 0.5; global share 0.5 | 611/1116 | 54.75% | 1.136109 | 790/1512 | 52.25% | 1.092393 |
| Slope 0.14; half 60; weighted share 0.5; global share 0.575 | 615/1116 | 55.11% | 1.136037 | 774/1512 | 51.19% | 1.092268 |
| Slope 0.14; half 60; weighted share 0.5; global share 0.65 | 611/1116 | 54.75% | 1.135997 | 772/1512 | 51.06% | 1.092262 |
| Slope 0.14; half 60; weighted share 0.6; global share 0.35 | 609/1116 | 54.57% | 1.136436 | 791/1512 | 52.31% | 1.092847 |
| Slope 0.14; half 60; weighted share 0.6; global share 0.425 | 612/1116 | 54.84% | 1.136159 | 791/1512 | 52.31% | 1.092601 |
| Slope 0.14; half 60; weighted share 0.6; global share 0.5 | 613/1116 | 54.93% | 1.136055 | 790/1512 | 52.25% | 1.092381 |
| Slope 0.14; half 60; weighted share 0.6; global share 0.575 | 614/1116 | 55.02% | 1.135991 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 60; weighted share 0.6; global share 0.65 | 610/1116 | 54.66% | 1.135961 | 772/1512 | 51.06% | 1.092267 |
| Slope 0.14; half 60; weighted share 0.65; global share 0.35 | 613/1116 | 54.93% | 1.136407 | 792/1512 | 52.38% | 1.092835 |
| Slope 0.14; half 60; weighted share 0.65; global share 0.425 | 615/1116 | 55.11% | 1.136128 | 791/1512 | 52.31% | 1.092593 |
| Slope 0.14; half 60; weighted share 0.65; global share 0.5 | 614/1116 | 55.02% | 1.136028 | 790/1512 | 52.25% | 1.092374 |
| Slope 0.14; half 60; weighted share 0.65; global share 0.575 | 616/1116 | 55.20% | 1.135968 | 774/1512 | 51.19% | 1.092264 |
| Slope 0.14; half 60; weighted share 0.65; global share 0.65 | 611/1116 | 54.75% | 1.135945 | 772/1512 | 51.06% | 1.092270 |
| Slope 0.14; half 60; weighted share 0.7; global share 0.35 | 612/1116 | 54.84% | 1.136379 | 792/1512 | 52.38% | 1.092824 |
| Slope 0.14; half 60; weighted share 0.7; global share 0.425 | 613/1116 | 54.93% | 1.136097 | 791/1512 | 52.31% | 1.092586 |
| Slope 0.14; half 60; weighted share 0.7; global share 0.5 | 612/1116 | 54.84% | 1.136001 | 790/1512 | 52.25% | 1.092368 |
| Slope 0.14; half 60; weighted share 0.7; global share 0.575 | 613/1116 | 54.93% | 1.135945 | 774/1512 | 51.19% | 1.092262 |
| Slope 0.14; half 60; weighted share 0.7; global share 0.65 | 611/1116 | 54.75% | 1.135937 | 772/1512 | 51.06% | 1.092272 |
| Slope 0.14; half 60; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.136352 | 792/1512 | 52.38% | 1.092815 |
| Slope 0.14; half 60; weighted share 0.75; global share 0.425 | 612/1116 | 54.84% | 1.136065 | 791/1512 | 52.31% | 1.092578 |
| Slope 0.14; half 60; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.135974 | 790/1512 | 52.25% | 1.092363 |
| Slope 0.14; half 60; weighted share 0.75; global share 0.575 | 611/1116 | 54.75% | 1.135929 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 60; weighted share 0.75; global share 0.65 | 611/1116 | 54.75% | 1.135928 | 772/1512 | 51.06% | 1.092275 |
| Slope 0.14; half 60; weighted share 0.8; global share 0.35 | 607/1116 | 54.39% | 1.136329 | 792/1512 | 52.38% | 1.092806 |
| Slope 0.14; half 60; weighted share 0.8; global share 0.425 | 608/1116 | 54.48% | 1.136043 | 791/1512 | 52.31% | 1.092570 |
| Slope 0.14; half 60; weighted share 0.8; global share 0.5 | 606/1116 | 54.30% | 1.135955 | 790/1512 | 52.25% | 1.092357 |
| Slope 0.14; half 60; weighted share 0.8; global share 0.575 | 610/1116 | 54.66% | 1.135917 | 774/1512 | 51.19% | 1.092261 |
| Slope 0.14; half 60; weighted share 0.8; global share 0.65 | 614/1116 | 55.02% | 1.135920 | 772/1512 | 51.06% | 1.092278 |
| Slope 0.14; half 60; weighted share 0.85; global share 0.35 | 604/1116 | 54.12% | 1.136308 | 792/1512 | 52.38% | 1.092797 |
| Slope 0.14; half 60; weighted share 0.85; global share 0.425 | 605/1116 | 54.21% | 1.136033 | 791/1512 | 52.31% | 1.092563 |
| Slope 0.14; half 60; weighted share 0.85; global share 0.5 | 605/1116 | 54.21% | 1.135945 | 790/1512 | 52.25% | 1.092351 |
| Slope 0.14; half 60; weighted share 0.85; global share 0.575 | 606/1116 | 54.30% | 1.135906 | 774/1512 | 51.19% | 1.092263 |
| Slope 0.14; half 60; weighted share 0.85; global share 0.65 | 610/1116 | 54.66% | 1.135912 | 772/1512 | 51.06% | 1.092281 |
| Slope 0.14; half 60; weighted share 0.9; global share 0.35 | 602/1116 | 53.94% | 1.136301 | 792/1512 | 52.38% | 1.092788 |
| Slope 0.14; half 60; weighted share 0.9; global share 0.425 | 603/1116 | 54.03% | 1.136026 | 791/1512 | 52.31% | 1.092555 |
| Slope 0.14; half 60; weighted share 0.9; global share 0.5 | 602/1116 | 53.94% | 1.135934 | 790/1512 | 52.25% | 1.092349 |
| Slope 0.14; half 60; weighted share 0.9; global share 0.575 | 604/1116 | 54.12% | 1.135897 | 774/1512 | 51.19% | 1.092265 |
| Slope 0.14; half 60; weighted share 0.9; global share 0.65 | 607/1116 | 54.39% | 1.135904 | 772/1512 | 51.06% | 1.092285 |
| Slope 0.14; half 60; weighted share 1; global share 0.35 | 602/1116 | 53.94% | 1.136289 | 791/1512 | 52.31% | 1.092771 |
| Slope 0.14; half 60; weighted share 1; global share 0.425 | 602/1116 | 53.94% | 1.136014 | 791/1512 | 52.31% | 1.092539 |
| Slope 0.14; half 60; weighted share 1; global share 0.5 | 604/1116 | 54.12% | 1.135914 | 790/1512 | 52.25% | 1.092346 |
| Slope 0.14; half 60; weighted share 1; global share 0.575 | 601/1116 | 53.85% | 1.135879 | 774/1512 | 51.19% | 1.092269 |
| Slope 0.14; half 60; weighted share 1; global share 0.65 | 603/1116 | 54.03% | 1.135895 | 772/1512 | 51.06% | 1.092293 |
| Slope 0.14; half 80; weighted share 0.5; global share 0.35 | 606/1116 | 54.30% | 1.136241 | 791/1512 | 52.31% | 1.092947 |
| Slope 0.14; half 80; weighted share 0.5; global share 0.425 | 607/1116 | 54.39% | 1.135977 | 791/1512 | 52.31% | 1.092673 |
| Slope 0.14; half 80; weighted share 0.5; global share 0.5 | 610/1116 | 54.66% | 1.135890 | 790/1512 | 52.25% | 1.092437 |
| Slope 0.14; half 80; weighted share 0.5; global share 0.575 | 616/1116 | 55.20% | 1.135851 | 774/1512 | 51.19% | 1.092300 |
| Slope 0.14; half 80; weighted share 0.5; global share 0.65 | 609/1116 | 54.57% | 1.135846 | 772/1512 | 51.06% | 1.092276 |
| Slope 0.14; half 80; weighted share 0.6; global share 0.35 | 607/1116 | 54.39% | 1.136082 | 791/1512 | 52.31% | 1.092930 |
| Slope 0.14; half 80; weighted share 0.6; global share 0.425 | 611/1116 | 54.75% | 1.135857 | 791/1512 | 52.31% | 1.092669 |
| Slope 0.14; half 80; weighted share 0.6; global share 0.5 | 612/1116 | 54.84% | 1.135792 | 790/1512 | 52.25% | 1.092433 |
| Slope 0.14; half 80; weighted share 0.6; global share 0.575 | 616/1116 | 55.20% | 1.135768 | 774/1512 | 51.19% | 1.092303 |
| Slope 0.14; half 80; weighted share 0.6; global share 0.65 | 608/1116 | 54.48% | 1.135778 | 772/1512 | 51.06% | 1.092284 |
| Slope 0.14; half 80; weighted share 0.65; global share 0.35 | 610/1116 | 54.66% | 1.136017 | 792/1512 | 52.38% | 1.092925 |
| Slope 0.14; half 80; weighted share 0.65; global share 0.425 | 612/1116 | 54.84% | 1.135801 | 791/1512 | 52.31% | 1.092667 |
| Slope 0.14; half 80; weighted share 0.65; global share 0.5 | 611/1116 | 54.75% | 1.135744 | 790/1512 | 52.25% | 1.092431 |
| Slope 0.14; half 80; weighted share 0.65; global share 0.575 | 616/1116 | 55.20% | 1.135726 | 774/1512 | 51.19% | 1.092304 |
| Slope 0.14; half 80; weighted share 0.65; global share 0.65 | 607/1116 | 54.39% | 1.135746 | 772/1512 | 51.06% | 1.092288 |
| Slope 0.14; half 80; weighted share 0.7; global share 0.35 | 611/1116 | 54.75% | 1.135951 | 792/1512 | 52.38% | 1.092921 |
| Slope 0.14; half 80; weighted share 0.7; global share 0.425 | 612/1116 | 54.84% | 1.135744 | 791/1512 | 52.31% | 1.092665 |
| Slope 0.14; half 80; weighted share 0.7; global share 0.5 | 611/1116 | 54.75% | 1.135695 | 790/1512 | 52.25% | 1.092429 |
| Slope 0.14; half 80; weighted share 0.7; global share 0.575 | 615/1116 | 55.11% | 1.135685 | 774/1512 | 51.19% | 1.092306 |
| Slope 0.14; half 80; weighted share 0.7; global share 0.65 | 608/1116 | 54.48% | 1.135722 | 772/1512 | 51.06% | 1.092292 |
| Slope 0.14; half 80; weighted share 0.75; global share 0.35 | 610/1116 | 54.66% | 1.135888 | 792/1512 | 52.38% | 1.092918 |
| Slope 0.14; half 80; weighted share 0.75; global share 0.425 | 612/1116 | 54.84% | 1.135688 | 791/1512 | 52.31% | 1.092663 |
| Slope 0.14; half 80; weighted share 0.75; global share 0.5 | 611/1116 | 54.75% | 1.135646 | 790/1512 | 52.25% | 1.092428 |
| Slope 0.14; half 80; weighted share 0.75; global share 0.575 | 613/1116 | 54.93% | 1.135650 | 774/1512 | 51.19% | 1.092308 |
| Slope 0.14; half 80; weighted share 0.75; global share 0.65 | 607/1116 | 54.39% | 1.135698 | 772/1512 | 51.06% | 1.092296 |
| Slope 0.14; half 80; weighted share 0.8; global share 0.35 | 611/1116 | 54.75% | 1.135827 | 792/1512 | 52.38% | 1.092916 |
| Slope 0.14; half 80; weighted share 0.8; global share 0.425 | 612/1116 | 54.84% | 1.135636 | 791/1512 | 52.31% | 1.092661 |
| Slope 0.14; half 80; weighted share 0.8; global share 0.5 | 610/1116 | 54.66% | 1.135605 | 790/1512 | 52.25% | 1.092426 |
| Slope 0.14; half 80; weighted share 0.8; global share 0.575 | 613/1116 | 54.93% | 1.135619 | 774/1512 | 51.19% | 1.092311 |
| Slope 0.14; half 80; weighted share 0.8; global share 0.65 | 608/1116 | 54.48% | 1.135675 | 772/1512 | 51.06% | 1.092301 |
| Slope 0.14; half 80; weighted share 0.85; global share 0.35 | 612/1116 | 54.84% | 1.135771 | 792/1512 | 52.38% | 1.092914 |
| Slope 0.14; half 80; weighted share 0.85; global share 0.425 | 613/1116 | 54.93% | 1.135596 | 791/1512 | 52.31% | 1.092659 |
| Slope 0.14; half 80; weighted share 0.85; global share 0.5 | 610/1116 | 54.66% | 1.135573 | 790/1512 | 52.25% | 1.092425 |
| Slope 0.14; half 80; weighted share 0.85; global share 0.575 | 612/1116 | 54.84% | 1.135590 | 774/1512 | 51.19% | 1.092316 |
| Slope 0.14; half 80; weighted share 0.85; global share 0.65 | 608/1116 | 54.48% | 1.135652 | 772/1512 | 51.06% | 1.092305 |
| Slope 0.14; half 80; weighted share 0.9; global share 0.35 | 612/1116 | 54.84% | 1.135729 | 792/1512 | 52.38% | 1.092911 |
| Slope 0.14; half 80; weighted share 0.9; global share 0.425 | 612/1116 | 54.84% | 1.135559 | 791/1512 | 52.31% | 1.092657 |
| Slope 0.14; half 80; weighted share 0.9; global share 0.5 | 610/1116 | 54.66% | 1.135541 | 790/1512 | 52.25% | 1.092427 |
| Slope 0.14; half 80; weighted share 0.9; global share 0.575 | 613/1116 | 54.93% | 1.135562 | 774/1512 | 51.19% | 1.092321 |
| Slope 0.14; half 80; weighted share 0.9; global share 0.65 | 608/1116 | 54.48% | 1.135629 | 772/1512 | 51.06% | 1.092310 |
| Slope 0.14; half 80; weighted share 1; global share 0.35 | 612/1116 | 54.84% | 1.135648 | 791/1512 | 52.31% | 1.092907 |
| Slope 0.14; half 80; weighted share 1; global share 0.425 | 613/1116 | 54.93% | 1.135485 | 791/1512 | 52.31% | 1.092652 |
| Slope 0.14; half 80; weighted share 1; global share 0.5 | 611/1116 | 54.75% | 1.135476 | 790/1512 | 52.25% | 1.092431 |
| Slope 0.14; half 80; weighted share 1; global share 0.575 | 613/1116 | 54.93% | 1.135507 | 774/1512 | 51.19% | 1.092331 |
| Slope 0.14; half 80; weighted share 1; global share 0.65 | 608/1116 | 54.48% | 1.135589 | 772/1512 | 51.06% | 1.092322 |
| Halves 15/60; fast share 0.25; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136247 | 785/1512 | 51.92% | 1.091851 |
| Halves 15/60; fast share 0.25; weighted share 0.75; slope 0.075 | 601/1116 | 53.85% | 1.136189 | 788/1512 | 52.12% | 1.091706 |
| Halves 15/60; fast share 0.25; weighted share 1; slope 0.075 | 595/1116 | 53.32% | 1.136217 | 787/1512 | 52.05% | 1.091577 |
| Halves 15/60; fast share 0.5; weighted share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136243 | 787/1512 | 52.05% | 1.091600 |
| Halves 15/60; fast share 0.5; weighted share 0.75; slope 0.075 | 597/1116 | 53.49% | 1.136333 | 799/1512 | 52.84% | 1.091344 |
| Halves 15/60; fast share 0.5; weighted share 1; slope 0.075 | 596/1116 | 53.41% | 1.136518 | 800/1512 | 52.91% | 1.091118 |
| Halves 15/60; fast share 0.75; weighted share 0.5; slope 0.075 | 607/1116 | 54.39% | 1.136319 | 797/1512 | 52.71% | 1.091353 |
| Halves 15/60; fast share 0.75; weighted share 0.75; slope 0.075 | 596/1116 | 53.41% | 1.136587 | 804/1512 | 53.17% | 1.090990 |
| Halves 15/60; fast share 0.75; weighted share 1; slope 0.075 | 593/1116 | 53.14% | 1.136985 | 805/1512 | 53.24% | 1.090744 |
| Halves 20/80; fast share 0.25; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.135974 | 785/1512 | 51.92% | 1.091883 |
| Halves 20/80; fast share 0.25; weighted share 0.75; slope 0.075 | 611/1116 | 54.75% | 1.135764 | 788/1512 | 52.12% | 1.091751 |
| Halves 20/80; fast share 0.25; weighted share 1; slope 0.075 | 609/1116 | 54.57% | 1.135609 | 789/1512 | 52.18% | 1.091632 |
| Halves 20/80; fast share 0.5; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.135981 | 789/1512 | 52.18% | 1.091618 |
| Halves 20/80; fast share 0.5; weighted share 0.75; slope 0.075 | 611/1116 | 54.75% | 1.135826 | 793/1512 | 52.45% | 1.091356 |
| Halves 20/80; fast share 0.5; weighted share 1; slope 0.075 | 609/1116 | 54.57% | 1.135773 | 798/1512 | 52.78% | 1.091114 |
| Halves 20/80; fast share 0.75; weighted share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136010 | 792/1512 | 52.38% | 1.091352 |
| Halves 20/80; fast share 0.75; weighted share 0.75; slope 0.075 | 610/1116 | 54.66% | 1.136011 | 802/1512 | 53.04% | 1.090971 |
| Halves 20/80; fast share 0.75; weighted share 1; slope 0.075 | 599/1116 | 53.67% | 1.136148 | 804/1512 | 53.17% | 1.090654 |
| Halves 20/40; fast share 0.25; weighted share 0.5; slope 0.075 | 612/1116 | 54.84% | 1.136312 | 797/1512 | 52.71% | 1.091277 |
| Halves 20/40; fast share 0.25; weighted share 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136400 | 802/1512 | 53.04% | 1.090871 |
| Halves 20/40; fast share 0.25; weighted share 1; slope 0.075 | 598/1116 | 53.58% | 1.136576 | 804/1512 | 53.17% | 1.090574 |
| Halves 20/40; fast share 0.5; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136224 | 793/1512 | 52.45% | 1.091214 |
| Halves 20/40; fast share 0.5; weighted share 0.75; slope 0.075 | 608/1116 | 54.48% | 1.136330 | 802/1512 | 53.04% | 1.090782 |
| Halves 20/40; fast share 0.5; weighted share 1; slope 0.075 | 597/1116 | 53.49% | 1.136514 | 804/1512 | 53.17% | 1.090473 |
| Halves 20/40; fast share 0.75; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136151 | 796/1512 | 52.65% | 1.091150 |
| Halves 20/40; fast share 0.75; weighted share 0.75; slope 0.075 | 601/1116 | 53.85% | 1.136285 | 804/1512 | 53.17% | 1.090699 |
| Halves 20/40; fast share 0.75; weighted share 1; slope 0.075 | 596/1116 | 53.41% | 1.136523 | 804/1512 | 53.17% | 1.090391 |
| Halves 40/80; fast share 0.25; weighted share 0.5; slope 0.075 | 608/1116 | 54.48% | 1.136088 | 785/1512 | 51.92% | 1.091949 |
| Halves 40/80; fast share 0.25; weighted share 0.75; slope 0.075 | 610/1116 | 54.66% | 1.135886 | 786/1512 | 51.98% | 1.091847 |
| Halves 40/80; fast share 0.25; weighted share 1; slope 0.075 | 611/1116 | 54.75% | 1.135763 | 788/1512 | 52.12% | 1.091760 |
| Halves 40/80; fast share 0.5; weighted share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136182 | 788/1512 | 52.12% | 1.091745 |
| Halves 40/80; fast share 0.5; weighted share 0.75; slope 0.075 | 610/1116 | 54.66% | 1.136057 | 787/1512 | 52.05% | 1.091546 |
| Halves 40/80; fast share 0.5; weighted share 1; slope 0.075 | 611/1116 | 54.75% | 1.135997 | 796/1512 | 52.65% | 1.091364 |
| Halves 40/80; fast share 0.75; weighted share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136296 | 787/1512 | 52.05% | 1.091542 |
| Halves 40/80; fast share 0.75; weighted share 0.75; slope 0.075 | 611/1116 | 54.75% | 1.136241 | 797/1512 | 52.71% | 1.091250 |
| Halves 40/80; fast share 0.75; weighted share 1; slope 0.075 | 610/1116 | 54.66% | 1.136319 | 803/1512 | 53.11% | 1.090986 |
| Halves 10/120; fast share 0.25; weighted share 0.5; slope 0.075 | 602/1116 | 53.94% | 1.136338 | 790/1512 | 52.25% | 1.091695 |
| Halves 10/120; fast share 0.25; weighted share 0.75; slope 0.075 | 605/1116 | 54.21% | 1.136238 | 786/1512 | 51.98% | 1.091472 |
| Halves 10/120; fast share 0.25; weighted share 1; slope 0.075 | 610/1116 | 54.66% | 1.136226 | 794/1512 | 52.51% | 1.091266 |
| Halves 10/120; fast share 0.5; weighted share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136117 | 796/1512 | 52.65% | 1.091243 |
| Halves 10/120; fast share 0.5; weighted share 0.75; slope 0.075 | 605/1116 | 54.21% | 1.136131 | 803/1512 | 53.11% | 1.090834 |
| Halves 10/120; fast share 0.5; weighted share 1; slope 0.075 | 597/1116 | 53.49% | 1.136320 | 804/1512 | 53.17% | 1.090549 |
| Halves 10/120; fast share 0.75; weighted share 0.5; slope 0.075 | 604/1116 | 54.12% | 1.136076 | 803/1512 | 53.11% | 1.090821 |
| Halves 10/120; fast share 0.75; weighted share 0.75; slope 0.075 | 599/1116 | 53.67% | 1.136398 | 803/1512 | 53.11% | 1.090386 |
| Halves 10/120; fast share 0.75; weighted share 1; slope 0.075 | 600/1116 | 53.76% | 1.136932 | 805/1512 | 53.24% | 1.090122 |
| Halves 30/60; fast share 0.25; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136267 | 785/1512 | 51.92% | 1.091888 |
| Halves 30/60; fast share 0.25; weighted share 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136210 | 787/1512 | 52.05% | 1.091758 |
| Halves 30/60; fast share 0.25; weighted share 1; slope 0.075 | 598/1116 | 53.58% | 1.136196 | 789/1512 | 52.18% | 1.091642 |
| Halves 30/60; fast share 0.5; weighted share 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136281 | 788/1512 | 52.12% | 1.091674 |
| Halves 30/60; fast share 0.5; weighted share 0.75; slope 0.075 | 608/1116 | 54.48% | 1.136258 | 792/1512 | 52.38% | 1.091441 |
| Halves 30/60; fast share 0.5; weighted share 1; slope 0.075 | 597/1116 | 53.49% | 1.136313 | 793/1512 | 52.45% | 1.091224 |
| Halves 30/60; fast share 0.75; weighted share 0.5; slope 0.075 | 612/1116 | 54.84% | 1.136302 | 791/1512 | 52.31% | 1.091460 |
| Halves 30/60; fast share 0.75; weighted share 0.75; slope 0.075 | 601/1116 | 53.85% | 1.136352 | 802/1512 | 53.04% | 1.091127 |
| Halves 30/60; fast share 0.75; weighted share 1; slope 0.075 | 596/1116 | 53.41% | 1.136521 | 803/1512 | 53.11% | 1.090829 |
| Halves 15/60; fast share 0.25; weighted share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136194 | 791/1512 | 52.31% | 1.091955 |
| Halves 15/60; fast share 0.25; weighted share 0.75; slope 0.1 | 602/1116 | 53.94% | 1.136124 | 792/1512 | 52.38% | 1.091812 |
| Halves 15/60; fast share 0.25; weighted share 1; slope 0.1 | 598/1116 | 53.58% | 1.136142 | 788/1512 | 52.12% | 1.091693 |
| Halves 15/60; fast share 0.5; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136177 | 788/1512 | 52.12% | 1.091704 |
| Halves 15/60; fast share 0.5; weighted share 0.75; slope 0.1 | 599/1116 | 53.67% | 1.136240 | 800/1512 | 52.91% | 1.091456 |
| Halves 15/60; fast share 0.5; weighted share 1; slope 0.1 | 597/1116 | 53.49% | 1.136434 | 801/1512 | 52.98% | 1.091243 |
| Halves 15/60; fast share 0.75; weighted share 0.5; slope 0.1 | 607/1116 | 54.39% | 1.136223 | 801/1512 | 52.98% | 1.091460 |
| Halves 15/60; fast share 0.75; weighted share 0.75; slope 0.1 | 594/1116 | 53.23% | 1.136500 | 804/1512 | 53.17% | 1.091112 |
| Halves 15/60; fast share 0.75; weighted share 1; slope 0.1 | 592/1116 | 53.05% | 1.136881 | 805/1512 | 53.24% | 1.090867 |
| Halves 20/80; fast share 0.25; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.135948 | 791/1512 | 52.31% | 1.091984 |
| Halves 20/80; fast share 0.25; weighted share 0.75; slope 0.1 | 613/1116 | 54.93% | 1.135720 | 793/1512 | 52.45% | 1.091851 |
| Halves 20/80; fast share 0.25; weighted share 1; slope 0.1 | 615/1116 | 55.11% | 1.135568 | 788/1512 | 52.12% | 1.091735 |
| Halves 20/80; fast share 0.5; weighted share 0.5; slope 0.1 | 615/1116 | 55.11% | 1.135924 | 789/1512 | 52.18% | 1.091718 |
| Halves 20/80; fast share 0.5; weighted share 0.75; slope 0.1 | 613/1116 | 54.93% | 1.135752 | 798/1512 | 52.78% | 1.091459 |
| Halves 20/80; fast share 0.5; weighted share 1; slope 0.1 | 611/1116 | 54.75% | 1.135716 | 796/1512 | 52.65% | 1.091222 |
| Halves 20/80; fast share 0.75; weighted share 0.5; slope 0.1 | 615/1116 | 55.11% | 1.135928 | 795/1512 | 52.58% | 1.091455 |
| Halves 20/80; fast share 0.75; weighted share 0.75; slope 0.1 | 610/1116 | 54.66% | 1.135941 | 806/1512 | 53.31% | 1.091076 |
| Halves 20/80; fast share 0.75; weighted share 1; slope 0.1 | 598/1116 | 53.58% | 1.136083 | 806/1512 | 53.31% | 1.090760 |
| Halves 20/40; fast share 0.25; weighted share 0.5; slope 0.1 | 615/1116 | 55.11% | 1.136251 | 800/1512 | 52.91% | 1.091373 |
| Halves 20/40; fast share 0.25; weighted share 0.75; slope 0.1 | 612/1116 | 54.84% | 1.136323 | 807/1512 | 53.37% | 1.090957 |
| Halves 20/40; fast share 0.25; weighted share 1; slope 0.1 | 600/1116 | 53.76% | 1.136497 | 807/1512 | 53.37% | 1.090655 |
| Halves 20/40; fast share 0.5; weighted share 0.5; slope 0.1 | 615/1116 | 55.11% | 1.136144 | 799/1512 | 52.84% | 1.091311 |
| Halves 20/40; fast share 0.5; weighted share 0.75; slope 0.1 | 603/1116 | 54.03% | 1.136247 | 806/1512 | 53.31% | 1.090874 |
| Halves 20/40; fast share 0.5; weighted share 1; slope 0.1 | 600/1116 | 53.76% | 1.136449 | 808/1512 | 53.44% | 1.090558 |
| Halves 20/40; fast share 0.75; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136058 | 797/1512 | 52.71% | 1.091253 |
| Halves 20/40; fast share 0.75; weighted share 0.75; slope 0.1 | 601/1116 | 53.85% | 1.136216 | 806/1512 | 53.31% | 1.090796 |
| Halves 20/40; fast share 0.75; weighted share 1; slope 0.1 | 596/1116 | 53.41% | 1.136449 | 808/1512 | 53.44% | 1.090480 |
| Halves 40/80; fast share 0.25; weighted share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136071 | 791/1512 | 52.31% | 1.092048 |
| Halves 40/80; fast share 0.25; weighted share 0.75; slope 0.1 | 613/1116 | 54.93% | 1.135865 | 791/1512 | 52.31% | 1.091945 |
| Halves 40/80; fast share 0.25; weighted share 1; slope 0.1 | 611/1116 | 54.75% | 1.135742 | 789/1512 | 52.18% | 1.091860 |
| Halves 40/80; fast share 0.5; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136149 | 790/1512 | 52.25% | 1.091843 |
| Halves 40/80; fast share 0.5; weighted share 0.75; slope 0.1 | 614/1116 | 55.02% | 1.136017 | 794/1512 | 52.51% | 1.091642 |
| Halves 40/80; fast share 0.5; weighted share 1; slope 0.1 | 612/1116 | 54.84% | 1.135957 | 796/1512 | 52.65% | 1.091462 |
| Halves 40/80; fast share 0.75; weighted share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136254 | 795/1512 | 52.58% | 1.091638 |
| Halves 40/80; fast share 0.75; weighted share 0.75; slope 0.1 | 614/1116 | 55.02% | 1.136182 | 797/1512 | 52.71% | 1.091343 |
| Halves 40/80; fast share 0.75; weighted share 1; slope 0.1 | 611/1116 | 54.75% | 1.136270 | 807/1512 | 53.37% | 1.091075 |
| Halves 10/120; fast share 0.25; weighted share 0.5; slope 0.1 | 603/1116 | 54.03% | 1.136295 | 788/1512 | 52.12% | 1.091801 |
| Halves 10/120; fast share 0.25; weighted share 0.75; slope 0.1 | 608/1116 | 54.48% | 1.136187 | 795/1512 | 52.58% | 1.091583 |
| Halves 10/120; fast share 0.25; weighted share 1; slope 0.1 | 617/1116 | 55.29% | 1.136195 | 796/1512 | 52.65% | 1.091394 |
| Halves 10/120; fast share 0.5; weighted share 0.5; slope 0.1 | 618/1116 | 55.38% | 1.136061 | 796/1512 | 52.65% | 1.091364 |
| Halves 10/120; fast share 0.5; weighted share 0.75; slope 0.1 | 609/1116 | 54.57% | 1.136092 | 806/1512 | 53.31% | 1.090965 |
| Halves 10/120; fast share 0.5; weighted share 1; slope 0.1 | 603/1116 | 54.03% | 1.136289 | 805/1512 | 53.24% | 1.090683 |
| Halves 10/120; fast share 0.75; weighted share 0.5; slope 0.1 | 609/1116 | 54.57% | 1.136026 | 806/1512 | 53.31% | 1.090949 |
| Halves 10/120; fast share 0.75; weighted share 0.75; slope 0.1 | 596/1116 | 53.41% | 1.136356 | 806/1512 | 53.31% | 1.090523 |
| Halves 10/120; fast share 0.75; weighted share 1; slope 0.1 | 601/1116 | 53.85% | 1.136907 | 806/1512 | 53.31% | 1.090281 |
| Halves 30/60; fast share 0.25; weighted share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136238 | 791/1512 | 52.31% | 1.091989 |
| Halves 30/60; fast share 0.25; weighted share 0.75; slope 0.1 | 611/1116 | 54.75% | 1.136163 | 792/1512 | 52.38% | 1.091858 |
| Halves 30/60; fast share 0.25; weighted share 1; slope 0.1 | 600/1116 | 53.76% | 1.136152 | 789/1512 | 52.18% | 1.091745 |
| Halves 30/60; fast share 0.5; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136242 | 790/1512 | 52.25% | 1.091773 |
| Halves 30/60; fast share 0.5; weighted share 0.75; slope 0.1 | 604/1116 | 54.12% | 1.136212 | 793/1512 | 52.45% | 1.091538 |
| Halves 30/60; fast share 0.5; weighted share 1; slope 0.1 | 600/1116 | 53.76% | 1.136278 | 795/1512 | 52.58% | 1.091323 |
| Halves 30/60; fast share 0.75; weighted share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136258 | 794/1512 | 52.51% | 1.091556 |
| Halves 30/60; fast share 0.75; weighted share 0.75; slope 0.1 | 601/1116 | 53.85% | 1.136312 | 801/1512 | 52.98% | 1.091220 |
| Halves 30/60; fast share 0.75; weighted share 1; slope 0.1 | 597/1116 | 53.49% | 1.136488 | 806/1512 | 53.31% | 1.090921 |
| Halves 15/60; fast share 0.25; weighted share 0.5; slope 0.125 | 613/1116 | 54.93% | 1.136121 | 792/1512 | 52.38% | 1.092069 |
| Halves 15/60; fast share 0.25; weighted share 0.75; slope 0.125 | 606/1116 | 54.30% | 1.136040 | 788/1512 | 52.12% | 1.091928 |
| Halves 15/60; fast share 0.25; weighted share 1; slope 0.125 | 599/1116 | 53.67% | 1.136055 | 789/1512 | 52.18% | 1.091815 |
| Halves 15/60; fast share 0.5; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136100 | 789/1512 | 52.18% | 1.091826 |
| Halves 15/60; fast share 0.5; weighted share 0.75; slope 0.125 | 601/1116 | 53.85% | 1.136149 | 800/1512 | 52.91% | 1.091579 |
| Halves 15/60; fast share 0.5; weighted share 1; slope 0.125 | 598/1116 | 53.58% | 1.136351 | 798/1512 | 52.78% | 1.091377 |
| Halves 15/60; fast share 0.75; weighted share 0.5; slope 0.125 | 601/1116 | 53.85% | 1.136132 | 800/1512 | 52.91% | 1.091584 |
| Halves 15/60; fast share 0.75; weighted share 0.75; slope 0.125 | 596/1116 | 53.41% | 1.136401 | 804/1512 | 53.17% | 1.091251 |
| Halves 15/60; fast share 0.75; weighted share 1; slope 0.125 | 592/1116 | 53.05% | 1.136776 | 805/1512 | 53.24% | 1.091018 |
| Halves 20/80; fast share 0.25; weighted share 0.5; slope 0.125 | 614/1116 | 55.02% | 1.135898 | 791/1512 | 52.31% | 1.092094 |
| Halves 20/80; fast share 0.25; weighted share 0.75; slope 0.125 | 615/1116 | 55.11% | 1.135658 | 789/1512 | 52.18% | 1.091956 |
| Halves 20/80; fast share 0.25; weighted share 1; slope 0.125 | 615/1116 | 55.11% | 1.135508 | 791/1512 | 52.31% | 1.091839 |
| Halves 20/80; fast share 0.5; weighted share 0.5; slope 0.125 | 614/1116 | 55.02% | 1.135854 | 788/1512 | 52.12% | 1.091831 |
| Halves 20/80; fast share 0.5; weighted share 0.75; slope 0.125 | 613/1116 | 54.93% | 1.135677 | 795/1512 | 52.58% | 1.091570 |
| Halves 20/80; fast share 0.5; weighted share 1; slope 0.125 | 613/1116 | 54.93% | 1.135653 | 794/1512 | 52.51% | 1.091334 |
| Halves 20/80; fast share 0.75; weighted share 0.5; slope 0.125 | 613/1116 | 54.93% | 1.135845 | 794/1512 | 52.51% | 1.091573 |
| Halves 20/80; fast share 0.75; weighted share 0.75; slope 0.125 | 611/1116 | 54.75% | 1.135859 | 801/1512 | 52.98% | 1.091193 |
| Halves 20/80; fast share 0.75; weighted share 1; slope 0.125 | 599/1116 | 53.67% | 1.136007 | 807/1512 | 53.37% | 1.090879 |
| Halves 20/40; fast share 0.25; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136170 | 797/1512 | 52.71% | 1.091483 |
| Halves 20/40; fast share 0.25; weighted share 0.75; slope 0.125 | 609/1116 | 54.57% | 1.136231 | 803/1512 | 53.11% | 1.091058 |
| Halves 20/40; fast share 0.25; weighted share 1; slope 0.125 | 604/1116 | 54.12% | 1.136401 | 805/1512 | 53.24% | 1.090745 |
| Halves 20/40; fast share 0.5; weighted share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136056 | 798/1512 | 52.78% | 1.091426 |
| Halves 20/40; fast share 0.5; weighted share 0.75; slope 0.125 | 605/1116 | 54.21% | 1.136153 | 806/1512 | 53.31% | 1.090977 |
| Halves 20/40; fast share 0.5; weighted share 1; slope 0.125 | 603/1116 | 54.03% | 1.136357 | 806/1512 | 53.31% | 1.090652 |
| Halves 20/40; fast share 0.75; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.135969 | 798/1512 | 52.78% | 1.091370 |
| Halves 20/40; fast share 0.75; weighted share 0.75; slope 0.125 | 603/1116 | 54.03% | 1.136123 | 806/1512 | 53.31% | 1.090905 |
| Halves 20/40; fast share 0.75; weighted share 1; slope 0.125 | 598/1116 | 53.58% | 1.136364 | 806/1512 | 53.31% | 1.090585 |
| Halves 40/80; fast share 0.25; weighted share 0.5; slope 0.125 | 609/1116 | 54.57% | 1.136024 | 790/1512 | 52.25% | 1.092157 |
| Halves 40/80; fast share 0.25; weighted share 0.75; slope 0.125 | 613/1116 | 54.93% | 1.135814 | 789/1512 | 52.18% | 1.092048 |
| Halves 40/80; fast share 0.25; weighted share 1; slope 0.125 | 611/1116 | 54.75% | 1.135685 | 787/1512 | 52.05% | 1.091959 |
| Halves 40/80; fast share 0.5; weighted share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136096 | 787/1512 | 52.05% | 1.091952 |
| Halves 40/80; fast share 0.5; weighted share 0.75; slope 0.125 | 614/1116 | 55.02% | 1.135945 | 793/1512 | 52.45% | 1.091745 |
| Halves 40/80; fast share 0.5; weighted share 1; slope 0.125 | 610/1116 | 54.66% | 1.135888 | 796/1512 | 52.65% | 1.091563 |
| Halves 40/80; fast share 0.75; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136183 | 793/1512 | 52.45% | 1.091747 |
| Halves 40/80; fast share 0.75; weighted share 0.75; slope 0.125 | 612/1116 | 54.84% | 1.136097 | 794/1512 | 52.51% | 1.091444 |
| Halves 40/80; fast share 0.75; weighted share 1; slope 0.125 | 607/1116 | 54.39% | 1.136189 | 804/1512 | 53.17% | 1.091171 |
| Halves 10/120; fast share 0.25; weighted share 0.5; slope 0.125 | 608/1116 | 54.48% | 1.136260 | 788/1512 | 52.12% | 1.091922 |
| Halves 10/120; fast share 0.25; weighted share 0.75; slope 0.125 | 603/1116 | 54.03% | 1.136142 | 792/1512 | 52.38% | 1.091712 |
| Halves 10/120; fast share 0.25; weighted share 1; slope 0.125 | 614/1116 | 55.02% | 1.136153 | 794/1512 | 52.51% | 1.091531 |
| Halves 10/120; fast share 0.5; weighted share 0.5; slope 0.125 | 613/1116 | 54.93% | 1.135995 | 790/1512 | 52.25% | 1.091503 |
| Halves 10/120; fast share 0.5; weighted share 0.75; slope 0.125 | 607/1116 | 54.39% | 1.136040 | 804/1512 | 53.17% | 1.091111 |
| Halves 10/120; fast share 0.5; weighted share 1; slope 0.125 | 601/1116 | 53.85% | 1.136265 | 805/1512 | 53.24% | 1.090834 |
| Halves 10/120; fast share 0.75; weighted share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.135961 | 803/1512 | 53.11% | 1.091098 |
| Halves 10/120; fast share 0.75; weighted share 0.75; slope 0.125 | 600/1116 | 53.76% | 1.136311 | 807/1512 | 53.37% | 1.090673 |
| Halves 10/120; fast share 0.75; weighted share 1; slope 0.125 | 604/1116 | 54.12% | 1.136873 | 805/1512 | 53.24% | 1.090448 |
| Halves 30/60; fast share 0.25; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136180 | 790/1512 | 52.25% | 1.092099 |
| Halves 30/60; fast share 0.25; weighted share 0.75; slope 0.125 | 610/1116 | 54.66% | 1.136086 | 789/1512 | 52.18% | 1.091963 |
| Halves 30/60; fast share 0.25; weighted share 1; slope 0.125 | 602/1116 | 53.94% | 1.136075 | 788/1512 | 52.12% | 1.091848 |
| Halves 30/60; fast share 0.5; weighted share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136177 | 787/1512 | 52.05% | 1.091882 |
| Halves 30/60; fast share 0.5; weighted share 0.75; slope 0.125 | 604/1116 | 54.12% | 1.136140 | 794/1512 | 52.51% | 1.091642 |
| Halves 30/60; fast share 0.5; weighted share 1; slope 0.125 | 600/1116 | 53.76% | 1.136215 | 798/1512 | 52.78% | 1.091429 |
| Halves 30/60; fast share 0.75; weighted share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136197 | 796/1512 | 52.65% | 1.091665 |
| Halves 30/60; fast share 0.75; weighted share 0.75; slope 0.125 | 603/1116 | 54.03% | 1.136251 | 798/1512 | 52.78% | 1.091324 |
| Halves 30/60; fast share 0.75; weighted share 1; slope 0.125 | 598/1116 | 53.58% | 1.136443 | 806/1512 | 53.31% | 1.091018 |
| linear; scale 10; mix 0.5; slope 0.075 | 602/1116 | 53.94% | 1.137119 | 805/1512 | 53.24% | 1.093382 |
| linear; scale 10; mix 0.75; slope 0.075 | 575/1116 | 51.52% | 1.138863 | 805/1512 | 53.24% | 1.095443 |
| linear; scale 10; mix 1; slope 0.075 | 575/1116 | 51.52% | 1.142353 | 804/1512 | 53.17% | 1.099108 |
| linear; scale 20; mix 0.5; slope 0.075 | 585/1116 | 52.42% | 1.136180 | 804/1512 | 53.17% | 1.093298 |
| linear; scale 20; mix 0.75; slope 0.075 | 588/1116 | 52.69% | 1.137233 | 805/1512 | 53.24% | 1.094818 |
| linear; scale 20; mix 1; slope 0.075 | 588/1116 | 52.69% | 1.139521 | 804/1512 | 53.17% | 1.097402 |
| linear; scale 40; mix 0.5; slope 0.075 | 602/1116 | 53.94% | 1.136520 | 804/1512 | 53.17% | 1.091067 |
| linear; scale 40; mix 0.75; slope 0.075 | 603/1116 | 54.03% | 1.137538 | 805/1512 | 53.24% | 1.091334 |
| linear; scale 40; mix 1; slope 0.075 | 586/1116 | 52.51% | 1.139008 | 774/1512 | 51.19% | 1.091957 |
| linear; scale 80; mix 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136355 | 796/1512 | 52.65% | 1.091345 |
| linear; scale 80; mix 0.75; slope 0.075 | 599/1116 | 53.67% | 1.136492 | 803/1512 | 53.11% | 1.090969 |
| linear; scale 80; mix 1; slope 0.075 | 596/1116 | 53.41% | 1.136758 | 806/1512 | 53.31% | 1.090693 |
| squared-linear; scale 10; mix 0.5; slope 0.075 | 582/1116 | 52.15% | 1.138903 | 789/1512 | 52.18% | 1.095074 |
| squared-linear; scale 10; mix 0.75; slope 0.075 | 569/1116 | 50.99% | 1.141505 | 786/1512 | 51.98% | 1.099780 |
| squared-linear; scale 10; mix 1; slope 0.075 | 567/1116 | 50.81% | 1.145457 | 785/1512 | 51.92% | 1.107692 |
| squared-linear; scale 20; mix 0.5; slope 0.075 | 592/1116 | 53.05% | 1.137082 | 805/1512 | 53.24% | 1.093382 |
| squared-linear; scale 20; mix 0.75; slope 0.075 | 575/1116 | 51.52% | 1.138784 | 805/1512 | 53.24% | 1.095443 |
| squared-linear; scale 20; mix 1; slope 0.075 | 576/1116 | 51.61% | 1.142095 | 804/1512 | 53.17% | 1.099108 |
| squared-linear; scale 40; mix 0.5; slope 0.075 | 594/1116 | 53.23% | 1.136542 | 804/1512 | 53.17% | 1.091311 |
| squared-linear; scale 40; mix 0.75; slope 0.075 | 583/1116 | 52.24% | 1.137975 | 805/1512 | 53.24% | 1.091835 |
| squared-linear; scale 40; mix 1; slope 0.075 | 574/1116 | 51.43% | 1.140713 | 773/1512 | 51.12% | 1.092946 |
| squared-linear; scale 80; mix 0.5; slope 0.075 | 598/1116 | 53.58% | 1.136464 | 798/1512 | 52.78% | 1.091105 |
| squared-linear; scale 80; mix 0.75; slope 0.075 | 594/1116 | 53.23% | 1.136845 | 804/1512 | 53.17% | 1.090679 |
| squared-linear; scale 80; mix 1; slope 0.075 | 587/1116 | 52.60% | 1.137363 | 806/1512 | 53.31% | 1.090445 |
| inverse-age; scale 10; mix 0.5; slope 0.075 | 612/1116 | 54.84% | 1.135985 | 802/1512 | 53.04% | 1.091080 |
| inverse-age; scale 10; mix 0.75; slope 0.075 | 598/1116 | 53.58% | 1.136075 | 805/1512 | 53.24% | 1.090656 |
| inverse-age; scale 10; mix 1; slope 0.075 | 594/1116 | 53.23% | 1.136245 | 805/1512 | 53.24% | 1.090384 |
| inverse-age; scale 20; mix 0.5; slope 0.075 | 611/1116 | 54.75% | 1.136175 | 793/1512 | 52.45% | 1.091305 |
| inverse-age; scale 20; mix 0.75; slope 0.075 | 598/1116 | 53.58% | 1.136240 | 803/1512 | 53.11% | 1.090917 |
| inverse-age; scale 20; mix 1; slope 0.075 | 595/1116 | 53.32% | 1.136367 | 804/1512 | 53.17% | 1.090649 |
| inverse-age; scale 40; mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136412 | 796/1512 | 52.65% | 1.091340 |
| inverse-age; scale 40; mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136487 | 803/1512 | 53.11% | 1.090940 |
| inverse-age; scale 40; mix 1; slope 0.075 | 599/1116 | 53.67% | 1.136671 | 804/1512 | 53.17% | 1.090626 |
| inverse-age; scale 80; mix 0.5; slope 0.075 | 608/1116 | 54.48% | 1.136004 | 785/1512 | 51.92% | 1.092103 |
| inverse-age; scale 80; mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.135757 | 785/1512 | 51.92% | 1.092076 |
| inverse-age; scale 80; mix 1; slope 0.075 | 609/1116 | 54.57% | 1.135570 | 785/1512 | 51.92% | 1.092060 |
| Gaussian; scale 10; mix 0.5; slope 0.075 | 588/1116 | 52.69% | 1.136854 | 804/1512 | 53.17% | 1.091343 |
| Gaussian; scale 10; mix 0.75; slope 0.075 | 578/1116 | 51.79% | 1.138627 | 805/1512 | 53.24% | 1.091998 |
| Gaussian; scale 10; mix 1; slope 0.075 | 570/1116 | 51.08% | 1.141831 | 772/1512 | 51.06% | 1.093342 |
| Gaussian; scale 20; mix 0.5; slope 0.075 | 598/1116 | 53.58% | 1.136355 | 802/1512 | 53.04% | 1.090857 |
| Gaussian; scale 20; mix 0.75; slope 0.075 | 590/1116 | 52.87% | 1.137072 | 805/1512 | 53.24% | 1.090665 |
| Gaussian; scale 20; mix 1; slope 0.075 | 580/1116 | 51.97% | 1.138065 | 804/1512 | 53.17% | 1.090752 |
| Gaussian; scale 40; mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136350 | 785/1512 | 51.92% | 1.092107 |
| Gaussian; scale 40; mix 0.75; slope 0.075 | 598/1116 | 53.58% | 1.136364 | 785/1512 | 51.92% | 1.092105 |
| Gaussian; scale 40; mix 1; slope 0.075 | 598/1116 | 53.58% | 1.136407 | 787/1512 | 52.05% | 1.092127 |
| Gaussian; scale 80; mix 0.5; slope 0.075 | 603/1116 | 54.03% | 1.136840 | 785/1512 | 51.92% | 1.092158 |
| Gaussian; scale 80; mix 0.75; slope 0.075 | 603/1116 | 54.03% | 1.136873 | 785/1512 | 51.92% | 1.092158 |
| Gaussian; scale 80; mix 1; slope 0.075 | 603/1116 | 54.03% | 1.136905 | 785/1512 | 51.92% | 1.092169 |
| Window 20 sessions; mix 0.5; slope 0.075 | 581/1116 | 52.06% | 1.136804 | 804/1512 | 53.17% | 1.091225 |
| Window 20 sessions; mix 0.75; slope 0.075 | 586/1116 | 52.51% | 1.138587 | 805/1512 | 53.24% | 1.091798 |
| Window 20 sessions; mix 1; slope 0.075 | 584/1116 | 52.33% | 1.142079 | 772/1512 | 51.06% | 1.093010 |
| Window 30 sessions; mix 0.5; slope 0.075 | 597/1116 | 53.49% | 1.136827 | 793/1512 | 52.45% | 1.090760 |
| Window 30 sessions; mix 0.75; slope 0.075 | 579/1116 | 51.88% | 1.137986 | 798/1512 | 52.78% | 1.091171 |
| Window 30 sessions; mix 1; slope 0.075 | 572/1116 | 51.25% | 1.140152 | 765/1512 | 50.60% | 1.092220 |
| Window 40 sessions; mix 0.5; slope 0.075 | 593/1116 | 53.14% | 1.136529 | 793/1512 | 52.45% | 1.091579 |
| Window 40 sessions; mix 0.75; slope 0.075 | 592/1116 | 53.05% | 1.137106 | 803/1512 | 53.11% | 1.091650 |
| Window 40 sessions; mix 1; slope 0.075 | 587/1116 | 52.60% | 1.138280 | 802/1512 | 53.04% | 1.091934 |
| Window 50 sessions; mix 0.5; slope 0.075 | 612/1116 | 54.84% | 1.136510 | 793/1512 | 52.45% | 1.091317 |
| Window 50 sessions; mix 0.75; slope 0.075 | 594/1116 | 53.23% | 1.136813 | 803/1512 | 53.11% | 1.091030 |
| Window 50 sessions; mix 1; slope 0.075 | 593/1116 | 53.14% | 1.137223 | 806/1512 | 53.31% | 1.090918 |
| Weight floor 0.25; mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136410 | 796/1512 | 52.65% | 1.091340 |
| Weight floor 0.25; mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136484 | 803/1512 | 53.11% | 1.090962 |
| Weight floor 0.25; mix 1; slope 0.075 | 599/1116 | 53.67% | 1.136668 | 804/1512 | 53.17% | 1.090684 |
| Weight floor 0.5; mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136319 | 796/1512 | 52.65% | 1.091340 |
| Weight floor 0.5; mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136229 | 803/1512 | 53.11% | 1.090940 |
| Weight floor 0.5; mix 1; slope 0.075 | 599/1116 | 53.67% | 1.136214 | 804/1512 | 53.17% | 1.090626 |
| Weight floor 0.75; mix 0.5; slope 0.075 | 602/1116 | 53.94% | 1.136630 | 785/1512 | 51.92% | 1.092103 |
| Weight floor 0.75; mix 0.75; slope 0.075 | 602/1116 | 53.94% | 1.136558 | 785/1512 | 51.92% | 1.092077 |
| Weight floor 0.75; mix 1; slope 0.075 | 602/1116 | 53.94% | 1.136500 | 785/1512 | 51.92% | 1.092051 |
| Weight floor 1; mix 0.5; slope 0.075 | 603/1116 | 54.03% | 1.136781 | 785/1512 | 51.92% | 1.092159 |
| Weight floor 1; mix 0.75; slope 0.075 | 603/1116 | 54.03% | 1.136781 | 785/1512 | 51.92% | 1.092159 |
| Weight floor 1; mix 1; slope 0.075 | 603/1116 | 54.03% | 1.136781 | 785/1512 | 51.92% | 1.092159 |
| Mean share 0; weighted mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136410 | 796/1512 | 52.65% | 1.091340 |
| Mean share 0; weighted mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136484 | 803/1512 | 53.11% | 1.090962 |
| Mean share 0; weighted mix 1; slope 0.075 | 599/1116 | 53.67% | 1.136668 | 804/1512 | 53.17% | 1.090684 |
| Mean share 0.1; weighted mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136432 | 799/1512 | 52.84% | 1.091303 |
| Mean share 0.1; weighted mix 0.75; slope 0.075 | 611/1116 | 54.75% | 1.136459 | 805/1512 | 53.24% | 1.090905 |
| Mean share 0.1; weighted mix 1; slope 0.075 | 602/1116 | 53.94% | 1.136602 | 807/1512 | 53.37% | 1.090613 |
| Mean share 0.25; weighted mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136468 | 794/1512 | 52.51% | 1.091249 |
| Mean share 0.25; weighted mix 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136511 | 803/1512 | 53.11% | 1.090849 |
| Mean share 0.25; weighted mix 1; slope 0.075 | 610/1116 | 54.66% | 1.136586 | 806/1512 | 53.31% | 1.090545 |
| Mean share 0.5; weighted mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136611 | 788/1512 | 52.12% | 1.091174 |
| Mean share 0.5; weighted mix 0.75; slope 0.075 | 606/1116 | 54.30% | 1.136734 | 795/1512 | 52.58% | 1.090800 |
| Mean share 0.5; weighted mix 1; slope 0.075 | 610/1116 | 54.66% | 1.136891 | 803/1512 | 53.11% | 1.090530 |
| Mean share 0.75; weighted mix 0.5; slope 0.075 | 607/1116 | 54.39% | 1.136860 | 791/1512 | 52.31% | 1.091121 |
| Mean share 0.75; weighted mix 0.75; slope 0.075 | 607/1116 | 54.39% | 1.137183 | 793/1512 | 52.45% | 1.090809 |
| Mean share 0.75; weighted mix 1; slope 0.075 | 608/1116 | 54.48% | 1.137646 | 798/1512 | 52.78% | 1.090641 |
| Mean share 1; weighted mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.137213 | 786/1512 | 51.98% | 1.091103 |
| Mean share 1; weighted mix 0.75; slope 0.075 | 597/1116 | 53.49% | 1.137890 | 787/1512 | 52.05% | 1.090888 |
| Mean share 1; weighted mix 1; slope 0.075 | 587/1116 | 52.60% | 1.138776 | 791/1512 | 52.31% | 1.090820 |
| Stock quantile 0.35; mix 0.5; slope 0.075 | 523/1116 | 46.86% | 1.147518 | 786/1512 | 51.98% | 1.091484 |
| Stock quantile 0.35; mix 0.75; slope 0.075 | 513/1116 | 45.97% | 1.158091 | 757/1512 | 50.07% | 1.093941 |
| Stock quantile 0.35; mix 1; slope 0.075 | 511/1116 | 45.79% | 1.172416 | 757/1512 | 50.07% | 1.098611 |
| Stock quantile 0.4; mix 0.5; slope 0.075 | 572/1116 | 51.25% | 1.141345 | 803/1512 | 53.11% | 1.090417 |
| Stock quantile 0.4; mix 0.75; slope 0.075 | 538/1116 | 48.21% | 1.145588 | 784/1512 | 51.85% | 1.091181 |
| Stock quantile 0.4; mix 1; slope 0.075 | 512/1116 | 45.88% | 1.151453 | 752/1512 | 49.74% | 1.093010 |
| Stock quantile 0.45; mix 0.5; slope 0.075 | 592/1116 | 53.05% | 1.138315 | 802/1512 | 53.04% | 1.090185 |
| Stock quantile 0.45; mix 0.75; slope 0.075 | 581/1116 | 52.06% | 1.139401 | 805/1512 | 53.24% | 1.089732 |
| Stock quantile 0.45; mix 1; slope 0.075 | 573/1116 | 51.34% | 1.140759 | 792/1512 | 52.38% | 1.089847 |
| Stock quantile 0.475; mix 0.5; slope 0.075 | 602/1116 | 53.94% | 1.137359 | 794/1512 | 52.51% | 1.090871 |
| Stock quantile 0.475; mix 0.75; slope 0.075 | 586/1116 | 52.51% | 1.137763 | 804/1512 | 53.17% | 1.090356 |
| Stock quantile 0.475; mix 1; slope 0.075 | 578/1116 | 51.79% | 1.138244 | 805/1512 | 53.24% | 1.090029 |
| Stock quantile 0.49; mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136570 | 793/1512 | 52.45% | 1.090771 |
| Stock quantile 0.49; mix 0.75; slope 0.075 | 597/1116 | 53.49% | 1.136669 | 803/1512 | 53.11% | 1.090158 |
| Stock quantile 0.49; mix 1; slope 0.075 | 591/1116 | 52.96% | 1.136902 | 803/1512 | 53.11% | 1.089695 |
| Stock quantile 0.51; mix 0.5; slope 0.075 | 609/1116 | 54.57% | 1.135938 | 785/1512 | 51.92% | 1.092157 |
| Stock quantile 0.51; mix 0.75; slope 0.075 | 608/1116 | 54.48% | 1.135929 | 785/1512 | 51.92% | 1.092156 |
| Stock quantile 0.51; mix 1; slope 0.075 | 598/1116 | 53.58% | 1.135993 | 787/1512 | 52.05% | 1.092165 |
| Stock quantile 0.525; mix 0.5; slope 0.075 | 610/1116 | 54.66% | 1.135504 | 785/1512 | 51.92% | 1.092283 |
| Stock quantile 0.525; mix 0.75; slope 0.075 | 610/1116 | 54.66% | 1.135303 | 785/1512 | 51.92% | 1.092346 |
| Stock quantile 0.525; mix 1; slope 0.075 | 602/1116 | 53.94% | 1.135166 | 787/1512 | 52.05% | 1.092420 |
| Stock quantile 0.55; mix 0.5; slope 0.075 | 598/1116 | 53.58% | 1.135312 | 778/1512 | 51.46% | 1.092971 |
| Stock quantile 0.55; mix 0.75; slope 0.075 | 600/1116 | 53.76% | 1.135148 | 778/1512 | 51.46% | 1.093515 |
| Stock quantile 0.55; mix 1; slope 0.075 | 599/1116 | 53.67% | 1.135442 | 777/1512 | 51.39% | 1.094264 |
| Stock quantile 0.6; mix 0.5; slope 0.075 | 598/1116 | 53.58% | 1.136741 | 776/1512 | 51.32% | 1.094956 |
| Stock quantile 0.6; mix 0.75; slope 0.075 | 605/1116 | 54.21% | 1.138224 | 777/1512 | 51.39% | 1.096947 |
| Stock quantile 0.6; mix 1; slope 0.075 | 604/1116 | 54.12% | 1.140853 | 778/1512 | 51.46% | 1.099265 |
| Stock quantile 0.65; mix 0.5; slope 0.075 | 605/1116 | 54.21% | 1.139263 | 777/1512 | 51.39% | 1.097896 |
| Stock quantile 0.65; mix 0.75; slope 0.075 | 604/1116 | 54.12% | 1.144537 | 778/1512 | 51.46% | 1.102334 |
| Stock quantile 0.65; mix 1; slope 0.075 | 603/1116 | 54.03% | 1.152332 | 778/1512 | 51.46% | 1.107585 |
| Global quantile 0.4; global share 0.35; slope 0.075 | 580/1116 | 51.97% | 1.139556 | 786/1512 | 51.98% | 1.090364 |
| Global quantile 0.4; global share 0.425; slope 0.075 | 560/1116 | 50.18% | 1.140510 | 790/1512 | 52.25% | 1.090390 |
| Global quantile 0.4; global share 0.5; slope 0.075 | 544/1116 | 48.75% | 1.141906 | 790/1512 | 52.25% | 1.090526 |
| Global quantile 0.4; global share 0.575; slope 0.075 | 526/1116 | 47.13% | 1.143579 | 787/1512 | 52.05% | 1.090770 |
| Global quantile 0.4; global share 0.65; slope 0.075 | 523/1116 | 46.86% | 1.145681 | 785/1512 | 51.92% | 1.091092 |
| Global quantile 0.45; global share 0.35; slope 0.075 | 600/1116 | 53.76% | 1.137681 | 807/1512 | 53.37% | 1.090719 |
| Global quantile 0.45; global share 0.425; slope 0.075 | 600/1116 | 53.76% | 1.137664 | 805/1512 | 53.24% | 1.090549 |
| Global quantile 0.45; global share 0.5; slope 0.075 | 588/1116 | 52.69% | 1.137733 | 805/1512 | 53.24% | 1.090479 |
| Global quantile 0.45; global share 0.575; slope 0.075 | 578/1116 | 51.79% | 1.138086 | 804/1512 | 53.17% | 1.090565 |
| Global quantile 0.45; global share 0.65; slope 0.075 | 571/1116 | 51.16% | 1.138554 | 794/1512 | 52.51% | 1.090784 |
| Global quantile 0.475; global share 0.35; slope 0.075 | 602/1116 | 53.94% | 1.137172 | 805/1512 | 53.24% | 1.090907 |
| Global quantile 0.475; global share 0.425; slope 0.075 | 604/1116 | 54.12% | 1.136964 | 805/1512 | 53.24% | 1.090751 |
| Global quantile 0.475; global share 0.5; slope 0.075 | 603/1116 | 54.03% | 1.136827 | 804/1512 | 53.17% | 1.090658 |
| Global quantile 0.475; global share 0.575; slope 0.075 | 601/1116 | 53.85% | 1.136757 | 805/1512 | 53.24% | 1.090736 |
| Global quantile 0.475; global share 0.65; slope 0.075 | 597/1116 | 53.49% | 1.136858 | 783/1512 | 51.79% | 1.090934 |
| Global quantile 0.49; global share 0.35; slope 0.075 | 608/1116 | 54.48% | 1.137073 | 805/1512 | 53.24% | 1.091042 |
| Global quantile 0.49; global share 0.425; slope 0.075 | 608/1116 | 54.48% | 1.136769 | 804/1512 | 53.17% | 1.090902 |
| Global quantile 0.49; global share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136593 | 804/1512 | 53.17% | 1.090846 |
| Global quantile 0.49; global share 0.575; slope 0.075 | 612/1116 | 54.84% | 1.136461 | 794/1512 | 52.51% | 1.090914 |
| Global quantile 0.49; global share 0.65; slope 0.075 | 611/1116 | 54.75% | 1.136484 | 786/1512 | 51.98% | 1.091091 |
| Global quantile 0.51; global share 0.35; slope 0.075 | 607/1116 | 54.39% | 1.137024 | 805/1512 | 53.24% | 1.091152 |
| Global quantile 0.51; global share 0.425; slope 0.075 | 607/1116 | 54.39% | 1.136620 | 805/1512 | 53.24% | 1.091027 |
| Global quantile 0.51; global share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136296 | 803/1512 | 53.11% | 1.091010 |
| Global quantile 0.51; global share 0.575; slope 0.075 | 610/1116 | 54.66% | 1.136067 | 788/1512 | 52.12% | 1.091093 |
| Global quantile 0.51; global share 0.65; slope 0.075 | 611/1116 | 54.75% | 1.135955 | 780/1512 | 51.59% | 1.091249 |
| Global quantile 0.525; global share 0.35; slope 0.075 | 606/1116 | 54.30% | 1.137123 | 804/1512 | 53.17% | 1.091223 |
| Global quantile 0.525; global share 0.425; slope 0.075 | 608/1116 | 54.48% | 1.136709 | 804/1512 | 53.17% | 1.091112 |
| Global quantile 0.525; global share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136345 | 803/1512 | 53.11% | 1.091118 |
| Global quantile 0.525; global share 0.575; slope 0.075 | 603/1116 | 54.03% | 1.136037 | 784/1512 | 51.85% | 1.091217 |
| Global quantile 0.525; global share 0.65; slope 0.075 | 599/1116 | 53.67% | 1.135831 | 778/1512 | 51.46% | 1.091372 |
| Global quantile 0.55; global share 0.35; slope 0.075 | 606/1116 | 54.30% | 1.136987 | 804/1512 | 53.17% | 1.091568 |
| Global quantile 0.55; global share 0.425; slope 0.075 | 607/1116 | 54.39% | 1.136534 | 804/1512 | 53.17% | 1.091563 |
| Global quantile 0.55; global share 0.5; slope 0.075 | 598/1116 | 53.58% | 1.136113 | 795/1512 | 52.58% | 1.091682 |
| Global quantile 0.55; global share 0.575; slope 0.075 | 600/1116 | 53.76% | 1.135722 | 781/1512 | 51.65% | 1.091850 |
| Global quantile 0.55; global share 0.65; slope 0.075 | 610/1116 | 54.66% | 1.135399 | 780/1512 | 51.59% | 1.092043 |
| Global quantile 0.6; global share 0.35; slope 0.075 | 597/1116 | 53.49% | 1.137188 | 802/1512 | 53.04% | 1.092571 |
| Global quantile 0.6; global share 0.425; slope 0.075 | 602/1116 | 53.94% | 1.136734 | 786/1512 | 51.98% | 1.092905 |
| Global quantile 0.6; global share 0.5; slope 0.075 | 600/1116 | 53.76% | 1.136317 | 777/1512 | 51.39% | 1.093317 |
| Global quantile 0.6; global share 0.575; slope 0.075 | 604/1116 | 54.12% | 1.135985 | 778/1512 | 51.46% | 1.093788 |
| Global quantile 0.6; global share 0.65; slope 0.075 | 603/1116 | 54.03% | 1.135693 | 778/1512 | 51.46% | 1.094394 |
| Global half 10; share 0.1; slope 0.075 | 612/1116 | 54.84% | 1.136444 | 804/1512 | 53.17% | 1.090655 |
| Global half 10; share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136434 | 806/1512 | 53.31% | 1.090419 |
| Global half 10; share 0.5; slope 0.075 | 607/1116 | 54.39% | 1.136436 | 782/1512 | 51.72% | 1.090485 |
| Global half 10; share 0.75; slope 0.075 | 610/1116 | 54.66% | 1.136509 | 785/1512 | 51.92% | 1.090874 |
| Global half 10; share 1; slope 0.075 | 595/1116 | 53.32% | 1.136742 | 782/1512 | 51.72% | 1.091667 |
| Global half 20; share 0.1; slope 0.075 | 612/1116 | 54.84% | 1.136443 | 804/1512 | 53.17% | 1.090896 |
| Global half 20; share 0.25; slope 0.075 | 611/1116 | 54.75% | 1.136384 | 803/1512 | 53.11% | 1.090798 |
| Global half 20; share 0.5; slope 0.075 | 608/1116 | 54.48% | 1.136290 | 804/1512 | 53.17% | 1.090656 |
| Global half 20; share 0.75; slope 0.075 | 609/1116 | 54.57% | 1.136198 | 805/1512 | 53.24% | 1.090546 |
| Global half 20; share 1; slope 0.075 | 604/1116 | 54.12% | 1.136120 | 805/1512 | 53.24% | 1.090473 |
| Global half 40; share 0.1; slope 0.075 | 609/1116 | 54.57% | 1.136477 | 804/1512 | 53.17% | 1.090913 |
| Global half 40; share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136465 | 804/1512 | 53.17% | 1.090840 |
| Global half 40; share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136446 | 803/1512 | 53.11% | 1.090727 |
| Global half 40; share 0.75; slope 0.075 | 611/1116 | 54.75% | 1.136427 | 804/1512 | 53.17% | 1.090631 |
| Global half 40; share 1; slope 0.075 | 612/1116 | 54.84% | 1.136408 | 805/1512 | 53.24% | 1.090552 |
| Global half 80; share 0.1; slope 0.075 | 609/1116 | 54.57% | 1.136477 | 804/1512 | 53.17% | 1.090942 |
| Global half 80; share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136465 | 804/1512 | 53.17% | 1.090912 |
| Global half 80; share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136446 | 804/1512 | 53.17% | 1.090862 |
| Global half 80; share 0.75; slope 0.075 | 611/1116 | 54.75% | 1.136427 | 804/1512 | 53.17% | 1.090813 |
| Global half 80; share 1; slope 0.075 | 612/1116 | 54.84% | 1.136408 | 802/1512 | 53.04% | 1.090767 |
| Centred share 0.25; slope 0.075 | 607/1116 | 54.39% | 1.136840 | 780/1512 | 51.59% | 1.091124 |
| Centred share 0.5; slope 0.075 | 593/1116 | 53.14% | 1.137345 | 773/1512 | 51.12% | 1.091317 |
| Centred share 0.75; slope 0.075 | 582/1116 | 52.15% | 1.137965 | 778/1512 | 51.46% | 1.091567 |
| Centred share 1; slope 0.075 | 575/1116 | 51.52% | 1.138706 | 777/1512 | 51.39% | 1.091911 |
| MAD shrink 0.1; slope 0.075 | 610/1116 | 54.66% | 1.136411 | 802/1512 | 53.04% | 1.091090 |
| MAD shrink 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136395 | 800/1512 | 52.91% | 1.091243 |
| MAD shrink 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136409 | 794/1512 | 52.51% | 1.091420 |
| MAD shrink 1; slope 0.075 | 610/1116 | 54.66% | 1.136439 | 786/1512 | 51.98% | 1.091628 |
| MAD shrink 2; slope 0.075 | 602/1116 | 53.94% | 1.136511 | 786/1512 | 51.98% | 1.091818 |
| MAD cap 0.01; slope 0.075 | 605/1116 | 54.21% | 1.137342 | 778/1512 | 51.46% | 1.092690 |
| MAD cap 0.025; slope 0.075 | 601/1116 | 53.85% | 1.137191 | 778/1512 | 51.46% | 1.092581 |
| MAD cap 0.05; slope 0.075 | 602/1116 | 53.94% | 1.137059 | 778/1512 | 51.46% | 1.092451 |
| MAD cap 0.1; slope 0.075 | 592/1116 | 53.05% | 1.136829 | 777/1512 | 51.39% | 1.092274 |
| MAD cap 0.25; slope 0.075 | 602/1116 | 53.94% | 1.136665 | 794/1512 | 52.51% | 1.091352 |
| MAD cap 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136484 | 803/1512 | 53.11% | 1.090962 |
| linear; scale 10; mix 0.5; slope 0.1 | 593/1116 | 53.14% | 1.137046 | 805/1512 | 53.24% | 1.093525 |
| linear; scale 10; mix 0.75; slope 0.1 | 582/1116 | 52.15% | 1.138824 | 805/1512 | 53.24% | 1.095590 |
| linear; scale 10; mix 1; slope 0.1 | 578/1116 | 51.79% | 1.142387 | 805/1512 | 53.24% | 1.099276 |
| linear; scale 20; mix 0.5; slope 0.1 | 588/1116 | 52.69% | 1.136155 | 806/1512 | 53.31% | 1.093421 |
| linear; scale 20; mix 0.75; slope 0.1 | 591/1116 | 52.96% | 1.137218 | 805/1512 | 53.24% | 1.094946 |
| linear; scale 20; mix 1; slope 0.1 | 587/1116 | 52.60% | 1.139534 | 805/1512 | 53.24% | 1.097550 |
| linear; scale 40; mix 0.5; slope 0.1 | 599/1116 | 53.67% | 1.136492 | 802/1512 | 53.04% | 1.091160 |
| linear; scale 40; mix 0.75; slope 0.1 | 601/1116 | 53.85% | 1.137534 | 803/1512 | 53.11% | 1.091426 |
| linear; scale 40; mix 1; slope 0.1 | 590/1116 | 52.87% | 1.139008 | 773/1512 | 51.12% | 1.092046 |
| linear; scale 80; mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136312 | 795/1512 | 52.58% | 1.091441 |
| linear; scale 80; mix 0.75; slope 0.1 | 599/1116 | 53.67% | 1.136451 | 805/1512 | 53.24% | 1.091056 |
| linear; scale 80; mix 1; slope 0.1 | 596/1116 | 53.41% | 1.136704 | 806/1512 | 53.31% | 1.090774 |
| squared-linear; scale 10; mix 0.5; slope 0.1 | 581/1116 | 52.06% | 1.138948 | 790/1512 | 52.25% | 1.095191 |
| squared-linear; scale 10; mix 0.75; slope 0.1 | 572/1116 | 51.25% | 1.141603 | 784/1512 | 51.85% | 1.099873 |
| squared-linear; scale 10; mix 1; slope 0.1 | 567/1116 | 50.81% | 1.145652 | 786/1512 | 51.98% | 1.107737 |
| squared-linear; scale 20; mix 0.5; slope 0.1 | 589/1116 | 52.78% | 1.137018 | 805/1512 | 53.24% | 1.093525 |
| squared-linear; scale 20; mix 0.75; slope 0.1 | 580/1116 | 51.97% | 1.138761 | 805/1512 | 53.24% | 1.095590 |
| squared-linear; scale 20; mix 1; slope 0.1 | 577/1116 | 51.70% | 1.142108 | 805/1512 | 53.24% | 1.099276 |
| squared-linear; scale 40; mix 0.5; slope 0.1 | 592/1116 | 53.05% | 1.136556 | 804/1512 | 53.17% | 1.091458 |
| squared-linear; scale 40; mix 0.75; slope 0.1 | 584/1116 | 52.33% | 1.138008 | 805/1512 | 53.24% | 1.091996 |
| squared-linear; scale 40; mix 1; slope 0.1 | 578/1116 | 51.79% | 1.140755 | 771/1512 | 50.99% | 1.093091 |
| squared-linear; scale 80; mix 0.5; slope 0.1 | 600/1116 | 53.76% | 1.136390 | 793/1512 | 52.45% | 1.091212 |
| squared-linear; scale 80; mix 0.75; slope 0.1 | 594/1116 | 53.23% | 1.136789 | 804/1512 | 53.17% | 1.090792 |
| squared-linear; scale 80; mix 1; slope 0.1 | 585/1116 | 52.42% | 1.137298 | 807/1512 | 53.37% | 1.090565 |
| inverse-age; scale 10; mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.135915 | 799/1512 | 52.84% | 1.091206 |
| inverse-age; scale 10; mix 0.75; slope 0.1 | 598/1116 | 53.58% | 1.136009 | 803/1512 | 53.11% | 1.090780 |
| inverse-age; scale 10; mix 1; slope 0.1 | 592/1116 | 53.05% | 1.136172 | 804/1512 | 53.17% | 1.090521 |
| inverse-age; scale 20; mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136124 | 795/1512 | 52.58% | 1.091413 |
| inverse-age; scale 20; mix 0.75; slope 0.1 | 599/1116 | 53.67% | 1.136197 | 806/1512 | 53.31% | 1.091024 |
| inverse-age; scale 20; mix 1; slope 0.1 | 596/1116 | 53.41% | 1.136339 | 808/1512 | 53.44% | 1.090757 |
| inverse-age; scale 40; mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136373 | 797/1512 | 52.71% | 1.091435 |
| inverse-age; scale 40; mix 0.75; slope 0.1 | 613/1116 | 54.93% | 1.136438 | 807/1512 | 53.37% | 1.091028 |
| inverse-age; scale 40; mix 1; slope 0.1 | 599/1116 | 53.67% | 1.136626 | 807/1512 | 53.37% | 1.090707 |
| inverse-age; scale 80; mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.135993 | 788/1512 | 52.12% | 1.092205 |
| inverse-age; scale 80; mix 0.75; slope 0.1 | 613/1116 | 54.93% | 1.135748 | 788/1512 | 52.12% | 1.092182 |
| inverse-age; scale 80; mix 1; slope 0.1 | 611/1116 | 54.75% | 1.135573 | 788/1512 | 52.12% | 1.092169 |
| Gaussian; scale 10; mix 0.5; slope 0.1 | 587/1116 | 52.60% | 1.136823 | 804/1512 | 53.17% | 1.091487 |
| Gaussian; scale 10; mix 0.75; slope 0.1 | 581/1116 | 52.06% | 1.138615 | 804/1512 | 53.17% | 1.092153 |
| Gaussian; scale 10; mix 1; slope 0.1 | 575/1116 | 51.52% | 1.141824 | 772/1512 | 51.06% | 1.093491 |
| Gaussian; scale 20; mix 0.5; slope 0.1 | 599/1116 | 53.67% | 1.136303 | 798/1512 | 52.78% | 1.090959 |
| Gaussian; scale 20; mix 0.75; slope 0.1 | 590/1116 | 52.87% | 1.137026 | 801/1512 | 52.98% | 1.090772 |
| Gaussian; scale 20; mix 1; slope 0.1 | 576/1116 | 51.61% | 1.138016 | 803/1512 | 53.11% | 1.090859 |
| Gaussian; scale 40; mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136318 | 786/1512 | 51.98% | 1.092211 |
| Gaussian; scale 40; mix 0.75; slope 0.1 | 603/1116 | 54.03% | 1.136333 | 786/1512 | 51.98% | 1.092209 |
| Gaussian; scale 40; mix 1; slope 0.1 | 597/1116 | 53.49% | 1.136367 | 787/1512 | 52.05% | 1.092236 |
| Gaussian; scale 80; mix 0.5; slope 0.1 | 604/1116 | 54.12% | 1.136870 | 788/1512 | 52.12% | 1.092256 |
| Gaussian; scale 80; mix 0.75; slope 0.1 | 604/1116 | 54.12% | 1.136913 | 788/1512 | 52.12% | 1.092256 |
| Gaussian; scale 80; mix 1; slope 0.1 | 604/1116 | 54.12% | 1.136956 | 788/1512 | 52.12% | 1.092267 |
| Window 20 sessions; mix 0.5; slope 0.1 | 581/1116 | 52.06% | 1.136767 | 804/1512 | 53.17% | 1.091362 |
| Window 20 sessions; mix 0.75; slope 0.1 | 588/1116 | 52.69% | 1.138559 | 804/1512 | 53.17% | 1.091941 |
| Window 20 sessions; mix 1; slope 0.1 | 584/1116 | 52.33% | 1.141999 | 771/1512 | 50.99% | 1.093135 |
| Window 30 sessions; mix 0.5; slope 0.1 | 591/1116 | 52.96% | 1.136785 | 788/1512 | 52.12% | 1.090890 |
| Window 30 sessions; mix 0.75; slope 0.1 | 574/1116 | 51.43% | 1.137951 | 784/1512 | 51.85% | 1.091311 |
| Window 30 sessions; mix 1; slope 0.1 | 575/1116 | 51.52% | 1.140110 | 765/1512 | 50.60% | 1.092348 |
| Window 40 sessions; mix 0.5; slope 0.1 | 600/1116 | 53.76% | 1.136439 | 795/1512 | 52.58% | 1.091690 |
| Window 40 sessions; mix 0.75; slope 0.1 | 587/1116 | 52.60% | 1.136991 | 805/1512 | 53.24% | 1.091762 |
| Window 40 sessions; mix 1; slope 0.1 | 583/1116 | 52.24% | 1.138153 | 806/1512 | 53.31% | 1.092037 |
| Window 50 sessions; mix 0.5; slope 0.1 | 609/1116 | 54.57% | 1.136445 | 792/1512 | 52.38% | 1.091421 |
| Window 50 sessions; mix 0.75; slope 0.1 | 595/1116 | 53.32% | 1.136759 | 803/1512 | 53.11% | 1.091128 |
| Window 50 sessions; mix 1; slope 0.1 | 593/1116 | 53.14% | 1.137171 | 806/1512 | 53.31% | 1.091015 |
| Weight floor 0.25; mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136362 | 797/1512 | 52.71% | 1.091435 |
| Weight floor 0.25; mix 0.75; slope 0.1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Weight floor 0.25; mix 1; slope 0.1 | 599/1116 | 53.67% | 1.136605 | 807/1512 | 53.37% | 1.090762 |
| Weight floor 0.5; mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136297 | 797/1512 | 52.71% | 1.091435 |
| Weight floor 0.5; mix 0.75; slope 0.1 | 613/1116 | 54.93% | 1.136204 | 807/1512 | 53.37% | 1.091028 |
| Weight floor 0.5; mix 1; slope 0.1 | 598/1116 | 53.58% | 1.136183 | 807/1512 | 53.37% | 1.090707 |
| Weight floor 0.75; mix 0.5; slope 0.1 | 604/1116 | 54.12% | 1.136625 | 788/1512 | 52.12% | 1.092207 |
| Weight floor 0.75; mix 0.75; slope 0.1 | 604/1116 | 54.12% | 1.136553 | 788/1512 | 52.12% | 1.092183 |
| Weight floor 0.75; mix 1; slope 0.1 | 604/1116 | 54.12% | 1.136497 | 788/1512 | 52.12% | 1.092159 |
| Weight floor 1; mix 0.5; slope 0.1 | 603/1116 | 54.03% | 1.136784 | 788/1512 | 52.12% | 1.092257 |
| Weight floor 1; mix 0.75; slope 0.1 | 603/1116 | 54.03% | 1.136784 | 788/1512 | 52.12% | 1.092257 |
| Weight floor 1; mix 1; slope 0.1 | 603/1116 | 54.03% | 1.136784 | 788/1512 | 52.12% | 1.092257 |
| Mean share 0; weighted mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136362 | 797/1512 | 52.71% | 1.091435 |
| Mean share 0; weighted mix 0.75; slope 0.1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Mean share 0; weighted mix 1; slope 0.1 | 599/1116 | 53.67% | 1.136605 | 807/1512 | 53.37% | 1.090762 |
| Mean share 0.1; weighted mix 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136373 | 795/1512 | 52.58% | 1.091394 |
| Mean share 0.1; weighted mix 0.75; slope 0.1 | 612/1116 | 54.84% | 1.136372 | 804/1512 | 53.17% | 1.090997 |
| Mean share 0.1; weighted mix 1; slope 0.1 | 599/1116 | 53.67% | 1.136523 | 806/1512 | 53.31% | 1.090690 |
| Mean share 0.25; weighted mix 0.5; slope 0.1 | 615/1116 | 55.11% | 1.136406 | 793/1512 | 52.45% | 1.091342 |
| Mean share 0.25; weighted mix 0.75; slope 0.1 | 610/1116 | 54.66% | 1.136429 | 802/1512 | 53.04% | 1.090945 |
| Mean share 0.25; weighted mix 1; slope 0.1 | 609/1116 | 54.57% | 1.136504 | 802/1512 | 53.04% | 1.090637 |
| Mean share 0.5; weighted mix 0.5; slope 0.1 | 612/1116 | 54.84% | 1.136539 | 788/1512 | 52.12% | 1.091273 |
| Mean share 0.5; weighted mix 0.75; slope 0.1 | 606/1116 | 54.30% | 1.136656 | 798/1512 | 52.78% | 1.090903 |
| Mean share 0.5; weighted mix 1; slope 0.1 | 608/1116 | 54.48% | 1.136816 | 803/1512 | 53.11% | 1.090644 |
| Mean share 0.75; weighted mix 0.5; slope 0.1 | 606/1116 | 54.30% | 1.136794 | 787/1512 | 52.05% | 1.091227 |
| Mean share 0.75; weighted mix 0.75; slope 0.1 | 608/1116 | 54.48% | 1.137110 | 792/1512 | 52.38% | 1.090933 |
| Mean share 0.75; weighted mix 1; slope 0.1 | 610/1116 | 54.66% | 1.137537 | 794/1512 | 52.51% | 1.090780 |
| Mean share 1; weighted mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.137131 | 790/1512 | 52.25% | 1.091217 |
| Mean share 1; weighted mix 0.75; slope 0.1 | 593/1116 | 53.14% | 1.137772 | 786/1512 | 51.98% | 1.091030 |
| Mean share 1; weighted mix 1; slope 0.1 | 583/1116 | 52.24% | 1.138667 | 788/1512 | 52.12% | 1.090976 |
| Stock quantile 0.35; mix 0.5; slope 0.1 | 527/1116 | 47.22% | 1.147766 | 782/1512 | 51.72% | 1.091646 |
| Stock quantile 0.35; mix 0.75; slope 0.1 | 512/1116 | 45.88% | 1.158460 | 756/1512 | 50.00% | 1.094131 |
| Stock quantile 0.35; mix 1; slope 0.1 | 512/1116 | 45.88% | 1.172933 | 753/1512 | 49.80% | 1.098835 |
| Stock quantile 0.4; mix 0.5; slope 0.1 | 564/1116 | 50.54% | 1.141440 | 798/1512 | 52.78% | 1.090563 |
| Stock quantile 0.4; mix 0.75; slope 0.1 | 544/1116 | 48.75% | 1.145738 | 782/1512 | 51.72% | 1.091350 |
| Stock quantile 0.4; mix 1; slope 0.1 | 519/1116 | 46.51% | 1.151716 | 755/1512 | 49.93% | 1.093147 |
| Stock quantile 0.45; mix 0.5; slope 0.1 | 589/1116 | 52.78% | 1.138310 | 799/1512 | 52.84% | 1.090313 |
| Stock quantile 0.45; mix 0.75; slope 0.1 | 581/1116 | 52.06% | 1.139444 | 800/1512 | 52.91% | 1.089864 |
| Stock quantile 0.45; mix 1; slope 0.1 | 570/1116 | 51.08% | 1.140801 | 790/1512 | 52.25% | 1.089984 |
| Stock quantile 0.475; mix 0.5; slope 0.1 | 603/1116 | 54.03% | 1.137350 | 792/1512 | 52.38% | 1.090973 |
| Stock quantile 0.475; mix 0.75; slope 0.1 | 586/1116 | 52.51% | 1.137751 | 804/1512 | 53.17% | 1.090462 |
| Stock quantile 0.475; mix 1; slope 0.1 | 581/1116 | 52.06% | 1.138225 | 807/1512 | 53.37% | 1.090131 |
| Stock quantile 0.49; mix 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136573 | 794/1512 | 52.51% | 1.090856 |
| Stock quantile 0.49; mix 0.75; slope 0.1 | 597/1116 | 53.49% | 1.136682 | 805/1512 | 53.24% | 1.090238 |
| Stock quantile 0.49; mix 1; slope 0.1 | 592/1116 | 53.05% | 1.136903 | 807/1512 | 53.37% | 1.089765 |
| Stock quantile 0.51; mix 0.5; slope 0.1 | 611/1116 | 54.75% | 1.135859 | 786/1512 | 51.98% | 1.092259 |
| Stock quantile 0.51; mix 0.75; slope 0.1 | 610/1116 | 54.66% | 1.135854 | 786/1512 | 51.98% | 1.092261 |
| Stock quantile 0.51; mix 1; slope 0.1 | 597/1116 | 53.49% | 1.135926 | 787/1512 | 52.05% | 1.092273 |
| Stock quantile 0.525; mix 0.5; slope 0.1 | 610/1116 | 54.66% | 1.135429 | 785/1512 | 51.92% | 1.092387 |
| Stock quantile 0.525; mix 0.75; slope 0.1 | 610/1116 | 54.66% | 1.135230 | 785/1512 | 51.92% | 1.092453 |
| Stock quantile 0.525; mix 1; slope 0.1 | 605/1116 | 54.21% | 1.135091 | 786/1512 | 51.98% | 1.092532 |
| Stock quantile 0.55; mix 0.5; slope 0.1 | 601/1116 | 53.85% | 1.135251 | 777/1512 | 51.39% | 1.093094 |
| Stock quantile 0.55; mix 0.75; slope 0.1 | 602/1116 | 53.94% | 1.135085 | 773/1512 | 51.12% | 1.093650 |
| Stock quantile 0.55; mix 1; slope 0.1 | 600/1116 | 53.76% | 1.135335 | 778/1512 | 51.46% | 1.094393 |
| Stock quantile 0.6; mix 0.5; slope 0.1 | 597/1116 | 53.49% | 1.136633 | 776/1512 | 51.32% | 1.095059 |
| Stock quantile 0.6; mix 0.75; slope 0.1 | 605/1116 | 54.21% | 1.138085 | 777/1512 | 51.39% | 1.097009 |
| Stock quantile 0.6; mix 1; slope 0.1 | 603/1116 | 54.03% | 1.140660 | 777/1512 | 51.39% | 1.099317 |
| Stock quantile 0.65; mix 0.5; slope 0.1 | 606/1116 | 54.30% | 1.139160 | 776/1512 | 51.32% | 1.097970 |
| Stock quantile 0.65; mix 0.75; slope 0.1 | 603/1116 | 54.03% | 1.144434 | 777/1512 | 51.39% | 1.102399 |
| Stock quantile 0.65; mix 1; slope 0.1 | 603/1116 | 54.03% | 1.152337 | 778/1512 | 51.46% | 1.107646 |
| Global quantile 0.4; global share 0.35; slope 0.1 | 582/1116 | 52.15% | 1.139541 | 783/1512 | 51.79% | 1.090466 |
| Global quantile 0.4; global share 0.425; slope 0.1 | 568/1116 | 50.90% | 1.140447 | 783/1512 | 51.79% | 1.090499 |
| Global quantile 0.4; global share 0.5; slope 0.1 | 541/1116 | 48.48% | 1.141834 | 787/1512 | 52.05% | 1.090637 |
| Global quantile 0.4; global share 0.575; slope 0.1 | 528/1116 | 47.31% | 1.143501 | 788/1512 | 52.12% | 1.090873 |
| Global quantile 0.4; global share 0.65; slope 0.1 | 523/1116 | 46.86% | 1.145561 | 785/1512 | 51.92% | 1.091194 |
| Global quantile 0.45; global share 0.35; slope 0.1 | 597/1116 | 53.49% | 1.137632 | 808/1512 | 53.44% | 1.090822 |
| Global quantile 0.45; global share 0.425; slope 0.1 | 595/1116 | 53.32% | 1.137589 | 808/1512 | 53.44% | 1.090655 |
| Global quantile 0.45; global share 0.5; slope 0.1 | 595/1116 | 53.32% | 1.137632 | 805/1512 | 53.24% | 1.090586 |
| Global quantile 0.45; global share 0.575; slope 0.1 | 579/1116 | 51.88% | 1.137970 | 805/1512 | 53.24% | 1.090664 |
| Global quantile 0.45; global share 0.65; slope 0.1 | 568/1116 | 50.90% | 1.138455 | 793/1512 | 52.45% | 1.090904 |
| Global quantile 0.475; global share 0.35; slope 0.1 | 607/1116 | 54.39% | 1.137120 | 808/1512 | 53.44% | 1.090990 |
| Global quantile 0.475; global share 0.425; slope 0.1 | 609/1116 | 54.57% | 1.136887 | 805/1512 | 53.24% | 1.090836 |
| Global quantile 0.475; global share 0.5; slope 0.1 | 606/1116 | 54.30% | 1.136749 | 806/1512 | 53.31% | 1.090751 |
| Global quantile 0.475; global share 0.575; slope 0.1 | 606/1116 | 54.30% | 1.136668 | 802/1512 | 53.04% | 1.090821 |
| Global quantile 0.475; global share 0.65; slope 0.1 | 594/1116 | 53.23% | 1.136748 | 787/1512 | 52.05% | 1.091032 |
| Global quantile 0.49; global share 0.35; slope 0.1 | 608/1116 | 54.48% | 1.137014 | 806/1512 | 53.31% | 1.091131 |
| Global quantile 0.49; global share 0.425; slope 0.1 | 611/1116 | 54.75% | 1.136681 | 805/1512 | 53.24% | 1.090987 |
| Global quantile 0.49; global share 0.5; slope 0.1 | 611/1116 | 54.75% | 1.136496 | 804/1512 | 53.17% | 1.090917 |
| Global quantile 0.49; global share 0.575; slope 0.1 | 611/1116 | 54.75% | 1.136348 | 796/1512 | 52.65% | 1.090998 |
| Global quantile 0.49; global share 0.65; slope 0.1 | 613/1116 | 54.93% | 1.136342 | 776/1512 | 51.32% | 1.091180 |
| Global quantile 0.51; global share 0.35; slope 0.1 | 608/1116 | 54.48% | 1.136953 | 806/1512 | 53.31% | 1.091259 |
| Global quantile 0.51; global share 0.425; slope 0.1 | 611/1116 | 54.75% | 1.136543 | 803/1512 | 53.11% | 1.091138 |
| Global quantile 0.51; global share 0.5; slope 0.1 | 610/1116 | 54.66% | 1.136192 | 804/1512 | 53.17% | 1.091105 |
| Global quantile 0.51; global share 0.575; slope 0.1 | 612/1116 | 54.84% | 1.135952 | 786/1512 | 51.98% | 1.091199 |
| Global quantile 0.51; global share 0.65; slope 0.1 | 609/1116 | 54.57% | 1.135842 | 782/1512 | 51.72% | 1.091362 |
| Global quantile 0.525; global share 0.35; slope 0.1 | 607/1116 | 54.39% | 1.137020 | 805/1512 | 53.24% | 1.091323 |
| Global quantile 0.525; global share 0.425; slope 0.1 | 607/1116 | 54.39% | 1.136608 | 803/1512 | 53.11% | 1.091215 |
| Global quantile 0.525; global share 0.5; slope 0.1 | 609/1116 | 54.57% | 1.136232 | 804/1512 | 53.17% | 1.091202 |
| Global quantile 0.525; global share 0.575; slope 0.1 | 605/1116 | 54.21% | 1.135891 | 782/1512 | 51.72% | 1.091302 |
| Global quantile 0.525; global share 0.65; slope 0.1 | 600/1116 | 53.76% | 1.135665 | 781/1512 | 51.65% | 1.091470 |
| Global quantile 0.55; global share 0.35; slope 0.1 | 609/1116 | 54.57% | 1.136913 | 805/1512 | 53.24% | 1.091675 |
| Global quantile 0.55; global share 0.425; slope 0.1 | 602/1116 | 53.94% | 1.136457 | 803/1512 | 53.11% | 1.091659 |
| Global quantile 0.55; global share 0.5; slope 0.1 | 600/1116 | 53.76% | 1.136049 | 785/1512 | 51.92% | 1.091783 |
| Global quantile 0.55; global share 0.575; slope 0.1 | 604/1116 | 54.12% | 1.135642 | 786/1512 | 51.98% | 1.091955 |
| Global quantile 0.55; global share 0.65; slope 0.1 | 610/1116 | 54.66% | 1.135292 | 779/1512 | 51.52% | 1.092152 |
| Global quantile 0.6; global share 0.35; slope 0.1 | 597/1116 | 53.49% | 1.137138 | 803/1512 | 53.11% | 1.092691 |
| Global quantile 0.6; global share 0.425; slope 0.1 | 600/1116 | 53.76% | 1.136688 | 780/1512 | 51.59% | 1.093030 |
| Global quantile 0.6; global share 0.5; slope 0.1 | 601/1116 | 53.85% | 1.136264 | 782/1512 | 51.72% | 1.093451 |
| Global quantile 0.6; global share 0.575; slope 0.1 | 607/1116 | 54.39% | 1.135943 | 778/1512 | 51.46% | 1.093922 |
| Global quantile 0.6; global share 0.65; slope 0.1 | 607/1116 | 54.39% | 1.135680 | 778/1512 | 51.46% | 1.094515 |
| Global half 10; share 0.1; slope 0.1 | 611/1116 | 54.75% | 1.136380 | 806/1512 | 53.31% | 1.090755 |
| Global half 10; share 0.25; slope 0.1 | 611/1116 | 54.75% | 1.136368 | 807/1512 | 53.37% | 1.090515 |
| Global half 10; share 0.5; slope 0.1 | 608/1116 | 54.48% | 1.136361 | 782/1512 | 51.72% | 1.090613 |
| Global half 10; share 0.75; slope 0.1 | 609/1116 | 54.57% | 1.136432 | 783/1512 | 51.79% | 1.091015 |
| Global half 10; share 1; slope 0.1 | 591/1116 | 52.96% | 1.136650 | 780/1512 | 51.59% | 1.091848 |
| Global half 20; share 0.1; slope 0.1 | 611/1116 | 54.75% | 1.136372 | 805/1512 | 53.24% | 1.090981 |
| Global half 20; share 0.25; slope 0.1 | 608/1116 | 54.48% | 1.136303 | 804/1512 | 53.17% | 1.090887 |
| Global half 20; share 0.5; slope 0.1 | 609/1116 | 54.57% | 1.136188 | 806/1512 | 53.31% | 1.090763 |
| Global half 20; share 0.75; slope 0.1 | 607/1116 | 54.39% | 1.136077 | 803/1512 | 53.11% | 1.090659 |
| Global half 20; share 1; slope 0.1 | 609/1116 | 54.57% | 1.136003 | 805/1512 | 53.24% | 1.090579 |
| Global half 40; share 0.1; slope 0.1 | 612/1116 | 54.84% | 1.136409 | 806/1512 | 53.31% | 1.090997 |
| Global half 40; share 0.25; slope 0.1 | 611/1116 | 54.75% | 1.136388 | 804/1512 | 53.17% | 1.090924 |
| Global half 40; share 0.5; slope 0.1 | 611/1116 | 54.75% | 1.136354 | 806/1512 | 53.31% | 1.090821 |
| Global half 40; share 0.75; slope 0.1 | 608/1116 | 54.48% | 1.136321 | 805/1512 | 53.24% | 1.090735 |
| Global half 40; share 1; slope 0.1 | 608/1116 | 54.48% | 1.136287 | 803/1512 | 53.11% | 1.090659 |
| Global half 80; share 0.1; slope 0.1 | 612/1116 | 54.84% | 1.136409 | 808/1512 | 53.44% | 1.091024 |
| Global half 80; share 0.25; slope 0.1 | 611/1116 | 54.75% | 1.136388 | 805/1512 | 53.24% | 1.090990 |
| Global half 80; share 0.5; slope 0.1 | 611/1116 | 54.75% | 1.136354 | 804/1512 | 53.17% | 1.090934 |
| Global half 80; share 0.75; slope 0.1 | 608/1116 | 54.48% | 1.136321 | 804/1512 | 53.17% | 1.090883 |
| Global half 80; share 1; slope 0.1 | 608/1116 | 54.48% | 1.136287 | 806/1512 | 53.31% | 1.090836 |
| Centred share 0.25; slope 0.1 | 604/1116 | 54.12% | 1.136787 | 779/1512 | 51.52% | 1.091217 |
| Centred share 0.5; slope 0.1 | 596/1116 | 53.41% | 1.137309 | 774/1512 | 51.19% | 1.091416 |
| Centred share 0.75; slope 0.1 | 589/1116 | 52.78% | 1.137953 | 778/1512 | 51.46% | 1.091674 |
| Centred share 1; slope 0.1 | 579/1116 | 51.88% | 1.138694 | 777/1512 | 51.39% | 1.092016 |
| MAD shrink 0.1; slope 0.1 | 613/1116 | 54.93% | 1.136353 | 803/1512 | 53.11% | 1.091181 |
| MAD shrink 0.25; slope 0.1 | 614/1116 | 55.02% | 1.136346 | 796/1512 | 52.65% | 1.091335 |
| MAD shrink 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136360 | 801/1512 | 52.98% | 1.091516 |
| MAD shrink 1; slope 0.1 | 609/1116 | 54.57% | 1.136404 | 791/1512 | 52.31% | 1.091725 |
| MAD shrink 2; slope 0.1 | 603/1116 | 54.03% | 1.136485 | 791/1512 | 52.31% | 1.091916 |
| MAD cap 0.01; slope 0.1 | 608/1116 | 54.48% | 1.137348 | 777/1512 | 51.39% | 1.092839 |
| MAD cap 0.025; slope 0.1 | 605/1116 | 54.21% | 1.137227 | 777/1512 | 51.39% | 1.092733 |
| MAD cap 0.05; slope 0.1 | 595/1116 | 53.32% | 1.137069 | 777/1512 | 51.39% | 1.092597 |
| MAD cap 0.1; slope 0.1 | 591/1116 | 52.96% | 1.136859 | 777/1512 | 51.39% | 1.092394 |
| MAD cap 0.25; slope 0.1 | 606/1116 | 54.30% | 1.136609 | 792/1512 | 52.38% | 1.091454 |
| MAD cap 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| linear; scale 10; mix 0.5; slope 0.125 | 587/1116 | 52.60% | 1.136956 | 805/1512 | 53.24% | 1.093672 |
| linear; scale 10; mix 0.75; slope 0.125 | 584/1116 | 52.33% | 1.138785 | 805/1512 | 53.24% | 1.095739 |
| linear; scale 10; mix 1; slope 0.125 | 576/1116 | 51.61% | 1.142437 | 806/1512 | 53.31% | 1.099450 |
| linear; scale 20; mix 0.5; slope 0.125 | 586/1116 | 52.51% | 1.136115 | 803/1512 | 53.11% | 1.093548 |
| linear; scale 20; mix 0.75; slope 0.125 | 593/1116 | 53.14% | 1.137227 | 805/1512 | 53.24% | 1.095080 |
| linear; scale 20; mix 1; slope 0.125 | 584/1116 | 52.33% | 1.139562 | 806/1512 | 53.31% | 1.097699 |
| linear; scale 40; mix 0.5; slope 0.125 | 602/1116 | 53.94% | 1.136459 | 805/1512 | 53.24% | 1.091265 |
| linear; scale 40; mix 0.75; slope 0.125 | 603/1116 | 54.03% | 1.137517 | 805/1512 | 53.24% | 1.091533 |
| linear; scale 40; mix 1; slope 0.125 | 593/1116 | 53.14% | 1.139027 | 771/1512 | 50.99% | 1.092146 |
| linear; scale 80; mix 0.5; slope 0.125 | 614/1116 | 55.02% | 1.136238 | 799/1512 | 52.84% | 1.091548 |
| linear; scale 80; mix 0.75; slope 0.125 | 602/1116 | 53.94% | 1.136377 | 803/1512 | 53.11% | 1.091152 |
| linear; scale 80; mix 1; slope 0.125 | 597/1116 | 53.49% | 1.136612 | 801/1512 | 52.98% | 1.090857 |
| squared-linear; scale 10; mix 0.5; slope 0.125 | 583/1116 | 52.24% | 1.138970 | 788/1512 | 52.12% | 1.095313 |
| squared-linear; scale 10; mix 0.75; slope 0.125 | 570/1116 | 51.08% | 1.141702 | 785/1512 | 51.92% | 1.099965 |
| squared-linear; scale 10; mix 1; slope 0.125 | 568/1116 | 50.90% | 1.145840 | 786/1512 | 51.98% | 1.107787 |
| squared-linear; scale 20; mix 0.5; slope 0.125 | 587/1116 | 52.60% | 1.136938 | 805/1512 | 53.24% | 1.093672 |
| squared-linear; scale 20; mix 0.75; slope 0.125 | 583/1116 | 52.24% | 1.138744 | 805/1512 | 53.24% | 1.095739 |
| squared-linear; scale 20; mix 1; slope 0.125 | 576/1116 | 51.61% | 1.142142 | 806/1512 | 53.31% | 1.099450 |
| squared-linear; scale 40; mix 0.5; slope 0.125 | 592/1116 | 53.05% | 1.136547 | 804/1512 | 53.17% | 1.091626 |
| squared-linear; scale 40; mix 0.75; slope 0.125 | 582/1116 | 52.15% | 1.138056 | 804/1512 | 53.17% | 1.092169 |
| squared-linear; scale 40; mix 1; slope 0.125 | 578/1116 | 51.79% | 1.140812 | 773/1512 | 51.12% | 1.093248 |
| squared-linear; scale 80; mix 0.5; slope 0.125 | 601/1116 | 53.85% | 1.136306 | 798/1512 | 52.78% | 1.091330 |
| squared-linear; scale 80; mix 0.75; slope 0.125 | 594/1116 | 53.23% | 1.136712 | 805/1512 | 53.24% | 1.090920 |
| squared-linear; scale 80; mix 1; slope 0.125 | 585/1116 | 52.42% | 1.137232 | 803/1512 | 53.11% | 1.090697 |
| inverse-age; scale 10; mix 0.5; slope 0.125 | 613/1116 | 54.93% | 1.135826 | 798/1512 | 52.78% | 1.091346 |
| inverse-age; scale 10; mix 0.75; slope 0.125 | 600/1116 | 53.76% | 1.135924 | 804/1512 | 53.17% | 1.090927 |
| inverse-age; scale 10; mix 1; slope 0.125 | 594/1116 | 53.23% | 1.136088 | 806/1512 | 53.31% | 1.090672 |
| inverse-age; scale 20; mix 0.5; slope 0.125 | 615/1116 | 55.11% | 1.136052 | 799/1512 | 52.84% | 1.091542 |
| inverse-age; scale 20; mix 0.75; slope 0.125 | 603/1116 | 54.03% | 1.136138 | 806/1512 | 53.31% | 1.091153 |
| inverse-age; scale 20; mix 1; slope 0.125 | 598/1116 | 53.58% | 1.136308 | 806/1512 | 53.31% | 1.090882 |
| inverse-age; scale 40; mix 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136304 | 798/1512 | 52.78% | 1.091543 |
| inverse-age; scale 40; mix 0.75; slope 0.125 | 613/1116 | 54.93% | 1.136360 | 804/1512 | 53.17% | 1.091129 |
| inverse-age; scale 40; mix 1; slope 0.125 | 600/1116 | 53.76% | 1.136548 | 804/1512 | 53.17% | 1.090796 |
| inverse-age; scale 80; mix 0.5; slope 0.125 | 609/1116 | 54.57% | 1.135944 | 788/1512 | 52.12% | 1.092316 |
| inverse-age; scale 80; mix 0.75; slope 0.125 | 611/1116 | 54.75% | 1.135693 | 788/1512 | 52.12% | 1.092289 |
| inverse-age; scale 80; mix 1; slope 0.125 | 609/1116 | 54.57% | 1.135522 | 788/1512 | 52.12% | 1.092273 |
| Gaussian; scale 10; mix 0.5; slope 0.125 | 584/1116 | 52.33% | 1.136776 | 800/1512 | 52.91% | 1.091652 |
| Gaussian; scale 10; mix 0.75; slope 0.125 | 580/1116 | 51.97% | 1.138597 | 804/1512 | 53.17% | 1.092322 |
| Gaussian; scale 10; mix 1; slope 0.125 | 573/1116 | 51.34% | 1.141825 | 774/1512 | 51.19% | 1.093652 |
| Gaussian; scale 20; mix 0.5; slope 0.125 | 597/1116 | 53.49% | 1.136255 | 797/1512 | 52.71% | 1.091072 |
| Gaussian; scale 20; mix 0.75; slope 0.125 | 590/1116 | 52.87% | 1.136971 | 802/1512 | 53.04% | 1.090896 |
| Gaussian; scale 20; mix 1; slope 0.125 | 580/1116 | 51.97% | 1.137962 | 802/1512 | 53.04% | 1.090974 |
| Gaussian; scale 40; mix 0.5; slope 0.125 | 613/1116 | 54.93% | 1.136255 | 789/1512 | 52.18% | 1.092321 |
| Gaussian; scale 40; mix 0.75; slope 0.125 | 603/1116 | 54.03% | 1.136267 | 787/1512 | 52.05% | 1.092312 |
| Gaussian; scale 40; mix 1; slope 0.125 | 598/1116 | 53.58% | 1.136296 | 785/1512 | 51.92% | 1.092334 |
| Gaussian; scale 80; mix 0.5; slope 0.125 | 607/1116 | 54.39% | 1.136878 | 788/1512 | 52.12% | 1.092375 |
| Gaussian; scale 80; mix 0.75; slope 0.125 | 607/1116 | 54.39% | 1.136932 | 788/1512 | 52.12% | 1.092375 |
| Gaussian; scale 80; mix 1; slope 0.125 | 607/1116 | 54.39% | 1.136985 | 788/1512 | 52.12% | 1.092386 |
| Window 20 sessions; mix 0.5; slope 0.125 | 577/1116 | 51.70% | 1.136713 | 803/1512 | 53.11% | 1.091514 |
| Window 20 sessions; mix 0.75; slope 0.125 | 590/1116 | 52.87% | 1.138544 | 804/1512 | 53.17% | 1.092087 |
| Window 20 sessions; mix 1; slope 0.125 | 584/1116 | 52.33% | 1.141936 | 774/1512 | 51.19% | 1.093262 |
| Window 30 sessions; mix 0.5; slope 0.125 | 589/1116 | 52.78% | 1.136720 | 787/1512 | 52.05% | 1.091028 |
| Window 30 sessions; mix 0.75; slope 0.125 | 577/1116 | 51.70% | 1.137924 | 785/1512 | 51.92% | 1.091462 |
| Window 30 sessions; mix 1; slope 0.125 | 576/1116 | 51.61% | 1.140094 | 768/1512 | 50.79% | 1.092479 |
| Window 40 sessions; mix 0.5; slope 0.125 | 596/1116 | 53.41% | 1.136336 | 799/1512 | 52.84% | 1.091815 |
| Window 40 sessions; mix 0.75; slope 0.125 | 591/1116 | 52.96% | 1.136874 | 805/1512 | 53.24% | 1.091884 |
| Window 40 sessions; mix 1; slope 0.125 | 582/1116 | 52.15% | 1.138044 | 805/1512 | 53.24% | 1.092148 |
| Window 50 sessions; mix 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136351 | 800/1512 | 52.91% | 1.091536 |
| Window 50 sessions; mix 0.75; slope 0.125 | 598/1116 | 53.58% | 1.136671 | 805/1512 | 53.24% | 1.091234 |
| Window 50 sessions; mix 1; slope 0.125 | 592/1116 | 53.05% | 1.137094 | 802/1512 | 53.04% | 1.091114 |
| Weight floor 0.25; mix 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136284 | 798/1512 | 52.78% | 1.091543 |
| Weight floor 0.25; mix 0.75; slope 0.125 | 613/1116 | 54.93% | 1.136331 | 804/1512 | 53.17% | 1.091144 |
| Weight floor 0.25; mix 1; slope 0.125 | 600/1116 | 53.76% | 1.136510 | 804/1512 | 53.17% | 1.090847 |
| Weight floor 0.5; mix 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136244 | 798/1512 | 52.78% | 1.091543 |
| Weight floor 0.5; mix 0.75; slope 0.125 | 614/1116 | 55.02% | 1.136143 | 804/1512 | 53.17% | 1.091129 |
| Weight floor 0.5; mix 1; slope 0.125 | 601/1116 | 53.85% | 1.136122 | 804/1512 | 53.17% | 1.090796 |
| Weight floor 0.75; mix 0.5; slope 0.125 | 607/1116 | 54.39% | 1.136601 | 788/1512 | 52.12% | 1.092318 |
| Weight floor 0.75; mix 0.75; slope 0.125 | 607/1116 | 54.39% | 1.136530 | 788/1512 | 52.12% | 1.092291 |
| Weight floor 0.75; mix 1; slope 0.125 | 607/1116 | 54.39% | 1.136475 | 788/1512 | 52.12% | 1.092263 |
| Weight floor 1; mix 0.5; slope 0.125 | 608/1116 | 54.48% | 1.136771 | 788/1512 | 52.12% | 1.092376 |
| Weight floor 1; mix 0.75; slope 0.125 | 608/1116 | 54.48% | 1.136771 | 788/1512 | 52.12% | 1.092376 |
| Weight floor 1; mix 1; slope 0.125 | 608/1116 | 54.48% | 1.136771 | 788/1512 | 52.12% | 1.092376 |
| Mean share 0; weighted mix 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136284 | 798/1512 | 52.78% | 1.091543 |
| Mean share 0; weighted mix 0.75; slope 0.125 | 613/1116 | 54.93% | 1.136331 | 804/1512 | 53.17% | 1.091144 |
| Mean share 0; weighted mix 1; slope 0.125 | 600/1116 | 53.76% | 1.136510 | 804/1512 | 53.17% | 1.090847 |
| Mean share 0.1; weighted mix 0.5; slope 0.125 | 615/1116 | 55.11% | 1.136293 | 794/1512 | 52.51% | 1.091504 |
| Mean share 0.1; weighted mix 0.75; slope 0.125 | 610/1116 | 54.66% | 1.136273 | 800/1512 | 52.91% | 1.091102 |
| Mean share 0.1; weighted mix 1; slope 0.125 | 605/1116 | 54.21% | 1.136417 | 802/1512 | 53.04% | 1.090789 |
| Mean share 0.25; weighted mix 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136334 | 793/1512 | 52.45% | 1.091453 |
| Mean share 0.25; weighted mix 0.75; slope 0.125 | 614/1116 | 55.02% | 1.136315 | 800/1512 | 52.91% | 1.091058 |
| Mean share 0.25; weighted mix 1; slope 0.125 | 604/1116 | 54.12% | 1.136391 | 805/1512 | 53.24% | 1.090741 |
| Mean share 0.5; weighted mix 0.5; slope 0.125 | 613/1116 | 54.93% | 1.136451 | 793/1512 | 52.45% | 1.091394 |
| Mean share 0.5; weighted mix 0.75; slope 0.125 | 612/1116 | 54.84% | 1.136549 | 799/1512 | 52.84% | 1.091023 |
| Mean share 0.5; weighted mix 1; slope 0.125 | 607/1116 | 54.39% | 1.136705 | 799/1512 | 52.84% | 1.090771 |
| Mean share 0.75; weighted mix 0.5; slope 0.125 | 616/1116 | 55.20% | 1.136705 | 788/1512 | 52.12% | 1.091353 |
| Mean share 0.75; weighted mix 0.75; slope 0.125 | 611/1116 | 54.75% | 1.137013 | 793/1512 | 52.45% | 1.091072 |
| Mean share 0.75; weighted mix 1; slope 0.125 | 606/1116 | 54.30% | 1.137424 | 790/1512 | 52.25% | 1.090932 |
| Mean share 1; weighted mix 0.5; slope 0.125 | 611/1116 | 54.75% | 1.137032 | 787/1512 | 52.05% | 1.091349 |
| Mean share 1; weighted mix 0.75; slope 0.125 | 592/1116 | 53.05% | 1.137633 | 787/1512 | 52.05% | 1.091184 |
| Mean share 1; weighted mix 1; slope 0.125 | 593/1116 | 53.14% | 1.138528 | 793/1512 | 52.45% | 1.091138 |
| Stock quantile 0.35; mix 0.5; slope 0.125 | 528/1116 | 47.31% | 1.147942 | 781/1512 | 51.65% | 1.091811 |
| Stock quantile 0.35; mix 0.75; slope 0.125 | 511/1116 | 45.79% | 1.158798 | 758/1512 | 50.13% | 1.094312 |
| Stock quantile 0.35; mix 1; slope 0.125 | 513/1116 | 45.97% | 1.173342 | 752/1512 | 49.74% | 1.099036 |
| Stock quantile 0.4; mix 0.5; slope 0.125 | 561/1116 | 50.27% | 1.141525 | 792/1512 | 52.38% | 1.090726 |
| Stock quantile 0.4; mix 0.75; slope 0.125 | 550/1116 | 49.28% | 1.145868 | 773/1512 | 51.12% | 1.091523 |
| Stock quantile 0.4; mix 1; slope 0.125 | 517/1116 | 46.33% | 1.151971 | 757/1512 | 50.07% | 1.093290 |
| Stock quantile 0.45; mix 0.5; slope 0.125 | 587/1116 | 52.60% | 1.138314 | 796/1512 | 52.65% | 1.090451 |
| Stock quantile 0.45; mix 0.75; slope 0.125 | 575/1116 | 51.52% | 1.139490 | 793/1512 | 52.45% | 1.090018 |
| Stock quantile 0.45; mix 1; slope 0.125 | 567/1116 | 50.81% | 1.140875 | 791/1512 | 52.31% | 1.090126 |
| Stock quantile 0.475; mix 0.5; slope 0.125 | 603/1116 | 54.03% | 1.137332 | 799/1512 | 52.84% | 1.091081 |
| Stock quantile 0.475; mix 0.75; slope 0.125 | 585/1116 | 52.42% | 1.137743 | 806/1512 | 53.31% | 1.090573 |
| Stock quantile 0.475; mix 1; slope 0.125 | 580/1116 | 51.97% | 1.138240 | 802/1512 | 53.04% | 1.090242 |
| Stock quantile 0.49; mix 0.5; slope 0.125 | 608/1116 | 54.48% | 1.136541 | 798/1512 | 52.78% | 1.090955 |
| Stock quantile 0.49; mix 0.75; slope 0.125 | 597/1116 | 53.49% | 1.136653 | 805/1512 | 53.24% | 1.090331 |
| Stock quantile 0.49; mix 1; slope 0.125 | 594/1116 | 53.23% | 1.136868 | 805/1512 | 53.24% | 1.089842 |
| Stock quantile 0.51; mix 0.5; slope 0.125 | 614/1116 | 55.02% | 1.135771 | 789/1512 | 52.18% | 1.092367 |
| Stock quantile 0.51; mix 0.75; slope 0.125 | 614/1116 | 55.02% | 1.135766 | 787/1512 | 52.05% | 1.092363 |
| Stock quantile 0.51; mix 1; slope 0.125 | 601/1116 | 53.85% | 1.135844 | 785/1512 | 51.92% | 1.092371 |
| Stock quantile 0.525; mix 0.5; slope 0.125 | 615/1116 | 55.11% | 1.135346 | 789/1512 | 52.18% | 1.092516 |
| Stock quantile 0.525; mix 0.75; slope 0.125 | 612/1116 | 54.84% | 1.135148 | 787/1512 | 52.05% | 1.092587 |
| Stock quantile 0.525; mix 1; slope 0.125 | 606/1116 | 54.30% | 1.135001 | 785/1512 | 51.92% | 1.092670 |
| Stock quantile 0.55; mix 0.5; slope 0.125 | 601/1116 | 53.85% | 1.135188 | 777/1512 | 51.39% | 1.093234 |
| Stock quantile 0.55; mix 0.75; slope 0.125 | 607/1116 | 54.39% | 1.135025 | 771/1512 | 50.99% | 1.093794 |
| Stock quantile 0.55; mix 1; slope 0.125 | 601/1116 | 53.85% | 1.135231 | 777/1512 | 51.39% | 1.094526 |
| Stock quantile 0.6; mix 0.5; slope 0.125 | 600/1116 | 53.76% | 1.136539 | 777/1512 | 51.39% | 1.095172 |
| Stock quantile 0.6; mix 0.75; slope 0.125 | 605/1116 | 54.21% | 1.137973 | 778/1512 | 51.46% | 1.097090 |
| Stock quantile 0.6; mix 1; slope 0.125 | 605/1116 | 54.21% | 1.140460 | 777/1512 | 51.39% | 1.099369 |
| Stock quantile 0.65; mix 0.5; slope 0.125 | 607/1116 | 54.39% | 1.139052 | 775/1512 | 51.26% | 1.098068 |
| Stock quantile 0.65; mix 0.75; slope 0.125 | 605/1116 | 54.21% | 1.144325 | 777/1512 | 51.39% | 1.102471 |
| Stock quantile 0.65; mix 1; slope 0.125 | 604/1116 | 54.12% | 1.152337 | 777/1512 | 51.39% | 1.107722 |
| Global quantile 0.4; global share 0.35; slope 0.125 | 577/1116 | 51.70% | 1.139531 | 780/1512 | 51.59% | 1.090578 |
| Global quantile 0.4; global share 0.425; slope 0.125 | 569/1116 | 50.99% | 1.140402 | 782/1512 | 51.72% | 1.090612 |
| Global quantile 0.4; global share 0.5; slope 0.125 | 541/1116 | 48.48% | 1.141762 | 780/1512 | 51.59% | 1.090753 |
| Global quantile 0.4; global share 0.575; slope 0.125 | 532/1116 | 47.67% | 1.143428 | 780/1512 | 51.59% | 1.090982 |
| Global quantile 0.4; global share 0.65; slope 0.125 | 522/1116 | 46.77% | 1.145438 | 780/1512 | 51.59% | 1.091302 |
| Global quantile 0.45; global share 0.35; slope 0.125 | 593/1116 | 53.14% | 1.137581 | 803/1512 | 53.11% | 1.090930 |
| Global quantile 0.45; global share 0.425; slope 0.125 | 592/1116 | 53.05% | 1.137505 | 803/1512 | 53.11% | 1.090766 |
| Global quantile 0.45; global share 0.5; slope 0.125 | 593/1116 | 53.14% | 1.137529 | 806/1512 | 53.31% | 1.090708 |
| Global quantile 0.45; global share 0.575; slope 0.125 | 574/1116 | 51.43% | 1.137841 | 806/1512 | 53.31% | 1.090784 |
| Global quantile 0.45; global share 0.65; slope 0.125 | 572/1116 | 51.25% | 1.138345 | 786/1512 | 51.98% | 1.091026 |
| Global quantile 0.475; global share 0.35; slope 0.125 | 607/1116 | 54.39% | 1.137085 | 807/1512 | 53.37% | 1.091086 |
| Global quantile 0.475; global share 0.425; slope 0.125 | 609/1116 | 54.57% | 1.136829 | 804/1512 | 53.17% | 1.090926 |
| Global quantile 0.475; global share 0.5; slope 0.125 | 606/1116 | 54.30% | 1.136686 | 806/1512 | 53.31% | 1.090853 |
| Global quantile 0.475; global share 0.575; slope 0.125 | 605/1116 | 54.21% | 1.136605 | 793/1512 | 52.45% | 1.090918 |
| Global quantile 0.475; global share 0.65; slope 0.125 | 597/1116 | 53.49% | 1.136670 | 788/1512 | 52.12% | 1.091140 |
| Global quantile 0.49; global share 0.35; slope 0.125 | 610/1116 | 54.66% | 1.136953 | 806/1512 | 53.31% | 1.091231 |
| Global quantile 0.49; global share 0.425; slope 0.125 | 612/1116 | 54.84% | 1.136594 | 803/1512 | 53.11% | 1.091084 |
| Global quantile 0.49; global share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136394 | 806/1512 | 53.31% | 1.091008 |
| Global quantile 0.49; global share 0.575; slope 0.125 | 609/1116 | 54.57% | 1.136238 | 791/1512 | 52.31% | 1.091088 |
| Global quantile 0.49; global share 0.65; slope 0.125 | 612/1116 | 54.84% | 1.136211 | 774/1512 | 51.19% | 1.091279 |
| Global quantile 0.51; global share 0.35; slope 0.125 | 611/1116 | 54.75% | 1.136884 | 806/1512 | 53.31% | 1.091377 |
| Global quantile 0.51; global share 0.425; slope 0.125 | 612/1116 | 54.84% | 1.136464 | 806/1512 | 53.31% | 1.091265 |
| Global quantile 0.51; global share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136091 | 804/1512 | 53.17% | 1.091214 |
| Global quantile 0.51; global share 0.575; slope 0.125 | 613/1116 | 54.93% | 1.135840 | 778/1512 | 51.46% | 1.091310 |
| Global quantile 0.51; global share 0.65; slope 0.125 | 612/1116 | 54.84% | 1.135724 | 778/1512 | 51.46% | 1.091481 |
| Global quantile 0.525; global share 0.35; slope 0.125 | 610/1116 | 54.66% | 1.136942 | 805/1512 | 53.24% | 1.091432 |
| Global quantile 0.525; global share 0.425; slope 0.125 | 611/1116 | 54.75% | 1.136513 | 806/1512 | 53.31% | 1.091332 |
| Global quantile 0.525; global share 0.5; slope 0.125 | 608/1116 | 54.48% | 1.136115 | 799/1512 | 52.84% | 1.091298 |
| Global quantile 0.525; global share 0.575; slope 0.125 | 607/1116 | 54.39% | 1.135749 | 785/1512 | 51.92% | 1.091395 |
| Global quantile 0.525; global share 0.65; slope 0.125 | 604/1116 | 54.12% | 1.135496 | 781/1512 | 51.65% | 1.091571 |
| Global quantile 0.55; global share 0.35; slope 0.125 | 605/1116 | 54.21% | 1.136870 | 803/1512 | 53.11% | 1.091792 |
| Global quantile 0.55; global share 0.425; slope 0.125 | 604/1116 | 54.12% | 1.136406 | 805/1512 | 53.24% | 1.091769 |
| Global quantile 0.55; global share 0.5; slope 0.125 | 598/1116 | 53.58% | 1.135972 | 782/1512 | 51.72% | 1.091888 |
| Global quantile 0.55; global share 0.575; slope 0.125 | 602/1116 | 53.94% | 1.135566 | 779/1512 | 51.52% | 1.092063 |
| Global quantile 0.55; global share 0.65; slope 0.125 | 612/1116 | 54.84% | 1.135192 | 776/1512 | 51.32% | 1.092266 |
| Global quantile 0.6; global share 0.35; slope 0.125 | 600/1116 | 53.76% | 1.137085 | 805/1512 | 53.24% | 1.092832 |
| Global quantile 0.6; global share 0.425; slope 0.125 | 599/1116 | 53.67% | 1.136653 | 787/1512 | 52.05% | 1.093173 |
| Global quantile 0.6; global share 0.5; slope 0.125 | 603/1116 | 54.03% | 1.136253 | 782/1512 | 51.72% | 1.093598 |
| Global quantile 0.6; global share 0.575; slope 0.125 | 611/1116 | 54.75% | 1.135933 | 779/1512 | 51.52% | 1.094071 |
| Global quantile 0.6; global share 0.65; slope 0.125 | 608/1116 | 54.48% | 1.135674 | 778/1512 | 51.46% | 1.094652 |
| Global half 10; share 0.1; slope 0.125 | 610/1116 | 54.66% | 1.136296 | 806/1512 | 53.31% | 1.090864 |
| Global half 10; share 0.25; slope 0.125 | 612/1116 | 54.84% | 1.136277 | 800/1512 | 52.91% | 1.090631 |
| Global half 10; share 0.5; slope 0.125 | 610/1116 | 54.66% | 1.136273 | 781/1512 | 51.65% | 1.090747 |
| Global half 10; share 0.75; slope 0.125 | 607/1116 | 54.39% | 1.136356 | 780/1512 | 51.59% | 1.091171 |
| Global half 10; share 1; slope 0.125 | 586/1116 | 52.51% | 1.136569 | 785/1512 | 51.92% | 1.092039 |
| Global half 20; share 0.1; slope 0.125 | 609/1116 | 54.57% | 1.136275 | 802/1512 | 53.04% | 1.091079 |
| Global half 20; share 0.25; slope 0.125 | 611/1116 | 54.75% | 1.136197 | 806/1512 | 53.31% | 1.090996 |
| Global half 20; share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136066 | 804/1512 | 53.17% | 1.090879 |
| Global half 20; share 0.75; slope 0.125 | 608/1116 | 54.48% | 1.135961 | 807/1512 | 53.37% | 1.090776 |
| Global half 20; share 1; slope 0.125 | 608/1116 | 54.48% | 1.135881 | 805/1512 | 53.24% | 1.090701 |
| Global half 40; share 0.1; slope 0.125 | 613/1116 | 54.93% | 1.136313 | 802/1512 | 53.04% | 1.091094 |
| Global half 40; share 0.25; slope 0.125 | 612/1116 | 54.84% | 1.136287 | 806/1512 | 53.31% | 1.091027 |
| Global half 40; share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136243 | 804/1512 | 53.17% | 1.090932 |
| Global half 40; share 0.75; slope 0.125 | 612/1116 | 54.84% | 1.136199 | 806/1512 | 53.31% | 1.090847 |
| Global half 40; share 1; slope 0.125 | 612/1116 | 54.84% | 1.136156 | 808/1512 | 53.44% | 1.090771 |
| Global half 80; share 0.1; slope 0.125 | 613/1116 | 54.93% | 1.136313 | 803/1512 | 53.11% | 1.091119 |
| Global half 80; share 0.25; slope 0.125 | 612/1116 | 54.84% | 1.136287 | 802/1512 | 53.04% | 1.091080 |
| Global half 80; share 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136243 | 806/1512 | 53.31% | 1.091025 |
| Global half 80; share 0.75; slope 0.125 | 612/1116 | 54.84% | 1.136199 | 804/1512 | 53.17% | 1.090975 |
| Global half 80; share 1; slope 0.125 | 612/1116 | 54.84% | 1.136156 | 804/1512 | 53.17% | 1.090929 |
| Centred share 0.25; slope 0.125 | 600/1116 | 53.76% | 1.136700 | 784/1512 | 51.85% | 1.091314 |
| Centred share 0.5; slope 0.125 | 599/1116 | 53.67% | 1.137245 | 772/1512 | 51.06% | 1.091518 |
| Centred share 0.75; slope 0.125 | 588/1116 | 52.69% | 1.137898 | 779/1512 | 51.52% | 1.091792 |
| Centred share 1; slope 0.125 | 582/1116 | 52.15% | 1.138641 | 776/1512 | 51.32% | 1.092130 |
| MAD shrink 0.1; slope 0.125 | 613/1116 | 54.93% | 1.136273 | 805/1512 | 53.24% | 1.091284 |
| MAD shrink 0.25; slope 0.125 | 610/1116 | 54.66% | 1.136267 | 796/1512 | 52.65% | 1.091442 |
| MAD shrink 0.5; slope 0.125 | 611/1116 | 54.75% | 1.136283 | 799/1512 | 52.84% | 1.091628 |
| MAD shrink 1; slope 0.125 | 607/1116 | 54.39% | 1.136343 | 790/1512 | 52.25% | 1.091839 |
| MAD shrink 2; slope 0.125 | 604/1116 | 54.12% | 1.136440 | 789/1512 | 52.18% | 1.092032 |
| MAD cap 0.01; slope 0.125 | 603/1116 | 54.03% | 1.137276 | 774/1512 | 51.19% | 1.092988 |
| MAD cap 0.025; slope 0.125 | 604/1116 | 54.12% | 1.137184 | 774/1512 | 51.19% | 1.092884 |
| MAD cap 0.05; slope 0.125 | 596/1116 | 53.41% | 1.137026 | 774/1512 | 51.19% | 1.092744 |
| MAD cap 0.1; slope 0.125 | 590/1116 | 52.87% | 1.136834 | 778/1512 | 51.46% | 1.092515 |
| MAD cap 0.25; slope 0.125 | 608/1116 | 54.48% | 1.136523 | 785/1512 | 51.92% | 1.091561 |
| MAD cap 0.5; slope 0.125 | 613/1116 | 54.93% | 1.136331 | 804/1512 | 53.17% | 1.091144 |
| stock volatility boost 1.25; expert share 0.25; slope 0.075 | 609/1116 | 54.57% | 1.136492 | 800/1512 | 52.91% | 1.091088 |
| stock volatility boost 1.25; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136499 | 790/1512 | 52.25% | 1.091214 |
| stock volatility boost 1.25; expert share 0.75; slope 0.075 | 604/1116 | 54.12% | 1.136507 | 793/1512 | 52.45% | 1.091344 |
| stock volatility boost 1.25; expert share 1; slope 0.075 | 601/1116 | 53.85% | 1.136515 | 793/1512 | 52.45% | 1.091474 |
| stock volatility boost 1.5; expert share 0.25; slope 0.075 | 609/1116 | 54.57% | 1.136400 | 799/1512 | 52.84% | 1.091060 |
| stock volatility boost 1.5; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136321 | 789/1512 | 52.18% | 1.091174 |
| stock volatility boost 1.5; expert share 0.75; slope 0.075 | 605/1116 | 54.21% | 1.136242 | 792/1512 | 52.38% | 1.091320 |
| stock volatility boost 1.5; expert share 1; slope 0.075 | 603/1116 | 54.03% | 1.136163 | 794/1512 | 52.51% | 1.091478 |
| stock volatility boost 2; expert share 0.25; slope 0.075 | 609/1116 | 54.57% | 1.136190 | 800/1512 | 52.91% | 1.091012 |
| stock volatility boost 2; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.135916 | 795/1512 | 52.58% | 1.091087 |
| stock volatility boost 2; expert share 0.75; slope 0.075 | 606/1116 | 54.30% | 1.135669 | 794/1512 | 52.51% | 1.091194 |
| stock volatility boost 2; expert share 1; slope 0.075 | 603/1116 | 54.03% | 1.135424 | 800/1512 | 52.91% | 1.091311 |
| stock volatility boost 3; expert share 0.25; slope 0.075 | 609/1116 | 54.57% | 1.136207 | 800/1512 | 52.91% | 1.091216 |
| stock volatility boost 3; expert share 0.5; slope 0.075 | 605/1116 | 54.21% | 1.135951 | 798/1512 | 52.78% | 1.091507 |
| stock volatility boost 3; expert share 0.75; slope 0.075 | 604/1116 | 54.12% | 1.135820 | 797/1512 | 52.71% | 1.091830 |
| stock volatility boost 3; expert share 1; slope 0.075 | 608/1116 | 54.48% | 1.135784 | 800/1512 | 52.91% | 1.092160 |
| stock volatility boost 5; expert share 0.25; slope 0.075 | 604/1116 | 54.12% | 1.136021 | 799/1512 | 52.84% | 1.091353 |
| stock volatility boost 5; expert share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.135776 | 799/1512 | 52.84% | 1.091796 |
| stock volatility boost 5; expert share 0.75; slope 0.075 | 607/1116 | 54.39% | 1.135684 | 794/1512 | 52.51% | 1.092269 |
| stock volatility boost 5; expert share 1; slope 0.075 | 597/1116 | 53.49% | 1.135849 | 789/1512 | 52.18% | 1.092785 |
| SPY regime boost 1.25; expert share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136282 | 793/1512 | 52.45% | 1.091257 |
| SPY regime boost 1.25; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136081 | 779/1512 | 51.52% | 1.091559 |
| SPY regime boost 1.25; expert share 0.75; slope 0.075 | 604/1116 | 54.12% | 1.135888 | 780/1512 | 51.59% | 1.091861 |
| SPY regime boost 1.25; expert share 1; slope 0.075 | 600/1116 | 53.76% | 1.135711 | 781/1512 | 51.65% | 1.092164 |
| SPY regime boost 1.5; expert share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136320 | 793/1512 | 52.45% | 1.091228 |
| SPY regime boost 1.5; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136157 | 779/1512 | 51.52% | 1.091503 |
| SPY regime boost 1.5; expert share 0.75; slope 0.075 | 604/1116 | 54.12% | 1.136002 | 780/1512 | 51.59% | 1.091783 |
| SPY regime boost 1.5; expert share 1; slope 0.075 | 600/1116 | 53.76% | 1.135863 | 781/1512 | 51.65% | 1.092072 |
| SPY regime boost 2; expert share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136221 | 793/1512 | 52.45% | 1.091233 |
| SPY regime boost 2; expert share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.135962 | 781/1512 | 51.65% | 1.091514 |
| SPY regime boost 2; expert share 0.75; slope 0.075 | 604/1116 | 54.12% | 1.135727 | 782/1512 | 51.72% | 1.091803 |
| SPY regime boost 2; expert share 1; slope 0.075 | 600/1116 | 53.76% | 1.135523 | 783/1512 | 51.79% | 1.092098 |
| SPY regime boost 3; expert share 0.25; slope 0.075 | 604/1116 | 54.12% | 1.136108 | 792/1512 | 52.38% | 1.091259 |
| SPY regime boost 3; expert share 0.5; slope 0.075 | 599/1116 | 53.67% | 1.135778 | 780/1512 | 51.59% | 1.091585 |
| SPY regime boost 3; expert share 0.75; slope 0.075 | 596/1116 | 53.41% | 1.135531 | 782/1512 | 51.72% | 1.091929 |
| SPY regime boost 3; expert share 1; slope 0.075 | 596/1116 | 53.41% | 1.135436 | 783/1512 | 51.79% | 1.092304 |
| SPY regime boost 5; expert share 0.25; slope 0.075 | 604/1116 | 54.12% | 1.135844 | 795/1512 | 52.58% | 1.091257 |
| SPY regime boost 5; expert share 0.5; slope 0.075 | 599/1116 | 53.67% | 1.135287 | 782/1512 | 51.72% | 1.091640 |
| SPY regime boost 5; expert share 0.75; slope 0.075 | 600/1116 | 53.76% | 1.134969 | 782/1512 | 51.72% | 1.092060 |
| SPY regime boost 5; expert share 1; slope 0.075 | 594/1116 | 53.23% | 1.134855 | 783/1512 | 51.79% | 1.092563 |
| weekday boost 1.25; expert share 0.25; slope 0.075 | 608/1116 | 54.48% | 1.136531 | 801/1512 | 52.98% | 1.090940 |
| weekday boost 1.25; expert share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136578 | 804/1512 | 53.17% | 1.090918 |
| weekday boost 1.25; expert share 0.75; slope 0.075 | 610/1116 | 54.66% | 1.136624 | 805/1512 | 53.24% | 1.090900 |
| weekday boost 1.25; expert share 1; slope 0.075 | 608/1116 | 54.48% | 1.136671 | 805/1512 | 53.24% | 1.090882 |
| weekday boost 1.5; expert share 0.25; slope 0.075 | 608/1116 | 54.48% | 1.136446 | 804/1512 | 53.17% | 1.090923 |
| weekday boost 1.5; expert share 0.5; slope 0.075 | 610/1116 | 54.66% | 1.136419 | 803/1512 | 53.11% | 1.090896 |
| weekday boost 1.5; expert share 0.75; slope 0.075 | 606/1116 | 54.30% | 1.136448 | 804/1512 | 53.17% | 1.090884 |
| weekday boost 1.5; expert share 1; slope 0.075 | 605/1116 | 54.21% | 1.136487 | 804/1512 | 53.17% | 1.090875 |
| weekday boost 2; expert share 0.25; slope 0.075 | 610/1116 | 54.66% | 1.136416 | 804/1512 | 53.17% | 1.090896 |
| weekday boost 2; expert share 0.5; slope 0.075 | 608/1116 | 54.48% | 1.136360 | 803/1512 | 53.11% | 1.090849 |
| weekday boost 2; expert share 0.75; slope 0.075 | 606/1116 | 54.30% | 1.136363 | 805/1512 | 53.24% | 1.090830 |
| weekday boost 2; expert share 1; slope 0.075 | 606/1116 | 54.30% | 1.136375 | 805/1512 | 53.24% | 1.090818 |
| weekday boost 3; expert share 0.25; slope 0.075 | 608/1116 | 54.48% | 1.136427 | 794/1512 | 52.51% | 1.090989 |
| weekday boost 3; expert share 0.5; slope 0.075 | 609/1116 | 54.57% | 1.136416 | 797/1512 | 52.71% | 1.091101 |
| weekday boost 3; expert share 0.75; slope 0.075 | 602/1116 | 53.94% | 1.136488 | 790/1512 | 52.25% | 1.091266 |
| weekday boost 3; expert share 1; slope 0.075 | 608/1116 | 54.48% | 1.136687 | 791/1512 | 52.31% | 1.091474 |
| weekday boost 5; expert share 0.25; slope 0.075 | 608/1116 | 54.48% | 1.136439 | 797/1512 | 52.71% | 1.091058 |
| weekday boost 5; expert share 0.5; slope 0.075 | 606/1116 | 54.30% | 1.136518 | 790/1512 | 52.25% | 1.091327 |
| weekday boost 5; expert share 0.75; slope 0.075 | 602/1116 | 53.94% | 1.136712 | 788/1512 | 52.12% | 1.091650 |
| weekday boost 5; expert share 1; slope 0.075 | 599/1116 | 53.67% | 1.137137 | 791/1512 | 52.31% | 1.092111 |
| stock volatility boost 1.25; expert share 0.25; slope 0.1 | 613/1116 | 54.93% | 1.136419 | 804/1512 | 53.17% | 1.091176 |
| stock volatility boost 1.25; expert share 0.5; slope 0.1 | 608/1116 | 54.48% | 1.136423 | 797/1512 | 52.71% | 1.091305 |
| stock volatility boost 1.25; expert share 0.75; slope 0.1 | 605/1116 | 54.21% | 1.136433 | 798/1512 | 52.78% | 1.091436 |
| stock volatility boost 1.25; expert share 1; slope 0.1 | 603/1116 | 54.03% | 1.136442 | 797/1512 | 52.71% | 1.091569 |
| stock volatility boost 1.5; expert share 0.25; slope 0.1 | 613/1116 | 54.93% | 1.136327 | 802/1512 | 53.04% | 1.091150 |
| stock volatility boost 1.5; expert share 0.5; slope 0.1 | 608/1116 | 54.48% | 1.136244 | 795/1512 | 52.58% | 1.091276 |
| stock volatility boost 1.5; expert share 0.75; slope 0.1 | 604/1116 | 54.12% | 1.136166 | 794/1512 | 52.51% | 1.091429 |
| stock volatility boost 1.5; expert share 1; slope 0.1 | 602/1116 | 53.94% | 1.136089 | 793/1512 | 52.45% | 1.091594 |
| stock volatility boost 2; expert share 0.25; slope 0.1 | 611/1116 | 54.75% | 1.136107 | 804/1512 | 53.17% | 1.091101 |
| stock volatility boost 2; expert share 0.5; slope 0.1 | 609/1116 | 54.57% | 1.135839 | 800/1512 | 52.91% | 1.091187 |
| stock volatility boost 2; expert share 0.75; slope 0.1 | 603/1116 | 54.03% | 1.135588 | 798/1512 | 52.78% | 1.091298 |
| stock volatility boost 2; expert share 1; slope 0.1 | 601/1116 | 53.85% | 1.135341 | 799/1512 | 52.84% | 1.091420 |
| stock volatility boost 3; expert share 0.25; slope 0.1 | 613/1116 | 54.93% | 1.136137 | 802/1512 | 53.04% | 1.091317 |
| stock volatility boost 3; expert share 0.5; slope 0.1 | 603/1116 | 54.03% | 1.135899 | 796/1512 | 52.65% | 1.091621 |
| stock volatility boost 3; expert share 0.75; slope 0.1 | 601/1116 | 53.85% | 1.135783 | 798/1512 | 52.78% | 1.091950 |
| stock volatility boost 3; expert share 1; slope 0.1 | 607/1116 | 54.39% | 1.135750 | 800/1512 | 52.91% | 1.092289 |
| stock volatility boost 5; expert share 0.25; slope 0.1 | 603/1116 | 54.03% | 1.135948 | 802/1512 | 53.04% | 1.091460 |
| stock volatility boost 5; expert share 0.5; slope 0.1 | 605/1116 | 54.21% | 1.135715 | 799/1512 | 52.84% | 1.091907 |
| stock volatility boost 5; expert share 0.75; slope 0.1 | 594/1116 | 53.23% | 1.135655 | 796/1512 | 52.65% | 1.092381 |
| stock volatility boost 5; expert share 1; slope 0.1 | 595/1116 | 53.32% | 1.135826 | 790/1512 | 52.25% | 1.092902 |
| SPY regime boost 1.25; expert share 0.25; slope 0.1 | 612/1116 | 54.84% | 1.136227 | 796/1512 | 52.65% | 1.091348 |
| SPY regime boost 1.25; expert share 0.5; slope 0.1 | 606/1116 | 54.30% | 1.136032 | 787/1512 | 52.05% | 1.091653 |
| SPY regime boost 1.25; expert share 0.75; slope 0.1 | 603/1116 | 54.03% | 1.135852 | 784/1512 | 51.85% | 1.091957 |
| SPY regime boost 1.25; expert share 1; slope 0.1 | 601/1116 | 53.85% | 1.135683 | 784/1512 | 51.85% | 1.092263 |
| SPY regime boost 1.5; expert share 0.25; slope 0.1 | 612/1116 | 54.84% | 1.136264 | 796/1512 | 52.65% | 1.091315 |
| SPY regime boost 1.5; expert share 0.5; slope 0.1 | 607/1116 | 54.39% | 1.136105 | 788/1512 | 52.12% | 1.091591 |
| SPY regime boost 1.5; expert share 0.75; slope 0.1 | 603/1116 | 54.03% | 1.135961 | 784/1512 | 51.85% | 1.091871 |
| SPY regime boost 1.5; expert share 1; slope 0.1 | 602/1116 | 53.94% | 1.135832 | 784/1512 | 51.85% | 1.092161 |
| SPY regime boost 2; expert share 0.25; slope 0.1 | 612/1116 | 54.84% | 1.136155 | 796/1512 | 52.65% | 1.091320 |
| SPY regime boost 2; expert share 0.5; slope 0.1 | 606/1116 | 54.30% | 1.135900 | 788/1512 | 52.12% | 1.091602 |
| SPY regime boost 2; expert share 0.75; slope 0.1 | 602/1116 | 53.94% | 1.135679 | 783/1512 | 51.79% | 1.091890 |
| SPY regime boost 2; expert share 1; slope 0.1 | 600/1116 | 53.76% | 1.135494 | 783/1512 | 51.79% | 1.092187 |
| SPY regime boost 3; expert share 0.25; slope 0.1 | 604/1116 | 54.12% | 1.136044 | 795/1512 | 52.58% | 1.091357 |
| SPY regime boost 3; expert share 0.5; slope 0.1 | 602/1116 | 53.94% | 1.135718 | 784/1512 | 51.85% | 1.091692 |
| SPY regime boost 3; expert share 0.75; slope 0.1 | 596/1116 | 53.41% | 1.135492 | 783/1512 | 51.79% | 1.092043 |
| SPY regime boost 3; expert share 1; slope 0.1 | 598/1116 | 53.58% | 1.135405 | 783/1512 | 51.79% | 1.092431 |
| SPY regime boost 5; expert share 0.25; slope 0.1 | 604/1116 | 54.12% | 1.135776 | 799/1512 | 52.84% | 1.091352 |
| SPY regime boost 5; expert share 0.5; slope 0.1 | 603/1116 | 54.03% | 1.135219 | 783/1512 | 51.79% | 1.091752 |
| SPY regime boost 5; expert share 0.75; slope 0.1 | 594/1116 | 53.23% | 1.134924 | 784/1512 | 51.85% | 1.092175 |
| SPY regime boost 5; expert share 1; slope 0.1 | 593/1116 | 53.14% | 1.134830 | 784/1512 | 51.85% | 1.092675 |
| weekday boost 1.25; expert share 0.25; slope 0.1 | 615/1116 | 55.11% | 1.136474 | 804/1512 | 53.17% | 1.091025 |
| weekday boost 1.25; expert share 0.5; slope 0.1 | 614/1116 | 55.02% | 1.136525 | 808/1512 | 53.44% | 1.091002 |
| weekday boost 1.25; expert share 0.75; slope 0.1 | 613/1116 | 54.93% | 1.136576 | 808/1512 | 53.44% | 1.090983 |
| weekday boost 1.25; expert share 1; slope 0.1 | 612/1116 | 54.84% | 1.136628 | 808/1512 | 53.44% | 1.090964 |
| weekday boost 1.5; expert share 0.25; slope 0.1 | 615/1116 | 55.11% | 1.136382 | 803/1512 | 53.11% | 1.091010 |
| weekday boost 1.5; expert share 0.5; slope 0.1 | 613/1116 | 54.93% | 1.136364 | 806/1512 | 53.31% | 1.090985 |
| weekday boost 1.5; expert share 0.75; slope 0.1 | 607/1116 | 54.39% | 1.136408 | 805/1512 | 53.24% | 1.090975 |
| weekday boost 1.5; expert share 1; slope 0.1 | 608/1116 | 54.48% | 1.136465 | 805/1512 | 53.24% | 1.090971 |
| weekday boost 2; expert share 0.25; slope 0.1 | 614/1116 | 55.02% | 1.136351 | 803/1512 | 53.11% | 1.090980 |
| weekday boost 2; expert share 0.5; slope 0.1 | 611/1116 | 54.75% | 1.136304 | 807/1512 | 53.37% | 1.090932 |
| weekday boost 2; expert share 0.75; slope 0.1 | 608/1116 | 54.48% | 1.136319 | 804/1512 | 53.17% | 1.090911 |
| weekday boost 2; expert share 1; slope 0.1 | 609/1116 | 54.57% | 1.136346 | 804/1512 | 53.17% | 1.090901 |
| weekday boost 3; expert share 0.25; slope 0.1 | 610/1116 | 54.66% | 1.136364 | 795/1512 | 52.58% | 1.091077 |
| weekday boost 3; expert share 0.5; slope 0.1 | 609/1116 | 54.57% | 1.136367 | 799/1512 | 52.84% | 1.091189 |
| weekday boost 3; expert share 0.75; slope 0.1 | 603/1116 | 54.03% | 1.136459 | 795/1512 | 52.58% | 1.091349 |
| weekday boost 3; expert share 1; slope 0.1 | 607/1116 | 54.39% | 1.136686 | 792/1512 | 52.38% | 1.091553 |
| weekday boost 5; expert share 0.25; slope 0.1 | 611/1116 | 54.75% | 1.136364 | 796/1512 | 52.65% | 1.091149 |
| weekday boost 5; expert share 0.5; slope 0.1 | 604/1116 | 54.12% | 1.136454 | 789/1512 | 52.18% | 1.091427 |
| weekday boost 5; expert share 0.75; slope 0.1 | 606/1116 | 54.30% | 1.136677 | 788/1512 | 52.12% | 1.091751 |
| weekday boost 5; expert share 1; slope 0.1 | 603/1116 | 54.03% | 1.137107 | 787/1512 | 52.05% | 1.092212 |
| stock volatility boost 1.25; expert share 0.25; slope 0.125 | 611/1116 | 54.75% | 1.136331 | 798/1512 | 52.78% | 1.091275 |
| stock volatility boost 1.25; expert share 0.5; slope 0.125 | 607/1116 | 54.39% | 1.136331 | 796/1512 | 52.65% | 1.091406 |
| stock volatility boost 1.25; expert share 0.75; slope 0.125 | 606/1116 | 54.30% | 1.136335 | 796/1512 | 52.65% | 1.091538 |
| stock volatility boost 1.25; expert share 1; slope 0.125 | 605/1116 | 54.21% | 1.136351 | 795/1512 | 52.58% | 1.091671 |
| stock volatility boost 1.5; expert share 0.25; slope 0.125 | 610/1116 | 54.66% | 1.136240 | 794/1512 | 52.51% | 1.091255 |
| stock volatility boost 1.5; expert share 0.5; slope 0.125 | 604/1116 | 54.12% | 1.136153 | 792/1512 | 52.38% | 1.091384 |
| stock volatility boost 1.5; expert share 0.75; slope 0.125 | 604/1116 | 54.12% | 1.136069 | 794/1512 | 52.51% | 1.091538 |
| stock volatility boost 1.5; expert share 1; slope 0.125 | 606/1116 | 54.30% | 1.135998 | 792/1512 | 52.38% | 1.091708 |
| stock volatility boost 2; expert share 0.25; slope 0.125 | 613/1116 | 54.93% | 1.136020 | 795/1512 | 52.58% | 1.091207 |
| stock volatility boost 2; expert share 0.5; slope 0.125 | 606/1116 | 54.30% | 1.135745 | 800/1512 | 52.91% | 1.091294 |
| stock volatility boost 2; expert share 0.75; slope 0.125 | 602/1116 | 53.94% | 1.135492 | 799/1512 | 52.84% | 1.091406 |
| stock volatility boost 2; expert share 1; slope 0.125 | 604/1116 | 54.12% | 1.135256 | 798/1512 | 52.78% | 1.091534 |
| stock volatility boost 3; expert share 0.25; slope 0.125 | 606/1116 | 54.30% | 1.136036 | 799/1512 | 52.84% | 1.091428 |
| stock volatility boost 3; expert share 0.5; slope 0.125 | 600/1116 | 53.76% | 1.135828 | 800/1512 | 52.91% | 1.091738 |
| stock volatility boost 3; expert share 0.75; slope 0.125 | 600/1116 | 53.76% | 1.135709 | 801/1512 | 52.98% | 1.092072 |
| stock volatility boost 3; expert share 1; slope 0.125 | 603/1116 | 54.03% | 1.135676 | 796/1512 | 52.65% | 1.092422 |
| stock volatility boost 5; expert share 0.25; slope 0.125 | 601/1116 | 53.85% | 1.135854 | 801/1512 | 52.98% | 1.091570 |
| stock volatility boost 5; expert share 0.5; slope 0.125 | 602/1116 | 53.94% | 1.135648 | 802/1512 | 53.04% | 1.092021 |
| stock volatility boost 5; expert share 0.75; slope 0.125 | 593/1116 | 53.14% | 1.135612 | 798/1512 | 52.78% | 1.092497 |
| stock volatility boost 5; expert share 1; slope 0.125 | 595/1116 | 53.32% | 1.135791 | 791/1512 | 52.31% | 1.093023 |
| SPY regime boost 1.25; expert share 0.25; slope 0.125 | 610/1116 | 54.66% | 1.136140 | 792/1512 | 52.38% | 1.091448 |
| SPY regime boost 1.25; expert share 0.5; slope 0.125 | 605/1116 | 54.21% | 1.135950 | 787/1512 | 52.05% | 1.091753 |
| SPY regime boost 1.25; expert share 0.75; slope 0.125 | 603/1116 | 54.03% | 1.135780 | 783/1512 | 51.79% | 1.092059 |
| SPY regime boost 1.25; expert share 1; slope 0.125 | 602/1116 | 53.94% | 1.135618 | 783/1512 | 51.79% | 1.092365 |
| SPY regime boost 1.5; expert share 0.25; slope 0.125 | 611/1116 | 54.75% | 1.136177 | 793/1512 | 52.45% | 1.091419 |
| SPY regime boost 1.5; expert share 0.5; slope 0.125 | 606/1116 | 54.30% | 1.136026 | 786/1512 | 51.98% | 1.091696 |
| SPY regime boost 1.5; expert share 0.75; slope 0.125 | 602/1116 | 53.94% | 1.135894 | 783/1512 | 51.79% | 1.091978 |
| SPY regime boost 1.5; expert share 1; slope 0.125 | 602/1116 | 53.94% | 1.135781 | 783/1512 | 51.79% | 1.092271 |
| SPY regime boost 2; expert share 0.25; slope 0.125 | 610/1116 | 54.66% | 1.136069 | 793/1512 | 52.45% | 1.091424 |
| SPY regime boost 2; expert share 0.5; slope 0.125 | 608/1116 | 54.48% | 1.135813 | 787/1512 | 52.05% | 1.091707 |
| SPY regime boost 2; expert share 0.75; slope 0.125 | 605/1116 | 54.21% | 1.135603 | 783/1512 | 51.79% | 1.091998 |
| SPY regime boost 2; expert share 1; slope 0.125 | 606/1116 | 54.30% | 1.135426 | 783/1512 | 51.79% | 1.092298 |
| SPY regime boost 3; expert share 0.25; slope 0.125 | 604/1116 | 54.12% | 1.135962 | 795/1512 | 52.58% | 1.091469 |
| SPY regime boost 3; expert share 0.5; slope 0.125 | 608/1116 | 54.48% | 1.135640 | 784/1512 | 51.85% | 1.091814 |
| SPY regime boost 3; expert share 0.75; slope 0.125 | 596/1116 | 53.41% | 1.135429 | 783/1512 | 51.79% | 1.092178 |
| SPY regime boost 3; expert share 1; slope 0.125 | 601/1116 | 53.85% | 1.135354 | 783/1512 | 51.79% | 1.092579 |
| SPY regime boost 5; expert share 0.25; slope 0.125 | 607/1116 | 54.39% | 1.135696 | 800/1512 | 52.91% | 1.091468 |
| SPY regime boost 5; expert share 0.5; slope 0.125 | 602/1116 | 53.94% | 1.135155 | 787/1512 | 52.05% | 1.091876 |
| SPY regime boost 5; expert share 0.75; slope 0.125 | 600/1116 | 53.76% | 1.134879 | 786/1512 | 51.98% | 1.092301 |
| SPY regime boost 5; expert share 1; slope 0.125 | 596/1116 | 53.41% | 1.134788 | 783/1512 | 51.79% | 1.092800 |
| weekday boost 1.25; expert share 0.25; slope 0.125 | 614/1116 | 55.02% | 1.136385 | 804/1512 | 53.17% | 1.091121 |
| weekday boost 1.25; expert share 0.5; slope 0.125 | 616/1116 | 55.20% | 1.136440 | 809/1512 | 53.51% | 1.091098 |
| weekday boost 1.25; expert share 0.75; slope 0.125 | 615/1116 | 55.11% | 1.136494 | 809/1512 | 53.51% | 1.091076 |
| weekday boost 1.25; expert share 1; slope 0.125 | 614/1116 | 55.02% | 1.136549 | 807/1512 | 53.37% | 1.091055 |
| weekday boost 1.5; expert share 0.25; slope 0.125 | 614/1116 | 55.02% | 1.136302 | 804/1512 | 53.17% | 1.091108 |
| weekday boost 1.5; expert share 0.5; slope 0.125 | 617/1116 | 55.29% | 1.136295 | 810/1512 | 53.57% | 1.091084 |
| weekday boost 1.5; expert share 0.75; slope 0.125 | 611/1116 | 54.75% | 1.136338 | 809/1512 | 53.51% | 1.091075 |
| weekday boost 1.5; expert share 1; slope 0.125 | 612/1116 | 54.84% | 1.136415 | 805/1512 | 53.24% | 1.091077 |
| weekday boost 2; expert share 0.25; slope 0.125 | 615/1116 | 55.11% | 1.136272 | 804/1512 | 53.17% | 1.091076 |
| weekday boost 2; expert share 0.5; slope 0.125 | 615/1116 | 55.11% | 1.136240 | 809/1512 | 53.51% | 1.091026 |
| weekday boost 2; expert share 0.75; slope 0.125 | 608/1116 | 54.48% | 1.136256 | 808/1512 | 53.44% | 1.091001 |
| weekday boost 2; expert share 1; slope 0.125 | 609/1116 | 54.57% | 1.136304 | 804/1512 | 53.17% | 1.090994 |
| weekday boost 3; expert share 0.25; slope 0.125 | 612/1116 | 54.84% | 1.136287 | 798/1512 | 52.78% | 1.091166 |
| weekday boost 3; expert share 0.5; slope 0.125 | 612/1116 | 54.84% | 1.136297 | 800/1512 | 52.91% | 1.091279 |
| weekday boost 3; expert share 0.75; slope 0.125 | 602/1116 | 53.94% | 1.136396 | 796/1512 | 52.65% | 1.091431 |
| weekday boost 3; expert share 1; slope 0.125 | 608/1116 | 54.48% | 1.136643 | 790/1512 | 52.25% | 1.091631 |
| weekday boost 5; expert share 0.25; slope 0.125 | 614/1116 | 55.02% | 1.136262 | 795/1512 | 52.58% | 1.091244 |
| weekday boost 5; expert share 0.5; slope 0.125 | 608/1116 | 54.48% | 1.136366 | 794/1512 | 52.51% | 1.091525 |
| weekday boost 5; expert share 0.75; slope 0.125 | 604/1116 | 54.12% | 1.136621 | 786/1512 | 51.98% | 1.091848 |
| weekday boost 5; expert share 1; slope 0.125 | 599/1116 | 53.67% | 1.137062 | 785/1512 | 51.92% | 1.092312 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136659 | 793/1512 | 52.45% | 1.090815 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.136703 | 789/1512 | 52.18% | 1.090960 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.136781 | 789/1512 | 52.18% | 1.090983 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.136772 | 793/1512 | 52.45% | 1.090595 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136616 | 793/1512 | 52.45% | 1.091221 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.136672 | 789/1512 | 52.18% | 1.091403 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.136713 | 789/1512 | 52.18% | 1.091426 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1; cap q 1 | 601/1116 | 53.85% | 1.136628 | 793/1512 | 52.45% | 1.090941 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.136946 | 793/1512 | 52.45% | 1.092395 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137013 | 789/1512 | 52.18% | 1.092613 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.137016 | 789/1512 | 52.18% | 1.092596 |
| CatBoost direction; confidence 0.55; flip 0.25; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.136857 | 793/1512 | 52.45% | 1.091975 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136698 | 793/1512 | 52.45% | 1.090851 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.136753 | 789/1512 | 52.18% | 1.091032 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.136864 | 789/1512 | 52.18% | 1.091061 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.136975 | 793/1512 | 52.45% | 1.090576 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136655 | 793/1512 | 52.45% | 1.091257 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.136721 | 789/1512 | 52.18% | 1.091474 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.136795 | 789/1512 | 52.18% | 1.091503 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1; cap q 1 | 601/1116 | 53.85% | 1.136832 | 793/1512 | 52.45% | 1.090921 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.136984 | 793/1512 | 52.45% | 1.092430 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137063 | 789/1512 | 52.18% | 1.092684 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.137099 | 789/1512 | 52.18% | 1.092673 |
| CatBoost direction; confidence 0.55; flip 0.5; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.137061 | 793/1512 | 52.45% | 1.091956 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136736 | 793/1512 | 52.45% | 1.090886 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.136803 | 789/1512 | 52.18% | 1.091104 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.136947 | 789/1512 | 52.18% | 1.091183 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.137225 | 793/1512 | 52.45% | 1.090631 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136693 | 793/1512 | 52.45% | 1.091292 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.136771 | 789/1512 | 52.18% | 1.091546 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.136878 | 789/1512 | 52.18% | 1.091625 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1; cap q 1 | 601/1116 | 53.85% | 1.137082 | 793/1512 | 52.45% | 1.090976 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.137023 | 793/1512 | 52.45% | 1.092466 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137112 | 789/1512 | 52.18% | 1.092756 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.137182 | 789/1512 | 52.18% | 1.092795 |
| CatBoost direction; confidence 0.55; flip 0.75; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.137311 | 793/1512 | 52.45% | 1.092011 |
| CatBoost direction; confidence 0.55; flip 1; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136775 | 793/1512 | 52.45% | 1.090922 |
| CatBoost direction; confidence 0.55; flip 1; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.136853 | 789/1512 | 52.18% | 1.091176 |
| CatBoost direction; confidence 0.55; flip 1; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.137073 | 789/1512 | 52.18% | 1.091345 |
| CatBoost direction; confidence 0.55; flip 1; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.137518 | 793/1512 | 52.45% | 1.090744 |
| CatBoost direction; confidence 0.55; flip 1; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136732 | 793/1512 | 52.45% | 1.091328 |
| CatBoost direction; confidence 0.55; flip 1; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.136821 | 789/1512 | 52.18% | 1.091618 |
| CatBoost direction; confidence 0.55; flip 1; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.137005 | 789/1512 | 52.18% | 1.091788 |
| CatBoost direction; confidence 0.55; flip 1; keep 1; cap q 1 | 601/1116 | 53.85% | 1.137375 | 793/1512 | 52.45% | 1.091089 |
| CatBoost direction; confidence 0.55; flip 1; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.137062 | 793/1512 | 52.45% | 1.092501 |
| CatBoost direction; confidence 0.55; flip 1; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137162 | 789/1512 | 52.18% | 1.092828 |
| CatBoost direction; confidence 0.55; flip 1; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.137308 | 789/1512 | 52.18% | 1.092958 |
| CatBoost direction; confidence 0.55; flip 1; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.137604 | 793/1512 | 52.45% | 1.092124 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136853 | 793/1512 | 52.45% | 1.090993 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.136955 | 789/1512 | 52.18% | 1.091319 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.137421 | 789/1512 | 52.18% | 1.091726 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.138200 | 793/1512 | 52.45% | 1.091027 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136810 | 793/1512 | 52.45% | 1.091399 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.136923 | 789/1512 | 52.18% | 1.091762 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.137352 | 789/1512 | 52.18% | 1.092168 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1; cap q 1 | 601/1116 | 53.85% | 1.138056 | 793/1512 | 52.45% | 1.091372 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.137139 | 793/1512 | 52.45% | 1.092572 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137265 | 789/1512 | 52.18% | 1.092971 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.137656 | 789/1512 | 52.18% | 1.093339 |
| CatBoost direction; confidence 0.55; flip 1.5; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.138285 | 793/1512 | 52.45% | 1.092407 |
| CatBoost direction; confidence 0.55; flip 2; keep 0.75; cap q 0.25 | 609/1116 | 54.57% | 1.136930 | 793/1512 | 52.45% | 1.091063 |
| CatBoost direction; confidence 0.55; flip 2; keep 0.75; cap q 0.5 | 607/1116 | 54.39% | 1.137100 | 789/1512 | 52.18% | 1.091463 |
| CatBoost direction; confidence 0.55; flip 2; keep 0.75; cap q 0.75 | 602/1116 | 53.94% | 1.137856 | 789/1512 | 52.18% | 1.092192 |
| CatBoost direction; confidence 0.55; flip 2; keep 0.75; cap q 1 | 601/1116 | 53.85% | 1.138969 | 793/1512 | 52.45% | 1.091394 |
| CatBoost direction; confidence 0.55; flip 2; keep 1; cap q 0.25 | 609/1116 | 54.57% | 1.136887 | 793/1512 | 52.45% | 1.091470 |
| CatBoost direction; confidence 0.55; flip 2; keep 1; cap q 0.5 | 607/1116 | 54.39% | 1.137068 | 789/1512 | 52.18% | 1.091905 |
| CatBoost direction; confidence 0.55; flip 2; keep 1; cap q 0.75 | 602/1116 | 53.94% | 1.137788 | 789/1512 | 52.18% | 1.092634 |
| CatBoost direction; confidence 0.55; flip 2; keep 1; cap q 1 | 601/1116 | 53.85% | 1.138826 | 793/1512 | 52.45% | 1.091740 |
| CatBoost direction; confidence 0.55; flip 2; keep 1.25; cap q 0.25 | 609/1116 | 54.57% | 1.137217 | 793/1512 | 52.45% | 1.092643 |
| CatBoost direction; confidence 0.55; flip 2; keep 1.25; cap q 0.5 | 607/1116 | 54.39% | 1.137409 | 789/1512 | 52.18% | 1.093115 |
| CatBoost direction; confidence 0.55; flip 2; keep 1.25; cap q 0.75 | 602/1116 | 53.94% | 1.138092 | 789/1512 | 52.18% | 1.093804 |
| CatBoost direction; confidence 0.55; flip 2; keep 1.25; cap q 1 | 601/1116 | 53.85% | 1.139054 | 793/1512 | 52.45% | 1.092774 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136512 | 801/1512 | 52.98% | 1.090732 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136579 | 802/1512 | 53.04% | 1.090707 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136508 | 805/1512 | 53.24% | 1.090462 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136088 | 805/1512 | 53.24% | 1.090462 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136432 | 801/1512 | 52.98% | 1.091118 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136516 | 802/1512 | 53.04% | 1.091086 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136428 | 805/1512 | 53.24% | 1.090780 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135902 | 805/1512 | 53.24% | 1.090780 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136733 | 801/1512 | 52.98% | 1.092273 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136834 | 802/1512 | 53.04% | 1.092234 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136728 | 805/1512 | 53.24% | 1.091868 |
| CatBoost direction; confidence 0.6; flip 0.25; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136097 | 805/1512 | 53.24% | 1.091868 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136514 | 801/1512 | 52.98% | 1.090747 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136598 | 802/1512 | 53.04% | 1.090715 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136509 | 805/1512 | 53.24% | 1.090410 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135984 | 805/1512 | 53.24% | 1.090410 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136434 | 801/1512 | 52.98% | 1.091133 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136535 | 802/1512 | 53.04% | 1.091094 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136429 | 805/1512 | 53.24% | 1.090728 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135798 | 805/1512 | 53.24% | 1.090728 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136735 | 801/1512 | 52.98% | 1.092288 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136853 | 802/1512 | 53.04% | 1.092243 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136729 | 805/1512 | 53.24% | 1.091815 |
| CatBoost direction; confidence 0.6; flip 0.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135993 | 805/1512 | 53.24% | 1.091815 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136516 | 801/1512 | 52.98% | 1.090762 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136616 | 802/1512 | 53.04% | 1.090724 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136511 | 805/1512 | 53.24% | 1.090357 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135880 | 805/1512 | 53.24% | 1.090357 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136436 | 801/1512 | 52.98% | 1.091148 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136553 | 802/1512 | 53.04% | 1.091103 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136430 | 805/1512 | 53.24% | 1.090675 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135694 | 805/1512 | 53.24% | 1.090675 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136737 | 801/1512 | 52.98% | 1.092302 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136871 | 802/1512 | 53.04% | 1.092251 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136730 | 805/1512 | 53.24% | 1.091762 |
| CatBoost direction; confidence 0.6; flip 0.75; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135889 | 805/1512 | 53.24% | 1.091762 |
| CatBoost direction; confidence 0.6; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136517 | 801/1512 | 52.98% | 1.090777 |
| CatBoost direction; confidence 0.6; flip 1; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136635 | 802/1512 | 53.04% | 1.090732 |
| CatBoost direction; confidence 0.6; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136512 | 805/1512 | 53.24% | 1.090304 |
| CatBoost direction; confidence 0.6; flip 1; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135776 | 805/1512 | 53.24% | 1.090304 |
| CatBoost direction; confidence 0.6; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136438 | 801/1512 | 52.98% | 1.091162 |
| CatBoost direction; confidence 0.6; flip 1; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136572 | 802/1512 | 53.04% | 1.091111 |
| CatBoost direction; confidence 0.6; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136431 | 805/1512 | 53.24% | 1.090622 |
| CatBoost direction; confidence 0.6; flip 1; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135590 | 805/1512 | 53.24% | 1.090622 |
| CatBoost direction; confidence 0.6; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136739 | 801/1512 | 52.98% | 1.092317 |
| CatBoost direction; confidence 0.6; flip 1; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136890 | 802/1512 | 53.04% | 1.092260 |
| CatBoost direction; confidence 0.6; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136731 | 805/1512 | 53.24% | 1.091709 |
| CatBoost direction; confidence 0.6; flip 1; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135785 | 805/1512 | 53.24% | 1.091709 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136521 | 801/1512 | 52.98% | 1.090806 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136673 | 802/1512 | 53.04% | 1.090749 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136514 | 805/1512 | 53.24% | 1.090255 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135568 | 805/1512 | 53.24% | 1.090255 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136442 | 801/1512 | 52.98% | 1.091192 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136610 | 802/1512 | 53.04% | 1.091128 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136433 | 805/1512 | 53.24% | 1.090573 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135382 | 805/1512 | 53.24% | 1.090573 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136742 | 801/1512 | 52.98% | 1.092347 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136928 | 802/1512 | 53.04% | 1.092277 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136733 | 805/1512 | 53.24% | 1.091660 |
| CatBoost direction; confidence 0.6; flip 1.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135577 | 805/1512 | 53.24% | 1.091660 |
| CatBoost direction; confidence 0.6; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136525 | 801/1512 | 52.98% | 1.090836 |
| CatBoost direction; confidence 0.6; flip 2; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136710 | 802/1512 | 53.04% | 1.090766 |
| CatBoost direction; confidence 0.6; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136516 | 805/1512 | 53.24% | 1.090291 |
| CatBoost direction; confidence 0.6; flip 2; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135359 | 805/1512 | 53.24% | 1.090291 |
| CatBoost direction; confidence 0.6; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136445 | 801/1512 | 52.98% | 1.091222 |
| CatBoost direction; confidence 0.6; flip 2; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136647 | 802/1512 | 53.04% | 1.091145 |
| CatBoost direction; confidence 0.6; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136435 | 805/1512 | 53.24% | 1.090609 |
| CatBoost direction; confidence 0.6; flip 2; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135174 | 805/1512 | 53.24% | 1.090609 |
| CatBoost direction; confidence 0.6; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136746 | 801/1512 | 52.98% | 1.092376 |
| CatBoost direction; confidence 0.6; flip 2; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136965 | 802/1512 | 53.04% | 1.092293 |
| CatBoost direction; confidence 0.6; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136735 | 805/1512 | 53.24% | 1.091696 |
| CatBoost direction; confidence 0.6; flip 2; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135369 | 805/1512 | 53.24% | 1.091696 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136483 | 808/1512 | 53.44% | 1.090661 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136483 | 808/1512 | 53.44% | 1.090661 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136477 | 808/1512 | 53.44% | 1.090649 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136232 | 808/1512 | 53.44% | 1.090649 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136396 | 808/1512 | 53.44% | 1.091031 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136396 | 808/1512 | 53.44% | 1.091031 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136389 | 808/1512 | 53.44% | 1.091017 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136082 | 808/1512 | 53.44% | 1.091017 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136689 | 808/1512 | 53.44% | 1.092173 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136689 | 808/1512 | 53.44% | 1.092173 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136681 | 808/1512 | 53.44% | 1.092156 |
| CatBoost direction; confidence 0.65; flip 0.25; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136313 | 808/1512 | 53.44% | 1.092156 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136477 | 808/1512 | 53.44% | 1.090658 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136477 | 808/1512 | 53.44% | 1.090658 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136470 | 808/1512 | 53.44% | 1.090643 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136164 | 808/1512 | 53.44% | 1.090643 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136390 | 808/1512 | 53.44% | 1.091028 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136390 | 808/1512 | 53.44% | 1.091028 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136382 | 808/1512 | 53.44% | 1.091011 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136014 | 808/1512 | 53.44% | 1.091011 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136684 | 808/1512 | 53.44% | 1.092170 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136684 | 808/1512 | 53.44% | 1.092170 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136674 | 808/1512 | 53.44% | 1.092150 |
| CatBoost direction; confidence 0.65; flip 0.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136245 | 808/1512 | 53.44% | 1.092150 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136472 | 808/1512 | 53.44% | 1.090654 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136472 | 808/1512 | 53.44% | 1.090654 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136464 | 808/1512 | 53.44% | 1.090637 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136096 | 808/1512 | 53.44% | 1.090637 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136385 | 808/1512 | 53.44% | 1.091025 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136385 | 808/1512 | 53.44% | 1.091025 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136375 | 808/1512 | 53.44% | 1.091005 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135946 | 808/1512 | 53.44% | 1.091005 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136679 | 808/1512 | 53.44% | 1.092167 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136679 | 808/1512 | 53.44% | 1.092167 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136667 | 808/1512 | 53.44% | 1.092144 |
| CatBoost direction; confidence 0.65; flip 0.75; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136177 | 808/1512 | 53.44% | 1.092144 |
| CatBoost direction; confidence 0.65; flip 1; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136467 | 808/1512 | 53.44% | 1.090651 |
| CatBoost direction; confidence 0.65; flip 1; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136467 | 808/1512 | 53.44% | 1.090651 |
| CatBoost direction; confidence 0.65; flip 1; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136457 | 808/1512 | 53.44% | 1.090631 |
| CatBoost direction; confidence 0.65; flip 1; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136028 | 808/1512 | 53.44% | 1.090631 |
| CatBoost direction; confidence 0.65; flip 1; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136380 | 808/1512 | 53.44% | 1.091022 |
| CatBoost direction; confidence 0.65; flip 1; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136380 | 808/1512 | 53.44% | 1.091022 |
| CatBoost direction; confidence 0.65; flip 1; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136368 | 808/1512 | 53.44% | 1.090999 |
| CatBoost direction; confidence 0.65; flip 1; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135878 | 808/1512 | 53.44% | 1.090999 |
| CatBoost direction; confidence 0.65; flip 1; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136673 | 808/1512 | 53.44% | 1.092164 |
| CatBoost direction; confidence 0.65; flip 1; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136673 | 808/1512 | 53.44% | 1.092164 |
| CatBoost direction; confidence 0.65; flip 1; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136661 | 808/1512 | 53.44% | 1.092138 |
| CatBoost direction; confidence 0.65; flip 1; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136109 | 808/1512 | 53.44% | 1.092138 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136456 | 808/1512 | 53.44% | 1.090645 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136456 | 808/1512 | 53.44% | 1.090645 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136443 | 808/1512 | 53.44% | 1.090632 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.135892 | 808/1512 | 53.44% | 1.090632 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136369 | 808/1512 | 53.44% | 1.091015 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136369 | 808/1512 | 53.44% | 1.091015 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136355 | 808/1512 | 53.44% | 1.090999 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135742 | 808/1512 | 53.44% | 1.090999 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136663 | 808/1512 | 53.44% | 1.092158 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136663 | 808/1512 | 53.44% | 1.092158 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136647 | 808/1512 | 53.44% | 1.092139 |
| CatBoost direction; confidence 0.65; flip 1.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135973 | 808/1512 | 53.44% | 1.092139 |
| CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136445 | 808/1512 | 53.44% | 1.090639 |
| CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136445 | 808/1512 | 53.44% | 1.090639 |
| CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136430 | 808/1512 | 53.44% | 1.090690 |
| **CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 1** | **616/1116** | **55.20%** | **1.135756** | **808/1512** | **53.44%** | **1.090690** |
| CatBoost direction; confidence 0.65; flip 2; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136358 | 808/1512 | 53.44% | 1.091009 |
| CatBoost direction; confidence 0.65; flip 2; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136358 | 808/1512 | 53.44% | 1.091009 |
| CatBoost direction; confidence 0.65; flip 2; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136341 | 808/1512 | 53.44% | 1.091057 |
| CatBoost direction; confidence 0.65; flip 2; keep 1; cap q 1 | 616/1116 | 55.20% | 1.135606 | 808/1512 | 53.44% | 1.091057 |
| CatBoost direction; confidence 0.65; flip 2; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136652 | 808/1512 | 53.44% | 1.092151 |
| CatBoost direction; confidence 0.65; flip 2; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136652 | 808/1512 | 53.44% | 1.092151 |
| CatBoost direction; confidence 0.65; flip 2; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136634 | 808/1512 | 53.44% | 1.092197 |
| CatBoost direction; confidence 0.65; flip 2; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.135837 | 808/1512 | 53.44% | 1.092197 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136677 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136677 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136638 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136638 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.136981 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.25; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.136981 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136720 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136720 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136682 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136682 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.137024 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.5; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137024 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136763 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136763 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136725 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136725 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.137067 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 0.75; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137067 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136807 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136807 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136768 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136768 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.137110 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137110 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136893 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136893 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136855 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136855 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.137197 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 1.5; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137197 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 2; keep 0.75; cap q 0.75 | 611/1116 | 54.75% | 1.136980 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 2; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136980 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.7; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 2; keep 1; cap q 0.75 | 611/1116 | 54.75% | 1.136941 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 2; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136941 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.7; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 2; keep 1.25; cap q 0.75 | 611/1116 | 54.75% | 1.137283 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.7; flip 2; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137283 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.75; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.75; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.75; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.8; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.8; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.8; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| CatBoost direction; confidence 0.9; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| CatBoost direction; confidence 0.9; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| CatBoost direction; confidence 0.9; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136571 | 797/1512 | 52.71% | 1.090752 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136624 | 796/1512 | 52.65% | 1.090756 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.136161 | 787/1512 | 52.05% | 1.091392 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136704 | 783/1512 | 51.79% | 1.091614 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136506 | 797/1512 | 52.71% | 1.091145 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136572 | 796/1512 | 52.65% | 1.091150 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135994 | 787/1512 | 52.05% | 1.091877 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136624 | 783/1512 | 51.79% | 1.092082 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136822 | 797/1512 | 52.71% | 1.092310 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136901 | 796/1512 | 52.65% | 1.092314 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.136207 | 787/1512 | 52.05% | 1.093132 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.25; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136887 | 783/1512 | 51.79% | 1.093266 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136588 | 797/1512 | 52.71% | 1.090771 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136654 | 796/1512 | 52.65% | 1.090777 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.136075 | 787/1512 | 52.05% | 1.091622 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136754 | 783/1512 | 51.79% | 1.091939 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136523 | 797/1512 | 52.71% | 1.091165 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136602 | 796/1512 | 52.65% | 1.091171 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135908 | 787/1512 | 52.05% | 1.092107 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136674 | 783/1512 | 51.79% | 1.092408 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136838 | 797/1512 | 52.71% | 1.092330 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136931 | 796/1512 | 52.65% | 1.092335 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.136121 | 787/1512 | 52.05% | 1.093362 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136937 | 783/1512 | 51.79% | 1.093591 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136604 | 797/1512 | 52.71% | 1.090791 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136684 | 796/1512 | 52.65% | 1.090799 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.135990 | 787/1512 | 52.05% | 1.091854 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136804 | 783/1512 | 51.79% | 1.092267 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136539 | 797/1512 | 52.71% | 1.091184 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136632 | 796/1512 | 52.65% | 1.091194 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135822 | 787/1512 | 52.05% | 1.092340 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136724 | 783/1512 | 51.79% | 1.092735 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136855 | 797/1512 | 52.71% | 1.092349 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136961 | 796/1512 | 52.65% | 1.092358 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.136036 | 787/1512 | 52.05% | 1.093594 |
| Pooled logistic C=0.1; confidence 0.55; flip 0.75; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.136987 | 783/1512 | 51.79% | 1.093919 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136621 | 797/1512 | 52.71% | 1.090811 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136714 | 796/1512 | 52.65% | 1.090837 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.135904 | 787/1512 | 52.05% | 1.092101 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.136854 | 783/1512 | 51.79% | 1.092609 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136556 | 797/1512 | 52.71% | 1.091204 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136662 | 796/1512 | 52.65% | 1.091231 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135736 | 787/1512 | 52.05% | 1.092586 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136774 | 783/1512 | 51.79% | 1.093077 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136872 | 797/1512 | 52.71% | 1.092369 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136991 | 796/1512 | 52.65% | 1.092395 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.135950 | 787/1512 | 52.05% | 1.093841 |
| Pooled logistic C=0.1; confidence 0.55; flip 1; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.137037 | 783/1512 | 51.79% | 1.094261 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136654 | 797/1512 | 52.71% | 1.090850 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136774 | 796/1512 | 52.65% | 1.090920 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.135781 | 787/1512 | 52.05% | 1.092603 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.137002 | 783/1512 | 51.79% | 1.093302 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136589 | 797/1512 | 52.71% | 1.091243 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136722 | 796/1512 | 52.65% | 1.091314 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135613 | 787/1512 | 52.05% | 1.093088 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1; cap q 1 | 616/1116 | 55.20% | 1.136922 | 783/1512 | 51.79% | 1.093770 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136905 | 797/1512 | 52.71% | 1.092408 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.137051 | 796/1512 | 52.65% | 1.092478 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.135826 | 787/1512 | 52.05% | 1.094343 |
| Pooled logistic C=0.1; confidence 0.55; flip 1.5; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.137185 | 783/1512 | 51.79% | 1.094954 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136688 | 797/1512 | 52.71% | 1.090889 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136834 | 796/1512 | 52.65% | 1.091019 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 0.75; cap q 0.75 | 621/1116 | 55.65% | 1.135685 | 787/1512 | 52.05% | 1.093153 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 0.75; cap q 1 | 616/1116 | 55.20% | 1.137178 | 783/1512 | 51.79% | 1.094125 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136623 | 797/1512 | 52.71% | 1.091283 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136782 | 796/1512 | 52.65% | 1.091414 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1; cap q 0.75 | 621/1116 | 55.65% | 1.135518 | 787/1512 | 52.05% | 1.093638 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1; cap q 1 | 616/1116 | 55.20% | 1.137098 | 783/1512 | 51.79% | 1.094593 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136939 | 797/1512 | 52.71% | 1.092448 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.137111 | 796/1512 | 52.65% | 1.092577 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1.25; cap q 0.75 | 621/1116 | 55.65% | 1.135731 | 787/1512 | 52.05% | 1.094893 |
| Pooled logistic C=0.1; confidence 0.55; flip 2; keep 1.25; cap q 1 | 616/1116 | 55.20% | 1.137361 | 783/1512 | 51.79% | 1.095777 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136455 | 806/1512 | 53.31% | 1.090699 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136463 | 807/1512 | 53.37% | 1.090663 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.136293 | 807/1512 | 53.37% | 1.090655 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136384 | 807/1512 | 53.37% | 1.090655 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136361 | 806/1512 | 53.31% | 1.091079 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136371 | 807/1512 | 53.37% | 1.091034 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.136159 | 807/1512 | 53.37% | 1.091024 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136272 | 807/1512 | 53.37% | 1.091024 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136648 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136660 | 807/1512 | 53.37% | 1.092177 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136405 | 807/1512 | 53.37% | 1.092165 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.25; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136541 | 807/1512 | 53.37% | 1.092165 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136443 | 806/1512 | 53.31% | 1.090706 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136453 | 807/1512 | 53.37% | 1.090661 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.136241 | 807/1512 | 53.37% | 1.090651 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136354 | 807/1512 | 53.37% | 1.090650 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136349 | 806/1512 | 53.31% | 1.091086 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136361 | 807/1512 | 53.37% | 1.091032 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.136106 | 807/1512 | 53.37% | 1.091020 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136242 | 807/1512 | 53.37% | 1.091019 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136635 | 806/1512 | 53.31% | 1.092238 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136650 | 807/1512 | 53.37% | 1.092175 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136353 | 807/1512 | 53.37% | 1.092161 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.5; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136511 | 807/1512 | 53.37% | 1.092160 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136430 | 806/1512 | 53.31% | 1.090712 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136443 | 807/1512 | 53.37% | 1.090658 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.136188 | 807/1512 | 53.37% | 1.090646 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136324 | 807/1512 | 53.37% | 1.090646 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136336 | 806/1512 | 53.31% | 1.091092 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136351 | 807/1512 | 53.37% | 1.091029 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.136054 | 807/1512 | 53.37% | 1.091015 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136212 | 807/1512 | 53.37% | 1.091015 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136623 | 806/1512 | 53.31% | 1.092244 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136640 | 807/1512 | 53.37% | 1.092172 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136300 | 807/1512 | 53.37% | 1.092156 |
| Pooled logistic C=0.1; confidence 0.6; flip 0.75; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136481 | 807/1512 | 53.37% | 1.092156 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136418 | 806/1512 | 53.31% | 1.090719 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136432 | 807/1512 | 53.37% | 1.090656 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.136135 | 807/1512 | 53.37% | 1.090642 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136294 | 807/1512 | 53.37% | 1.090641 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136324 | 806/1512 | 53.31% | 1.091099 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136340 | 807/1512 | 53.37% | 1.091027 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.136001 | 807/1512 | 53.37% | 1.091011 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136182 | 807/1512 | 53.37% | 1.091010 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136611 | 806/1512 | 53.31% | 1.092251 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136629 | 807/1512 | 53.37% | 1.092169 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136247 | 807/1512 | 53.37% | 1.092152 |
| Pooled logistic C=0.1; confidence 0.6; flip 1; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136451 | 807/1512 | 53.37% | 1.092151 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136394 | 806/1512 | 53.31% | 1.090732 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136412 | 807/1512 | 53.37% | 1.090650 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.136030 | 807/1512 | 53.37% | 1.090633 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136234 | 807/1512 | 53.37% | 1.090632 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136300 | 806/1512 | 53.31% | 1.091112 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136320 | 807/1512 | 53.37% | 1.091022 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.135896 | 807/1512 | 53.37% | 1.091002 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136122 | 807/1512 | 53.37% | 1.091001 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136586 | 806/1512 | 53.31% | 1.092264 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136609 | 807/1512 | 53.37% | 1.092164 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136142 | 807/1512 | 53.37% | 1.092143 |
| Pooled logistic C=0.1; confidence 0.6; flip 1.5; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136391 | 807/1512 | 53.37% | 1.092142 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136369 | 806/1512 | 53.31% | 1.090745 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 0.75; cap q 0.5 | 615/1116 | 55.11% | 1.136392 | 807/1512 | 53.37% | 1.090645 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 0.75; cap q 0.75 | 617/1116 | 55.29% | 1.135925 | 807/1512 | 53.37% | 1.090624 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 0.75; cap q 1 | 615/1116 | 55.11% | 1.136174 | 807/1512 | 53.37% | 1.090623 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136275 | 806/1512 | 53.31% | 1.091125 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1; cap q 0.5 | 615/1116 | 55.11% | 1.136300 | 807/1512 | 53.37% | 1.091016 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1; cap q 0.75 | 617/1116 | 55.29% | 1.135790 | 807/1512 | 53.37% | 1.090993 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1; cap q 1 | 615/1116 | 55.11% | 1.136062 | 807/1512 | 53.37% | 1.090992 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136562 | 806/1512 | 53.31% | 1.092276 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1.25; cap q 0.5 | 615/1116 | 55.11% | 1.136588 | 807/1512 | 53.37% | 1.092159 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1.25; cap q 0.75 | 617/1116 | 55.29% | 1.136037 | 807/1512 | 53.37% | 1.092134 |
| Pooled logistic C=0.1; confidence 0.6; flip 2; keep 1.25; cap q 1 | 615/1116 | 55.11% | 1.136331 | 807/1512 | 53.37% | 1.092133 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136502 | 806/1512 | 53.31% | 1.090692 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136502 | 806/1512 | 53.31% | 1.090692 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136502 | 806/1512 | 53.31% | 1.090692 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136502 | 806/1512 | 53.31% | 1.090692 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136420 | 806/1512 | 53.31% | 1.091071 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136420 | 806/1512 | 53.31% | 1.091071 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136420 | 806/1512 | 53.31% | 1.091071 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136420 | 806/1512 | 53.31% | 1.091071 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092221 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092221 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092221 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.25; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092221 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090697 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090697 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090697 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090697 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136419 | 806/1512 | 53.31% | 1.091076 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136419 | 806/1512 | 53.31% | 1.091076 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136419 | 806/1512 | 53.31% | 1.091076 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136419 | 806/1512 | 53.31% | 1.091076 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092226 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092226 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092226 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.5; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136718 | 806/1512 | 53.31% | 1.092226 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090702 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090702 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090702 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136501 | 806/1512 | 53.31% | 1.090702 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091080 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091080 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091080 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091080 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136717 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136717 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136717 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=0.1; confidence 0.65; flip 0.75; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136717 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136500 | 806/1512 | 53.31% | 1.090707 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136500 | 806/1512 | 53.31% | 1.090707 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136500 | 806/1512 | 53.31% | 1.090707 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136500 | 806/1512 | 53.31% | 1.090707 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091085 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091085 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091085 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136418 | 806/1512 | 53.31% | 1.091085 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136716 | 806/1512 | 53.31% | 1.092235 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136716 | 806/1512 | 53.31% | 1.092235 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136716 | 806/1512 | 53.31% | 1.092235 |
| Pooled logistic C=0.1; confidence 0.65; flip 1; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136716 | 806/1512 | 53.31% | 1.092235 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136499 | 806/1512 | 53.31% | 1.090716 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136499 | 806/1512 | 53.31% | 1.090716 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136499 | 806/1512 | 53.31% | 1.090716 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136499 | 806/1512 | 53.31% | 1.090716 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136417 | 806/1512 | 53.31% | 1.091095 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136417 | 806/1512 | 53.31% | 1.091095 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136417 | 806/1512 | 53.31% | 1.091095 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136417 | 806/1512 | 53.31% | 1.091095 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136715 | 806/1512 | 53.31% | 1.092245 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136715 | 806/1512 | 53.31% | 1.092245 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136715 | 806/1512 | 53.31% | 1.092245 |
| Pooled logistic C=0.1; confidence 0.65; flip 1.5; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136715 | 806/1512 | 53.31% | 1.092245 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136498 | 806/1512 | 53.31% | 1.090726 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136498 | 806/1512 | 53.31% | 1.090726 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136498 | 806/1512 | 53.31% | 1.090726 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136498 | 806/1512 | 53.31% | 1.090726 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136416 | 806/1512 | 53.31% | 1.091104 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136416 | 806/1512 | 53.31% | 1.091104 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136416 | 806/1512 | 53.31% | 1.091104 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136416 | 806/1512 | 53.31% | 1.091104 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136714 | 806/1512 | 53.31% | 1.092254 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136714 | 806/1512 | 53.31% | 1.092254 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136714 | 806/1512 | 53.31% | 1.092254 |
| Pooled logistic C=0.1; confidence 0.65; flip 2; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136714 | 806/1512 | 53.31% | 1.092254 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.7; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.75; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.8; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=0.1; confidence 0.9; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136558 | 800/1512 | 52.91% | 1.090720 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.136787 | 799/1512 | 52.84% | 1.090717 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136537 | 791/1512 | 52.31% | 1.091228 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.137571 | 787/1512 | 52.05% | 1.091462 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136490 | 800/1512 | 52.91% | 1.091106 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.136776 | 799/1512 | 52.84% | 1.091101 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136464 | 791/1512 | 52.31% | 1.091636 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1; cap q 1 | 605/1116 | 54.21% | 1.137709 | 787/1512 | 52.05% | 1.091856 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136803 | 800/1512 | 52.91% | 1.092263 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137145 | 799/1512 | 52.84% | 1.092255 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136771 | 791/1512 | 52.31% | 1.092796 |
| Pooled logistic C=1; confidence 0.55; flip 0.25; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.138188 | 787/1512 | 52.05% | 1.092947 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136572 | 800/1512 | 52.91% | 1.090732 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.136857 | 799/1512 | 52.84% | 1.090728 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136545 | 791/1512 | 52.31% | 1.091452 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.137902 | 787/1512 | 52.05% | 1.091785 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 800/1512 | 52.91% | 1.091118 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.136846 | 799/1512 | 52.84% | 1.091112 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136472 | 791/1512 | 52.31% | 1.091860 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1; cap q 1 | 605/1116 | 54.21% | 1.138040 | 787/1512 | 52.05% | 1.092178 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136817 | 800/1512 | 52.91% | 1.092275 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137216 | 799/1512 | 52.84% | 1.092266 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136779 | 791/1512 | 52.31% | 1.093020 |
| Pooled logistic C=1; confidence 0.55; flip 0.5; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.138519 | 787/1512 | 52.05% | 1.093270 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136586 | 800/1512 | 52.91% | 1.090744 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.136928 | 799/1512 | 52.84% | 1.090741 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136554 | 791/1512 | 52.31% | 1.091679 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.138253 | 787/1512 | 52.05% | 1.092109 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136518 | 800/1512 | 52.91% | 1.091129 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.136917 | 799/1512 | 52.84% | 1.091125 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136480 | 791/1512 | 52.31% | 1.092086 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1; cap q 1 | 605/1116 | 54.21% | 1.138390 | 787/1512 | 52.05% | 1.092503 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136830 | 800/1512 | 52.91% | 1.092287 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137287 | 799/1512 | 52.84% | 1.092279 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136788 | 791/1512 | 52.31% | 1.093246 |
| Pooled logistic C=1; confidence 0.55; flip 0.75; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.138869 | 787/1512 | 52.05% | 1.093595 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136599 | 800/1512 | 52.91% | 1.090756 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.136999 | 799/1512 | 52.84% | 1.090768 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136562 | 791/1512 | 52.31% | 1.091919 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.138603 | 787/1512 | 52.05% | 1.092449 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136531 | 800/1512 | 52.91% | 1.091141 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.136988 | 799/1512 | 52.84% | 1.091153 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136489 | 791/1512 | 52.31% | 1.092327 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1; cap q 1 | 605/1116 | 54.21% | 1.138740 | 787/1512 | 52.05% | 1.092842 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136844 | 800/1512 | 52.91% | 1.092298 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137357 | 799/1512 | 52.84% | 1.092307 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136796 | 791/1512 | 52.31% | 1.093487 |
| Pooled logistic C=1; confidence 0.55; flip 1; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.139220 | 787/1512 | 52.05% | 1.093934 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136627 | 800/1512 | 52.91% | 1.090779 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.137140 | 799/1512 | 52.84% | 1.090832 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136627 | 791/1512 | 52.31% | 1.092410 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.139352 | 787/1512 | 52.05% | 1.093136 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136558 | 800/1512 | 52.91% | 1.091165 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.137129 | 799/1512 | 52.84% | 1.091216 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136553 | 791/1512 | 52.31% | 1.092817 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1; cap q 1 | 605/1116 | 54.21% | 1.139489 | 787/1512 | 52.05% | 1.093529 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136871 | 800/1512 | 52.91% | 1.092322 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137499 | 799/1512 | 52.84% | 1.092370 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136861 | 791/1512 | 52.31% | 1.093977 |
| Pooled logistic C=1; confidence 0.55; flip 1.5; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.139969 | 787/1512 | 52.05% | 1.094621 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136654 | 800/1512 | 52.91% | 1.090803 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 0.75; cap q 0.5 | 609/1116 | 54.57% | 1.137281 | 799/1512 | 52.84% | 1.090912 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136719 | 791/1512 | 52.31% | 1.092948 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 0.75; cap q 1 | 605/1116 | 54.21% | 1.140129 | 787/1512 | 52.05% | 1.093953 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136586 | 800/1512 | 52.91% | 1.091188 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1; cap q 0.5 | 609/1116 | 54.57% | 1.137270 | 799/1512 | 52.84% | 1.091296 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136646 | 791/1512 | 52.31% | 1.093355 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1; cap q 1 | 605/1116 | 54.21% | 1.140266 | 787/1512 | 52.05% | 1.094346 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136898 | 800/1512 | 52.91% | 1.092345 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1.25; cap q 0.5 | 609/1116 | 54.57% | 1.137640 | 799/1512 | 52.84% | 1.092450 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136953 | 791/1512 | 52.31% | 1.094515 |
| Pooled logistic C=1; confidence 0.55; flip 2; keep 1.25; cap q 1 | 605/1116 | 54.21% | 1.140745 | 787/1512 | 52.05% | 1.095438 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136455 | 806/1512 | 53.31% | 1.090699 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136500 | 807/1512 | 53.37% | 1.090663 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136414 | 807/1512 | 53.37% | 1.090650 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136831 | 806/1512 | 53.31% | 1.090696 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136361 | 806/1512 | 53.31% | 1.091079 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136417 | 807/1512 | 53.37% | 1.091034 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136309 | 807/1512 | 53.37% | 1.091017 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136831 | 806/1512 | 53.31% | 1.091039 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136648 | 806/1512 | 53.31% | 1.092231 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136715 | 807/1512 | 53.37% | 1.092177 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136586 | 807/1512 | 53.37% | 1.092157 |
| Pooled logistic C=1; confidence 0.6; flip 0.25; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137212 | 806/1512 | 53.31% | 1.092155 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136443 | 806/1512 | 53.31% | 1.090706 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136498 | 807/1512 | 53.37% | 1.090661 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136391 | 807/1512 | 53.37% | 1.090644 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136913 | 806/1512 | 53.31% | 1.090713 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136349 | 806/1512 | 53.31% | 1.091086 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136416 | 807/1512 | 53.37% | 1.091032 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136287 | 807/1512 | 53.37% | 1.091011 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136913 | 806/1512 | 53.31% | 1.091057 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136635 | 806/1512 | 53.31% | 1.092238 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136714 | 807/1512 | 53.37% | 1.092175 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136563 | 807/1512 | 53.37% | 1.092151 |
| Pooled logistic C=1; confidence 0.6; flip 0.5; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137294 | 806/1512 | 53.31% | 1.092173 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136430 | 806/1512 | 53.31% | 1.090712 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136497 | 807/1512 | 53.37% | 1.090658 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136369 | 807/1512 | 53.37% | 1.090638 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.136995 | 806/1512 | 53.31% | 1.090731 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136336 | 806/1512 | 53.31% | 1.091092 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136414 | 807/1512 | 53.37% | 1.091029 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136264 | 807/1512 | 53.37% | 1.091006 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1; cap q 1 | 611/1116 | 54.75% | 1.136995 | 806/1512 | 53.31% | 1.091075 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136623 | 806/1512 | 53.31% | 1.092244 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136712 | 807/1512 | 53.37% | 1.092172 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136541 | 807/1512 | 53.37% | 1.092145 |
| Pooled logistic C=1; confidence 0.6; flip 0.75; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137375 | 806/1512 | 53.31% | 1.092191 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136418 | 806/1512 | 53.31% | 1.090719 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136496 | 807/1512 | 53.37% | 1.090656 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136346 | 807/1512 | 53.37% | 1.090632 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.137076 | 806/1512 | 53.31% | 1.090749 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136324 | 806/1512 | 53.31% | 1.091099 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136413 | 807/1512 | 53.37% | 1.091027 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136242 | 807/1512 | 53.37% | 1.091000 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1; cap q 1 | 611/1116 | 54.75% | 1.137076 | 806/1512 | 53.31% | 1.091093 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136611 | 806/1512 | 53.31% | 1.092251 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136711 | 807/1512 | 53.37% | 1.092169 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136518 | 807/1512 | 53.37% | 1.092139 |
| Pooled logistic C=1; confidence 0.6; flip 1; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137457 | 806/1512 | 53.31% | 1.092209 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136394 | 806/1512 | 53.31% | 1.090732 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136494 | 807/1512 | 53.37% | 1.090650 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136301 | 807/1512 | 53.37% | 1.090620 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.137240 | 806/1512 | 53.31% | 1.090785 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136300 | 806/1512 | 53.31% | 1.091112 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136411 | 807/1512 | 53.37% | 1.091022 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136197 | 807/1512 | 53.37% | 1.090988 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1; cap q 1 | 611/1116 | 54.75% | 1.137240 | 806/1512 | 53.31% | 1.091129 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136586 | 806/1512 | 53.31% | 1.092264 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136709 | 807/1512 | 53.37% | 1.092164 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136473 | 807/1512 | 53.37% | 1.092127 |
| Pooled logistic C=1; confidence 0.6; flip 1.5; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137621 | 806/1512 | 53.31% | 1.092244 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 0.75; cap q 0.25 | 615/1116 | 55.11% | 1.136369 | 806/1512 | 53.31% | 1.090745 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136492 | 807/1512 | 53.37% | 1.090645 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 0.75; cap q 0.75 | 615/1116 | 55.11% | 1.136256 | 807/1512 | 53.37% | 1.090608 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 0.75; cap q 1 | 611/1116 | 54.75% | 1.137403 | 806/1512 | 53.31% | 1.090821 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1; cap q 0.25 | 615/1116 | 55.11% | 1.136275 | 806/1512 | 53.31% | 1.091125 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136409 | 807/1512 | 53.37% | 1.091016 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1; cap q 0.75 | 615/1116 | 55.11% | 1.136152 | 807/1512 | 53.37% | 1.090976 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1; cap q 1 | 611/1116 | 54.75% | 1.137403 | 806/1512 | 53.31% | 1.091164 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1.25; cap q 0.25 | 615/1116 | 55.11% | 1.136562 | 806/1512 | 53.31% | 1.092276 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136707 | 807/1512 | 53.37% | 1.092159 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1.25; cap q 0.75 | 615/1116 | 55.11% | 1.136428 | 807/1512 | 53.37% | 1.092116 |
| Pooled logistic C=1; confidence 0.6; flip 2; keep 1.25; cap q 1 | 611/1116 | 54.75% | 1.137784 | 806/1512 | 53.31% | 1.092280 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136502 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136502 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136502 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136502 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136420 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136420 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136420 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136420 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.25; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136419 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136419 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136419 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136419 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.5; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136718 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136501 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136717 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136717 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136717 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 0.75; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136717 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136500 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136500 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136500 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136500 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136418 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136716 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136716 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136716 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136716 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136499 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136499 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136499 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136499 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136417 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136417 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136417 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136417 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136715 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136715 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136715 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 1.5; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136715 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136498 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136498 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 0.75; cap q 0.75 | 614/1116 | 55.02% | 1.136498 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 0.75; cap q 1 | 614/1116 | 55.02% | 1.136498 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136416 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136416 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1; cap q 0.75 | 614/1116 | 55.02% | 1.136416 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1; cap q 1 | 614/1116 | 55.02% | 1.136416 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136714 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136714 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1.25; cap q 0.75 | 614/1116 | 55.02% | 1.136714 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.65; flip 2; keep 1.25; cap q 1 | 614/1116 | 55.02% | 1.136714 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.7; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.75; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.8; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Pooled logistic C=1; confidence 0.9; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.55; flip 0.25; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136400 | 797/1512 | 52.71% | 1.090728 |
| Stock logistic; confidence 0.55; flip 0.25; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136461 | 796/1512 | 52.65% | 1.090706 |
| Stock logistic; confidence 0.55; flip 0.25; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136564 | 789/1512 | 52.18% | 1.091157 |
| Stock logistic; confidence 0.55; flip 0.25; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.136669 | 792/1512 | 52.38% | 1.090830 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136292 | 797/1512 | 52.71% | 1.091113 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136369 | 796/1512 | 52.65% | 1.091074 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136432 | 789/1512 | 52.18% | 1.091453 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1; cap q 1 | 606/1116 | 54.30% | 1.136408 | 792/1512 | 52.38% | 1.091002 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136565 | 797/1512 | 52.71% | 1.092266 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136657 | 796/1512 | 52.65% | 1.092209 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136641 | 789/1512 | 52.18% | 1.092487 |
| Stock logistic; confidence 0.55; flip 0.25; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.136398 | 792/1512 | 52.38% | 1.091910 |
| Stock logistic; confidence 0.55; flip 0.5; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136374 | 797/1512 | 52.71% | 1.090742 |
| Stock logistic; confidence 0.55; flip 0.5; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136450 | 796/1512 | 52.65% | 1.090719 |
| Stock logistic; confidence 0.55; flip 0.5; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136594 | 789/1512 | 52.18% | 1.091432 |
| Stock logistic; confidence 0.55; flip 0.5; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.136888 | 792/1512 | 52.38% | 1.091080 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136266 | 797/1512 | 52.71% | 1.091126 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136358 | 796/1512 | 52.65% | 1.091087 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136463 | 789/1512 | 52.18% | 1.091729 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1; cap q 1 | 606/1116 | 54.30% | 1.136628 | 792/1512 | 52.38% | 1.091251 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136539 | 797/1512 | 52.71% | 1.092280 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136646 | 796/1512 | 52.65% | 1.092222 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136671 | 789/1512 | 52.18% | 1.092763 |
| Stock logistic; confidence 0.55; flip 0.5; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.136618 | 792/1512 | 52.38% | 1.092159 |
| Stock logistic; confidence 0.55; flip 0.75; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136347 | 797/1512 | 52.71% | 1.090756 |
| Stock logistic; confidence 0.55; flip 0.75; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136440 | 796/1512 | 52.65% | 1.090742 |
| Stock logistic; confidence 0.55; flip 0.75; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136643 | 789/1512 | 52.18% | 1.091792 |
| Stock logistic; confidence 0.55; flip 0.75; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.137194 | 792/1512 | 52.38% | 1.091417 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136240 | 797/1512 | 52.71% | 1.091140 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136347 | 796/1512 | 52.65% | 1.091110 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136512 | 789/1512 | 52.18% | 1.092089 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1; cap q 1 | 606/1116 | 54.30% | 1.136933 | 792/1512 | 52.38% | 1.091588 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136513 | 797/1512 | 52.71% | 1.092294 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136635 | 796/1512 | 52.65% | 1.092245 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136721 | 789/1512 | 52.18% | 1.093122 |
| Stock logistic; confidence 0.55; flip 0.75; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.136923 | 792/1512 | 52.38% | 1.092496 |
| Stock logistic; confidence 0.55; flip 1; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136323 | 797/1512 | 52.71% | 1.090769 |
| Stock logistic; confidence 0.55; flip 1; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136431 | 796/1512 | 52.65% | 1.090769 |
| Stock logistic; confidence 0.55; flip 1; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136734 | 789/1512 | 52.18% | 1.092191 |
| Stock logistic; confidence 0.55; flip 1; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.137578 | 792/1512 | 52.38% | 1.091837 |
| Stock logistic; confidence 0.55; flip 1; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136215 | 797/1512 | 52.71% | 1.091154 |
| Stock logistic; confidence 0.55; flip 1; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136338 | 796/1512 | 52.65% | 1.091137 |
| Stock logistic; confidence 0.55; flip 1; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136603 | 789/1512 | 52.18% | 1.092488 |
| Stock logistic; confidence 0.55; flip 1; keep 1; cap q 1 | 606/1116 | 54.30% | 1.137318 | 792/1512 | 52.38% | 1.092008 |
| Stock logistic; confidence 0.55; flip 1; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136488 | 797/1512 | 52.71% | 1.092308 |
| Stock logistic; confidence 0.55; flip 1; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136627 | 796/1512 | 52.65% | 1.092272 |
| Stock logistic; confidence 0.55; flip 1; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136811 | 789/1512 | 52.18% | 1.093521 |
| Stock logistic; confidence 0.55; flip 1; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.137308 | 792/1512 | 52.38% | 1.092917 |
| Stock logistic; confidence 0.55; flip 1.5; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136293 | 797/1512 | 52.71% | 1.090797 |
| Stock logistic; confidence 0.55; flip 1.5; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136431 | 796/1512 | 52.65% | 1.090830 |
| Stock logistic; confidence 0.55; flip 1.5; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136933 | 789/1512 | 52.18% | 1.093010 |
| Stock logistic; confidence 0.55; flip 1.5; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.138366 | 792/1512 | 52.38% | 1.092788 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136185 | 797/1512 | 52.71% | 1.091181 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136338 | 796/1512 | 52.65% | 1.091198 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136802 | 789/1512 | 52.18% | 1.093307 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1; cap q 1 | 606/1116 | 54.30% | 1.138105 | 792/1512 | 52.38% | 1.092959 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136458 | 797/1512 | 52.71% | 1.092335 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136627 | 796/1512 | 52.65% | 1.092333 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.137011 | 789/1512 | 52.18% | 1.094340 |
| Stock logistic; confidence 0.55; flip 1.5; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.138095 | 792/1512 | 52.38% | 1.093867 |
| Stock logistic; confidence 0.55; flip 2; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136262 | 797/1512 | 52.71% | 1.090824 |
| Stock logistic; confidence 0.55; flip 2; keep 0.75; cap q 0.5 | 612/1116 | 54.84% | 1.136431 | 796/1512 | 52.65% | 1.090907 |
| Stock logistic; confidence 0.55; flip 2; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.137241 | 789/1512 | 52.18% | 1.094000 |
| Stock logistic; confidence 0.55; flip 2; keep 0.75; cap q 1 | 606/1116 | 54.30% | 1.139262 | 792/1512 | 52.38% | 1.093992 |
| Stock logistic; confidence 0.55; flip 2; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136154 | 797/1512 | 52.71% | 1.091209 |
| Stock logistic; confidence 0.55; flip 2; keep 1; cap q 0.5 | 612/1116 | 54.84% | 1.136338 | 796/1512 | 52.65% | 1.091275 |
| Stock logistic; confidence 0.55; flip 2; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.137110 | 789/1512 | 52.18% | 1.094297 |
| Stock logistic; confidence 0.55; flip 2; keep 1; cap q 1 | 606/1116 | 54.30% | 1.139002 | 792/1512 | 52.38% | 1.094163 |
| Stock logistic; confidence 0.55; flip 2; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136427 | 797/1512 | 52.71% | 1.092363 |
| Stock logistic; confidence 0.55; flip 2; keep 1.25; cap q 0.5 | 612/1116 | 54.84% | 1.136627 | 796/1512 | 52.65% | 1.092410 |
| Stock logistic; confidence 0.55; flip 2; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.137319 | 789/1512 | 52.18% | 1.095330 |
| Stock logistic; confidence 0.55; flip 2; keep 1.25; cap q 1 | 606/1116 | 54.30% | 1.138991 | 792/1512 | 52.38% | 1.095071 |
| Stock logistic; confidence 0.6; flip 0.25; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136500 | 795/1512 | 52.58% | 1.090748 |
| Stock logistic; confidence 0.6; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136456 | 796/1512 | 52.65% | 1.090666 |
| Stock logistic; confidence 0.6; flip 0.25; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136570 | 798/1512 | 52.78% | 1.090514 |
| Stock logistic; confidence 0.6; flip 0.25; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136316 | 798/1512 | 52.78% | 1.090517 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136418 | 795/1512 | 52.58% | 1.091138 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136362 | 796/1512 | 52.65% | 1.091023 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136505 | 798/1512 | 52.78% | 1.090768 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136188 | 798/1512 | 52.78% | 1.090772 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136716 | 795/1512 | 52.58% | 1.092297 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136649 | 796/1512 | 52.65% | 1.092151 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136820 | 798/1512 | 52.78% | 1.091774 |
| Stock logistic; confidence 0.6; flip 0.25; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136440 | 798/1512 | 52.78% | 1.091779 |
| Stock logistic; confidence 0.6; flip 0.5; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136500 | 795/1512 | 52.58% | 1.090767 |
| Stock logistic; confidence 0.6; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136444 | 796/1512 | 52.65% | 1.090668 |
| Stock logistic; confidence 0.6; flip 0.5; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136587 | 798/1512 | 52.78% | 1.090484 |
| Stock logistic; confidence 0.6; flip 0.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136270 | 798/1512 | 52.78% | 1.090488 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136417 | 795/1512 | 52.58% | 1.091157 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136350 | 796/1512 | 52.65% | 1.091026 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136521 | 798/1512 | 52.78% | 1.090738 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136141 | 798/1512 | 52.78% | 1.090743 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136715 | 795/1512 | 52.58% | 1.092315 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136637 | 796/1512 | 52.65% | 1.092154 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136837 | 798/1512 | 52.78% | 1.091745 |
| Stock logistic; confidence 0.6; flip 0.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136393 | 798/1512 | 52.78% | 1.091750 |
| Stock logistic; confidence 0.6; flip 0.75; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136499 | 795/1512 | 52.58% | 1.090786 |
| Stock logistic; confidence 0.6; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136432 | 796/1512 | 52.65% | 1.090681 |
| Stock logistic; confidence 0.6; flip 0.75; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136622 | 798/1512 | 52.78% | 1.090474 |
| Stock logistic; confidence 0.6; flip 0.75; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136242 | 798/1512 | 52.78% | 1.090482 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136416 | 795/1512 | 52.58% | 1.091175 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136338 | 796/1512 | 52.65% | 1.091039 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136557 | 798/1512 | 52.78% | 1.090728 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136113 | 798/1512 | 52.78% | 1.090737 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136714 | 795/1512 | 52.58% | 1.092334 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136625 | 796/1512 | 52.65% | 1.092166 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136873 | 798/1512 | 52.78% | 1.091735 |
| Stock logistic; confidence 0.6; flip 0.75; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136365 | 798/1512 | 52.78% | 1.091744 |
| Stock logistic; confidence 0.6; flip 1; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136498 | 795/1512 | 52.58% | 1.090805 |
| Stock logistic; confidence 0.6; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136420 | 796/1512 | 52.65% | 1.090698 |
| Stock logistic; confidence 0.6; flip 1; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136697 | 798/1512 | 52.78% | 1.090503 |
| Stock logistic; confidence 0.6; flip 1; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136254 | 798/1512 | 52.78% | 1.090560 |
| Stock logistic; confidence 0.6; flip 1; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136415 | 795/1512 | 52.58% | 1.091194 |
| Stock logistic; confidence 0.6; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136326 | 796/1512 | 52.65% | 1.091056 |
| Stock logistic; confidence 0.6; flip 1; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136632 | 798/1512 | 52.78% | 1.090757 |
| Stock logistic; confidence 0.6; flip 1; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136125 | 798/1512 | 52.78% | 1.090814 |
| Stock logistic; confidence 0.6; flip 1; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136713 | 795/1512 | 52.58% | 1.092353 |
| Stock logistic; confidence 0.6; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136613 | 796/1512 | 52.65% | 1.092183 |
| Stock logistic; confidence 0.6; flip 1; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.136948 | 798/1512 | 52.78% | 1.091764 |
| Stock logistic; confidence 0.6; flip 1; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136377 | 798/1512 | 52.78% | 1.091822 |
| Stock logistic; confidence 0.6; flip 1.5; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136496 | 795/1512 | 52.58% | 1.090842 |
| Stock logistic; confidence 0.6; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136395 | 796/1512 | 52.65% | 1.090739 |
| Stock logistic; confidence 0.6; flip 1.5; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136848 | 798/1512 | 52.78% | 1.090570 |
| Stock logistic; confidence 0.6; flip 1.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136277 | 798/1512 | 52.78% | 1.090723 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136413 | 795/1512 | 52.58% | 1.091232 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136302 | 796/1512 | 52.65% | 1.091097 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136782 | 798/1512 | 52.78% | 1.090824 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136148 | 798/1512 | 52.78% | 1.090978 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136711 | 795/1512 | 52.58% | 1.092390 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136589 | 796/1512 | 52.65% | 1.092224 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.137098 | 798/1512 | 52.78% | 1.091830 |
| Stock logistic; confidence 0.6; flip 1.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136401 | 798/1512 | 52.78% | 1.091986 |
| Stock logistic; confidence 0.6; flip 2; keep 0.75; cap q 0.25 | 612/1116 | 54.84% | 1.136494 | 795/1512 | 52.58% | 1.090880 |
| Stock logistic; confidence 0.6; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136371 | 796/1512 | 52.65% | 1.090796 |
| Stock logistic; confidence 0.6; flip 2; keep 0.75; cap q 0.75 | 610/1116 | 54.66% | 1.136998 | 798/1512 | 52.78% | 1.090749 |
| Stock logistic; confidence 0.6; flip 2; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136300 | 798/1512 | 52.78% | 1.091000 |
| Stock logistic; confidence 0.6; flip 2; keep 1; cap q 0.25 | 612/1116 | 54.84% | 1.136412 | 795/1512 | 52.58% | 1.091269 |
| Stock logistic; confidence 0.6; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136278 | 796/1512 | 52.65% | 1.091154 |
| Stock logistic; confidence 0.6; flip 2; keep 1; cap q 0.75 | 610/1116 | 54.66% | 1.136932 | 798/1512 | 52.78% | 1.091003 |
| Stock logistic; confidence 0.6; flip 2; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136172 | 798/1512 | 52.78% | 1.091255 |
| Stock logistic; confidence 0.6; flip 2; keep 1.25; cap q 0.25 | 612/1116 | 54.84% | 1.136710 | 795/1512 | 52.58% | 1.092428 |
| Stock logistic; confidence 0.6; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136565 | 796/1512 | 52.65% | 1.092281 |
| Stock logistic; confidence 0.6; flip 2; keep 1.25; cap q 0.75 | 610/1116 | 54.66% | 1.137248 | 798/1512 | 52.78% | 1.092010 |
| Stock logistic; confidence 0.6; flip 2; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136424 | 798/1512 | 52.78% | 1.092262 |
| Stock logistic; confidence 0.65; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136446 | 805/1512 | 53.24% | 1.090707 |
| Stock logistic; confidence 0.65; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136446 | 800/1512 | 52.91% | 1.090851 |
| Stock logistic; confidence 0.65; flip 0.25; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136555 | 801/1512 | 52.98% | 1.090751 |
| Stock logistic; confidence 0.65; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136429 | 801/1512 | 52.98% | 1.090753 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136349 | 805/1512 | 53.24% | 1.091090 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136350 | 800/1512 | 52.91% | 1.091269 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136486 | 801/1512 | 52.98% | 1.091144 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136328 | 801/1512 | 52.98% | 1.091147 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136634 | 805/1512 | 53.24% | 1.092244 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136634 | 800/1512 | 52.91% | 1.092459 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136798 | 801/1512 | 52.98% | 1.092309 |
| Stock logistic; confidence 0.65; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136608 | 801/1512 | 52.98% | 1.092312 |
| Stock logistic; confidence 0.65; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136431 | 805/1512 | 53.24% | 1.090716 |
| Stock logistic; confidence 0.65; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136431 | 800/1512 | 52.91% | 1.090896 |
| Stock logistic; confidence 0.65; flip 0.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136568 | 801/1512 | 52.98% | 1.090770 |
| Stock logistic; confidence 0.65; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136410 | 801/1512 | 52.98% | 1.090773 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136335 | 805/1512 | 53.24% | 1.091098 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136335 | 800/1512 | 52.91% | 1.091314 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136499 | 801/1512 | 52.98% | 1.091163 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136309 | 801/1512 | 52.98% | 1.091167 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136619 | 805/1512 | 53.24% | 1.092252 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136620 | 800/1512 | 52.91% | 1.092504 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136811 | 801/1512 | 52.98% | 1.092328 |
| Stock logistic; confidence 0.65; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136589 | 801/1512 | 52.98% | 1.092332 |
| Stock logistic; confidence 0.65; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136416 | 805/1512 | 53.24% | 1.090725 |
| Stock logistic; confidence 0.65; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136417 | 800/1512 | 52.91% | 1.090950 |
| Stock logistic; confidence 0.65; flip 0.75; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136581 | 801/1512 | 52.98% | 1.090800 |
| Stock logistic; confidence 0.65; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136391 | 801/1512 | 52.98% | 1.090803 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136320 | 805/1512 | 53.24% | 1.091107 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136321 | 800/1512 | 52.91% | 1.091368 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136512 | 801/1512 | 52.98% | 1.091193 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136290 | 801/1512 | 52.98% | 1.091196 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136605 | 805/1512 | 53.24% | 1.092261 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136605 | 800/1512 | 52.91% | 1.092558 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136824 | 801/1512 | 52.98% | 1.092357 |
| Stock logistic; confidence 0.65; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136570 | 801/1512 | 52.98% | 1.092362 |
| Stock logistic; confidence 0.65; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136402 | 805/1512 | 53.24% | 1.090733 |
| Stock logistic; confidence 0.65; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136402 | 800/1512 | 52.91% | 1.091008 |
| Stock logistic; confidence 0.65; flip 1; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136594 | 801/1512 | 52.98% | 1.090832 |
| Stock logistic; confidence 0.65; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136372 | 801/1512 | 52.98% | 1.090836 |
| Stock logistic; confidence 0.65; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136305 | 805/1512 | 53.24% | 1.091115 |
| Stock logistic; confidence 0.65; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136306 | 800/1512 | 52.91% | 1.091426 |
| Stock logistic; confidence 0.65; flip 1; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136525 | 801/1512 | 52.98% | 1.091225 |
| Stock logistic; confidence 0.65; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136271 | 801/1512 | 52.98% | 1.091230 |
| Stock logistic; confidence 0.65; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136590 | 805/1512 | 53.24% | 1.092269 |
| Stock logistic; confidence 0.65; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136591 | 800/1512 | 52.91% | 1.092616 |
| Stock logistic; confidence 0.65; flip 1; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136837 | 801/1512 | 52.98% | 1.092390 |
| Stock logistic; confidence 0.65; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136552 | 801/1512 | 52.98% | 1.092395 |
| Stock logistic; confidence 0.65; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136373 | 805/1512 | 53.24% | 1.090750 |
| Stock logistic; confidence 0.65; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136373 | 800/1512 | 52.91% | 1.091132 |
| Stock logistic; confidence 0.65; flip 1.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136620 | 801/1512 | 52.98% | 1.090907 |
| Stock logistic; confidence 0.65; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136334 | 801/1512 | 52.98% | 1.090912 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136276 | 805/1512 | 53.24% | 1.091132 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136277 | 800/1512 | 52.91% | 1.091550 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136551 | 801/1512 | 52.98% | 1.091300 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136234 | 801/1512 | 52.98% | 1.091305 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136561 | 805/1512 | 53.24% | 1.092286 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136562 | 800/1512 | 52.91% | 1.092740 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136863 | 801/1512 | 52.98% | 1.092464 |
| Stock logistic; confidence 0.65; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136514 | 801/1512 | 52.98% | 1.092471 |
| Stock logistic; confidence 0.65; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136343 | 805/1512 | 53.24% | 1.090767 |
| Stock logistic; confidence 0.65; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136344 | 800/1512 | 52.91% | 1.091272 |
| Stock logistic; confidence 0.65; flip 2; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136645 | 801/1512 | 52.98% | 1.091028 |
| Stock logistic; confidence 0.65; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136297 | 801/1512 | 52.98% | 1.091034 |
| Stock logistic; confidence 0.65; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136247 | 805/1512 | 53.24% | 1.091150 |
| Stock logistic; confidence 0.65; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136248 | 800/1512 | 52.91% | 1.091690 |
| Stock logistic; confidence 0.65; flip 2; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136576 | 801/1512 | 52.98% | 1.091421 |
| Stock logistic; confidence 0.65; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136196 | 801/1512 | 52.98% | 1.091428 |
| Stock logistic; confidence 0.65; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136532 | 805/1512 | 53.24% | 1.092304 |
| Stock logistic; confidence 0.65; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136533 | 800/1512 | 52.91% | 1.092880 |
| Stock logistic; confidence 0.65; flip 2; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136888 | 801/1512 | 52.98% | 1.092586 |
| Stock logistic; confidence 0.65; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136476 | 801/1512 | 52.98% | 1.092593 |
| Stock logistic; confidence 0.7; flip 0.25; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136467 | 808/1512 | 53.44% | 1.090683 |
| Stock logistic; confidence 0.7; flip 0.25; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136467 | 809/1512 | 53.51% | 1.090655 |
| Stock logistic; confidence 0.7; flip 0.25; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136598 | 810/1512 | 53.57% | 1.090568 |
| Stock logistic; confidence 0.7; flip 0.25; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136598 | 810/1512 | 53.57% | 1.090568 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136376 | 808/1512 | 53.44% | 1.091060 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136376 | 809/1512 | 53.51% | 1.091024 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136540 | 810/1512 | 53.57% | 1.090916 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136540 | 810/1512 | 53.57% | 1.090916 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136666 | 808/1512 | 53.44% | 1.092208 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136666 | 809/1512 | 53.51% | 1.092165 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136863 | 810/1512 | 53.57% | 1.092035 |
| Stock logistic; confidence 0.7; flip 0.25; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136863 | 810/1512 | 53.57% | 1.092035 |
| Stock logistic; confidence 0.7; flip 0.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136458 | 808/1512 | 53.44% | 1.090686 |
| Stock logistic; confidence 0.7; flip 0.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136458 | 809/1512 | 53.51% | 1.090651 |
| Stock logistic; confidence 0.7; flip 0.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136622 | 810/1512 | 53.57% | 1.090542 |
| Stock logistic; confidence 0.7; flip 0.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136622 | 810/1512 | 53.57% | 1.090542 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136367 | 808/1512 | 53.44% | 1.091062 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136367 | 809/1512 | 53.51% | 1.091020 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136563 | 810/1512 | 53.57% | 1.090889 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136563 | 810/1512 | 53.57% | 1.090889 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136657 | 808/1512 | 53.44% | 1.092210 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136657 | 809/1512 | 53.51% | 1.092161 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136886 | 810/1512 | 53.57% | 1.092009 |
| Stock logistic; confidence 0.7; flip 0.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136886 | 810/1512 | 53.57% | 1.092009 |
| Stock logistic; confidence 0.7; flip 0.75; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136449 | 808/1512 | 53.44% | 1.090689 |
| Stock logistic; confidence 0.7; flip 0.75; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136449 | 809/1512 | 53.51% | 1.090646 |
| Stock logistic; confidence 0.7; flip 0.75; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136645 | 810/1512 | 53.57% | 1.090516 |
| Stock logistic; confidence 0.7; flip 0.75; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136645 | 810/1512 | 53.57% | 1.090516 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136358 | 808/1512 | 53.44% | 1.091065 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136358 | 809/1512 | 53.51% | 1.091016 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136587 | 810/1512 | 53.57% | 1.090863 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136587 | 810/1512 | 53.57% | 1.090863 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136648 | 808/1512 | 53.44% | 1.092213 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136648 | 809/1512 | 53.51% | 1.092157 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136910 | 810/1512 | 53.57% | 1.091982 |
| Stock logistic; confidence 0.7; flip 0.75; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136910 | 810/1512 | 53.57% | 1.091982 |
| Stock logistic; confidence 0.7; flip 1; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136440 | 808/1512 | 53.44% | 1.090691 |
| Stock logistic; confidence 0.7; flip 1; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136440 | 809/1512 | 53.51% | 1.090642 |
| Stock logistic; confidence 0.7; flip 1; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136669 | 810/1512 | 53.57% | 1.090490 |
| Stock logistic; confidence 0.7; flip 1; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136669 | 810/1512 | 53.57% | 1.090490 |
| Stock logistic; confidence 0.7; flip 1; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136349 | 808/1512 | 53.44% | 1.091067 |
| Stock logistic; confidence 0.7; flip 1; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136349 | 809/1512 | 53.51% | 1.091011 |
| Stock logistic; confidence 0.7; flip 1; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136611 | 810/1512 | 53.57% | 1.090837 |
| Stock logistic; confidence 0.7; flip 1; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136611 | 810/1512 | 53.57% | 1.090837 |
| Stock logistic; confidence 0.7; flip 1; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136638 | 808/1512 | 53.44% | 1.092215 |
| Stock logistic; confidence 0.7; flip 1; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136638 | 809/1512 | 53.51% | 1.092152 |
| Stock logistic; confidence 0.7; flip 1; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136933 | 810/1512 | 53.57% | 1.091956 |
| Stock logistic; confidence 0.7; flip 1; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136933 | 810/1512 | 53.57% | 1.091956 |
| Stock logistic; confidence 0.7; flip 1.5; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136421 | 808/1512 | 53.44% | 1.090696 |
| Stock logistic; confidence 0.7; flip 1.5; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136421 | 809/1512 | 53.51% | 1.090633 |
| Stock logistic; confidence 0.7; flip 1.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136716 | 810/1512 | 53.57% | 1.090437 |
| Stock logistic; confidence 0.7; flip 1.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136716 | 810/1512 | 53.57% | 1.090437 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136330 | 808/1512 | 53.44% | 1.091072 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136330 | 809/1512 | 53.51% | 1.091002 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136658 | 810/1512 | 53.57% | 1.090784 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136658 | 810/1512 | 53.57% | 1.090784 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136620 | 808/1512 | 53.44% | 1.092220 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136620 | 809/1512 | 53.51% | 1.092143 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136980 | 810/1512 | 53.57% | 1.091904 |
| Stock logistic; confidence 0.7; flip 1.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136980 | 810/1512 | 53.57% | 1.091904 |
| Stock logistic; confidence 0.7; flip 2; keep 0.75; cap q 0.25 | 614/1116 | 55.02% | 1.136403 | 808/1512 | 53.44% | 1.090701 |
| Stock logistic; confidence 0.7; flip 2; keep 0.75; cap q 0.5 | 614/1116 | 55.02% | 1.136403 | 809/1512 | 53.51% | 1.090624 |
| Stock logistic; confidence 0.7; flip 2; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136763 | 810/1512 | 53.57% | 1.090385 |
| Stock logistic; confidence 0.7; flip 2; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136763 | 810/1512 | 53.57% | 1.090385 |
| Stock logistic; confidence 0.7; flip 2; keep 1; cap q 0.25 | 614/1116 | 55.02% | 1.136312 | 808/1512 | 53.44% | 1.091077 |
| Stock logistic; confidence 0.7; flip 2; keep 1; cap q 0.5 | 614/1116 | 55.02% | 1.136312 | 809/1512 | 53.51% | 1.090993 |
| Stock logistic; confidence 0.7; flip 2; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136705 | 810/1512 | 53.57% | 1.090732 |
| Stock logistic; confidence 0.7; flip 2; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136705 | 810/1512 | 53.57% | 1.090732 |
| Stock logistic; confidence 0.7; flip 2; keep 1.25; cap q 0.25 | 614/1116 | 55.02% | 1.136602 | 808/1512 | 53.44% | 1.092225 |
| Stock logistic; confidence 0.7; flip 2; keep 1.25; cap q 0.5 | 614/1116 | 55.02% | 1.136602 | 809/1512 | 53.51% | 1.092134 |
| Stock logistic; confidence 0.7; flip 2; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.137027 | 810/1512 | 53.57% | 1.091851 |
| Stock logistic; confidence 0.7; flip 2; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.137027 | 810/1512 | 53.57% | 1.091851 |
| Stock logistic; confidence 0.75; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090651 |
| Stock logistic; confidence 0.75; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090654 |
| Stock logistic; confidence 0.75; flip 0.25; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136573 | 810/1512 | 53.57% | 1.090567 |
| Stock logistic; confidence 0.75; flip 0.25; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136573 | 810/1512 | 53.57% | 1.090567 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091019 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091023 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136509 | 810/1512 | 53.57% | 1.090914 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136509 | 810/1512 | 53.57% | 1.090914 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092159 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092164 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136825 | 810/1512 | 53.57% | 1.092033 |
| Stock logistic; confidence 0.75; flip 0.25; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136825 | 810/1512 | 53.57% | 1.092033 |
| Stock logistic; confidence 0.75; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090646 |
| Stock logistic; confidence 0.75; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090650 |
| Stock logistic; confidence 0.75; flip 0.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136591 | 810/1512 | 53.57% | 1.090541 |
| Stock logistic; confidence 0.75; flip 0.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136591 | 810/1512 | 53.57% | 1.090541 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091014 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091018 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136526 | 810/1512 | 53.57% | 1.090888 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136526 | 810/1512 | 53.57% | 1.090888 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092154 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092159 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136843 | 810/1512 | 53.57% | 1.092007 |
| Stock logistic; confidence 0.75; flip 0.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136843 | 810/1512 | 53.57% | 1.092007 |
| Stock logistic; confidence 0.75; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090640 |
| Stock logistic; confidence 0.75; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090645 |
| Stock logistic; confidence 0.75; flip 0.75; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136608 | 810/1512 | 53.57% | 1.090514 |
| Stock logistic; confidence 0.75; flip 0.75; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136608 | 810/1512 | 53.57% | 1.090514 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091008 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091014 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136543 | 810/1512 | 53.57% | 1.090861 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136543 | 810/1512 | 53.57% | 1.090861 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092148 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092154 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136860 | 810/1512 | 53.57% | 1.091980 |
| Stock logistic; confidence 0.75; flip 0.75; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136860 | 810/1512 | 53.57% | 1.091980 |
| Stock logistic; confidence 0.75; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090635 |
| Stock logistic; confidence 0.75; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090640 |
| Stock logistic; confidence 0.75; flip 1; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136625 | 810/1512 | 53.57% | 1.090488 |
| Stock logistic; confidence 0.75; flip 1; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136625 | 810/1512 | 53.57% | 1.090488 |
| Stock logistic; confidence 0.75; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091003 |
| Stock logistic; confidence 0.75; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.091009 |
| Stock logistic; confidence 0.75; flip 1; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136561 | 810/1512 | 53.57% | 1.090835 |
| Stock logistic; confidence 0.75; flip 1; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136561 | 810/1512 | 53.57% | 1.090835 |
| Stock logistic; confidence 0.75; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092143 |
| Stock logistic; confidence 0.75; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092150 |
| Stock logistic; confidence 0.75; flip 1; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136877 | 810/1512 | 53.57% | 1.091954 |
| Stock logistic; confidence 0.75; flip 1; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136877 | 810/1512 | 53.57% | 1.091954 |
| Stock logistic; confidence 0.75; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090624 |
| Stock logistic; confidence 0.75; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090631 |
| Stock logistic; confidence 0.75; flip 1.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136660 | 810/1512 | 53.57% | 1.090435 |
| Stock logistic; confidence 0.75; flip 1.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136660 | 810/1512 | 53.57% | 1.090435 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.090992 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.090999 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136595 | 810/1512 | 53.57% | 1.090782 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136595 | 810/1512 | 53.57% | 1.090782 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092132 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092140 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136912 | 810/1512 | 53.57% | 1.091901 |
| Stock logistic; confidence 0.75; flip 1.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136912 | 810/1512 | 53.57% | 1.091901 |
| Stock logistic; confidence 0.75; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090613 |
| Stock logistic; confidence 0.75; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 809/1512 | 53.51% | 1.090621 |
| Stock logistic; confidence 0.75; flip 2; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136695 | 810/1512 | 53.57% | 1.090382 |
| Stock logistic; confidence 0.75; flip 2; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136695 | 810/1512 | 53.57% | 1.090382 |
| Stock logistic; confidence 0.75; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.090981 |
| Stock logistic; confidence 0.75; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 809/1512 | 53.51% | 1.090990 |
| Stock logistic; confidence 0.75; flip 2; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136630 | 810/1512 | 53.57% | 1.090729 |
| Stock logistic; confidence 0.75; flip 2; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136630 | 810/1512 | 53.57% | 1.090729 |
| Stock logistic; confidence 0.75; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092121 |
| Stock logistic; confidence 0.75; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 809/1512 | 53.51% | 1.092131 |
| Stock logistic; confidence 0.75; flip 2; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136947 | 810/1512 | 53.57% | 1.091848 |
| Stock logistic; confidence 0.75; flip 2; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136947 | 810/1512 | 53.57% | 1.091848 |
| Stock logistic; confidence 0.8; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090659 |
| Stock logistic; confidence 0.8; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090662 |
| Stock logistic; confidence 0.8; flip 0.25; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136573 | 808/1512 | 53.44% | 1.090662 |
| Stock logistic; confidence 0.8; flip 0.25; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136573 | 808/1512 | 53.44% | 1.090662 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091029 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091033 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136509 | 808/1512 | 53.44% | 1.091033 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136509 | 808/1512 | 53.44% | 1.091033 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092171 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092175 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136825 | 808/1512 | 53.44% | 1.092175 |
| Stock logistic; confidence 0.8; flip 0.25; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136825 | 808/1512 | 53.44% | 1.092175 |
| Stock logistic; confidence 0.8; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090655 |
| Stock logistic; confidence 0.8; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090659 |
| Stock logistic; confidence 0.8; flip 0.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136591 | 808/1512 | 53.44% | 1.090659 |
| Stock logistic; confidence 0.8; flip 0.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136591 | 808/1512 | 53.44% | 1.090659 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091025 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091030 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136526 | 808/1512 | 53.44% | 1.091030 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136526 | 808/1512 | 53.44% | 1.091030 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092167 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092172 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136843 | 808/1512 | 53.44% | 1.092172 |
| Stock logistic; confidence 0.8; flip 0.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136843 | 808/1512 | 53.44% | 1.092172 |
| Stock logistic; confidence 0.8; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090652 |
| Stock logistic; confidence 0.8; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090656 |
| Stock logistic; confidence 0.8; flip 0.75; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136608 | 808/1512 | 53.44% | 1.090656 |
| Stock logistic; confidence 0.8; flip 0.75; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136608 | 808/1512 | 53.44% | 1.090656 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091022 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091027 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136543 | 808/1512 | 53.44% | 1.091027 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136543 | 808/1512 | 53.44% | 1.091027 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092164 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092169 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136860 | 808/1512 | 53.44% | 1.092169 |
| Stock logistic; confidence 0.8; flip 0.75; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136860 | 808/1512 | 53.44% | 1.092169 |
| Stock logistic; confidence 0.8; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090648 |
| Stock logistic; confidence 0.8; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090653 |
| Stock logistic; confidence 0.8; flip 1; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136625 | 808/1512 | 53.44% | 1.090653 |
| Stock logistic; confidence 0.8; flip 1; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136625 | 808/1512 | 53.44% | 1.090653 |
| Stock logistic; confidence 0.8; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091018 |
| Stock logistic; confidence 0.8; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091024 |
| Stock logistic; confidence 0.8; flip 1; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136561 | 808/1512 | 53.44% | 1.091024 |
| Stock logistic; confidence 0.8; flip 1; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136561 | 808/1512 | 53.44% | 1.091024 |
| Stock logistic; confidence 0.8; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092160 |
| Stock logistic; confidence 0.8; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092167 |
| Stock logistic; confidence 0.8; flip 1; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136877 | 808/1512 | 53.44% | 1.092167 |
| Stock logistic; confidence 0.8; flip 1; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136877 | 808/1512 | 53.44% | 1.092167 |
| Stock logistic; confidence 0.8; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090641 |
| Stock logistic; confidence 0.8; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090648 |
| Stock logistic; confidence 0.8; flip 1.5; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136660 | 808/1512 | 53.44% | 1.090648 |
| Stock logistic; confidence 0.8; flip 1.5; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136660 | 808/1512 | 53.44% | 1.090648 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091011 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091018 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136595 | 808/1512 | 53.44% | 1.091018 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136595 | 808/1512 | 53.44% | 1.091018 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092153 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092161 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136912 | 808/1512 | 53.44% | 1.092161 |
| Stock logistic; confidence 0.8; flip 1.5; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136912 | 808/1512 | 53.44% | 1.092161 |
| Stock logistic; confidence 0.8; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090634 |
| Stock logistic; confidence 0.8; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 808/1512 | 53.44% | 1.090642 |
| Stock logistic; confidence 0.8; flip 2; keep 0.75; cap q 0.75 | 612/1116 | 54.84% | 1.136695 | 808/1512 | 53.44% | 1.090642 |
| Stock logistic; confidence 0.8; flip 2; keep 0.75; cap q 1 | 612/1116 | 54.84% | 1.136695 | 808/1512 | 53.44% | 1.090642 |
| Stock logistic; confidence 0.8; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091004 |
| Stock logistic; confidence 0.8; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 808/1512 | 53.44% | 1.091013 |
| Stock logistic; confidence 0.8; flip 2; keep 1; cap q 0.75 | 612/1116 | 54.84% | 1.136630 | 808/1512 | 53.44% | 1.091013 |
| Stock logistic; confidence 0.8; flip 2; keep 1; cap q 1 | 612/1116 | 54.84% | 1.136630 | 808/1512 | 53.44% | 1.091013 |
| Stock logistic; confidence 0.8; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092146 |
| Stock logistic; confidence 0.8; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 808/1512 | 53.44% | 1.092155 |
| Stock logistic; confidence 0.8; flip 2; keep 1.25; cap q 0.75 | 612/1116 | 54.84% | 1.136947 | 808/1512 | 53.44% | 1.092155 |
| Stock logistic; confidence 0.8; flip 2; keep 1.25; cap q 1 | 612/1116 | 54.84% | 1.136947 | 808/1512 | 53.44% | 1.092155 |
| Stock logistic; confidence 0.9; flip 0.25; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.25; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.25; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.25; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.25; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.75; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.75; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.75; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.75; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 0.75; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1.5; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1.5; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1.5; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1.5; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 1.5; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 2; keep 0.75; cap q 0.25 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 2; keep 0.75; cap q 0.5 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 2; keep 0.75; cap q 0.75 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 2; keep 0.75; cap q 1 | 613/1116 | 54.93% | 1.136504 | 807/1512 | 53.37% | 1.090673 |
| Stock logistic; confidence 0.9; flip 2; keep 1; cap q 0.25 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 2; keep 1; cap q 0.5 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 2; keep 1; cap q 0.75 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 2; keep 1; cap q 1 | 613/1116 | 54.93% | 1.136422 | 807/1512 | 53.37% | 1.091047 |
| Stock logistic; confidence 0.9; flip 2; keep 1.25; cap q 0.25 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 2; keep 1.25; cap q 0.5 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 2; keep 1.25; cap q 0.75 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |
| Stock logistic; confidence 0.9; flip 2; keep 1.25; cap q 1 | 613/1116 | 54.93% | 1.136721 | 807/1512 | 53.37% | 1.092192 |

Best strict qualifier: ('CatBoost direction; confidence 0.65; flip 2; keep 0.75; cap q 1', ((1.1357557929435849, 616, 1116), (1.0906897913776459, 808, 1512))).
Live model unchanged.
