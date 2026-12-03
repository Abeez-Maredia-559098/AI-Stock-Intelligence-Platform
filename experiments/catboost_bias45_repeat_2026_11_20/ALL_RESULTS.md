# Distinct repeat: robust residual calibration and additive corrections

Uses the previous experiment's frozen forecast/data snapshot, SHA256 06bc6f54b052e6f97a3f67fe9321ca2b85d3de8f7da54cea381d58dd7cfeeace. Baseline reproduced exactly. Earlier 2024-11-06–2025-08-08 (1116 forecasts); later 2025-11-05–2026-11-05 (1512 forecasts). Same original six stocks and next-session open-to-close target. No new data downloads, model refits, or live-model changes.

Global bias is the median daily stock-median residual; stock bias is the individual stock median residual at each candidate slope. All corrections, thresholds and group boundaries use pre-evaluation training/calibration rows. Fixed alternatives are selected on reused evaluation dates and are exploratory, not fresh validation. Strict qualifiers must increase correct directions and lower MAE in EACH period; rank qualifiers by total correct calls, then pooled MAE.

Tested 6683 alternatives; 0 strict qualifiers.

| Candidate | Earlier correct | Earlier accuracy | Earlier MAE (pp) | Later correct | Later accuracy | Later MAE (pp) |
|---|---:|---:|---:|---:|---:|---:|
| **RETAINED BASELINE: Baseline: global/stock bias 45/55, flip 6x, CB 0.925, keep 1** | **639/1116** | **57.26%** | **1.130359** | **833/1512** | **55.09%** | **1.086549** |
| Zero return | 2/1116 | 0.18% | 1.140117 | 4/1512 | 0.26% | 1.092928 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 537/1116 | 48.12% | 1.190829 | 793/1512 | 52.45% | 1.101963 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 537/1116 | 48.12% | 1.193083 | 793/1512 | 52.45% | 1.102275 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 537/1116 | 48.12% | 1.195449 | 793/1512 | 52.45% | 1.102627 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 537/1116 | 48.12% | 1.206789 | 793/1512 | 52.45% | 1.109911 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 537/1116 | 48.12% | 1.209043 | 793/1512 | 52.45% | 1.110223 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 537/1116 | 48.12% | 1.211410 | 793/1512 | 52.45% | 1.110575 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 537/1116 | 48.12% | 1.223640 | 793/1512 | 52.45% | 1.118805 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 537/1116 | 48.12% | 1.225894 | 793/1512 | 52.45% | 1.119117 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 537/1116 | 48.12% | 1.228260 | 793/1512 | 52.45% | 1.119469 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 535/1116 | 47.94% | 1.178556 | 793/1512 | 52.45% | 1.095170 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 535/1116 | 47.94% | 1.180283 | 793/1512 | 52.45% | 1.095274 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 535/1116 | 47.94% | 1.182157 | 793/1512 | 52.45% | 1.095412 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 535/1116 | 47.94% | 1.192069 | 793/1512 | 52.45% | 1.100049 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 535/1116 | 47.94% | 1.193796 | 793/1512 | 52.45% | 1.100153 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 535/1116 | 47.94% | 1.195670 | 793/1512 | 52.45% | 1.100291 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 535/1116 | 47.94% | 1.206336 | 793/1512 | 52.45% | 1.106012 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 535/1116 | 47.94% | 1.208062 | 793/1512 | 52.45% | 1.106116 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 535/1116 | 47.94% | 1.209936 | 793/1512 | 52.45% | 1.106254 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.168012 | 796/1512 | 52.65% | 1.090692 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.169356 | 796/1512 | 52.65% | 1.090676 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.170755 | 796/1512 | 52.65% | 1.090684 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.178274 | 796/1512 | 52.65% | 1.093184 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.179617 | 796/1512 | 52.65% | 1.093168 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.181016 | 796/1512 | 52.65% | 1.093175 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.190262 | 796/1512 | 52.65% | 1.096085 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.191606 | 796/1512 | 52.65% | 1.096069 |
| Residual q 0.4; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.193005 | 796/1512 | 52.65% | 1.096076 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 537/1116 | 48.12% | 1.191255 | 793/1512 | 52.45% | 1.108446 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 537/1116 | 48.12% | 1.193420 | 793/1512 | 52.45% | 1.108966 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 537/1116 | 48.12% | 1.195669 | 793/1512 | 52.45% | 1.109537 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 537/1116 | 48.12% | 1.207411 | 793/1512 | 52.45% | 1.118326 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 537/1116 | 48.12% | 1.209576 | 793/1512 | 52.45% | 1.118846 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 537/1116 | 48.12% | 1.211825 | 793/1512 | 52.45% | 1.119417 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 537/1116 | 48.12% | 1.225482 | 793/1512 | 52.45% | 1.129617 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 537/1116 | 48.12% | 1.227647 | 793/1512 | 52.45% | 1.130137 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 537/1116 | 48.12% | 1.229896 | 793/1512 | 52.45% | 1.130708 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 535/1116 | 47.94% | 1.179000 | 794/1512 | 52.51% | 1.098922 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 535/1116 | 47.94% | 1.180695 | 794/1512 | 52.51% | 1.099163 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 535/1116 | 47.94% | 1.182495 | 794/1512 | 52.51% | 1.099449 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 535/1116 | 47.94% | 1.192512 | 794/1512 | 52.51% | 1.105322 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 535/1116 | 47.94% | 1.194207 | 794/1512 | 52.51% | 1.105562 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 535/1116 | 47.94% | 1.196008 | 794/1512 | 52.51% | 1.105849 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 535/1116 | 47.94% | 1.207254 | 794/1512 | 52.51% | 1.112828 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 535/1116 | 47.94% | 1.208948 | 794/1512 | 52.51% | 1.113069 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 535/1116 | 47.94% | 1.210749 | 794/1512 | 52.51% | 1.113356 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.168070 | 794/1512 | 52.51% | 1.092561 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.169416 | 794/1512 | 52.51% | 1.092655 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.170792 | 794/1512 | 52.51% | 1.092760 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.178638 | 794/1512 | 52.51% | 1.095693 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.179985 | 794/1512 | 52.51% | 1.095786 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.181360 | 794/1512 | 52.51% | 1.095892 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.190705 | 794/1512 | 52.51% | 1.099730 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.192051 | 794/1512 | 52.51% | 1.099824 |
| Residual q 0.4; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.193426 | 794/1512 | 52.51% | 1.099930 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.193657 | 793/1512 | 52.45% | 1.118114 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 538/1116 | 48.21% | 1.195788 | 793/1512 | 52.45% | 1.118876 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.197993 | 793/1512 | 52.45% | 1.119709 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.211545 | 793/1512 | 52.45% | 1.130771 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 538/1116 | 48.21% | 1.213676 | 793/1512 | 52.45% | 1.131533 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.215881 | 793/1512 | 52.45% | 1.132365 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.230497 | 793/1512 | 52.45% | 1.145301 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 538/1116 | 48.21% | 1.232628 | 793/1512 | 52.45% | 1.146063 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.234833 | 793/1512 | 52.45% | 1.146895 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 534/1116 | 47.85% | 1.181284 | 794/1512 | 52.51% | 1.105697 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 534/1116 | 47.85% | 1.182945 | 794/1512 | 52.51% | 1.106120 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 534/1116 | 47.85% | 1.184692 | 794/1512 | 52.51% | 1.106600 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 534/1116 | 47.85% | 1.195435 | 794/1512 | 52.51% | 1.114174 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 534/1116 | 47.85% | 1.197096 | 794/1512 | 52.51% | 1.114597 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 534/1116 | 47.85% | 1.198844 | 794/1512 | 52.51% | 1.115077 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 534/1116 | 47.85% | 1.211734 | 794/1512 | 52.51% | 1.123927 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 534/1116 | 47.85% | 1.213395 | 794/1512 | 52.51% | 1.124350 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 534/1116 | 47.85% | 1.215143 | 794/1512 | 52.51% | 1.124830 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.170288 | 794/1512 | 52.51% | 1.096731 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.171578 | 794/1512 | 52.51% | 1.096972 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.172906 | 794/1512 | 52.51% | 1.097228 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.181254 | 794/1512 | 52.51% | 1.101319 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.182544 | 794/1512 | 52.51% | 1.101560 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.183872 | 794/1512 | 52.51% | 1.101816 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.193931 | 794/1512 | 52.51% | 1.106877 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.195221 | 794/1512 | 52.51% | 1.107117 |
| Residual q 0.4; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.196550 | 794/1512 | 52.51% | 1.107373 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.190173 | 810/1512 | 53.57% | 1.100370 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 538/1116 | 48.21% | 1.192504 | 810/1512 | 53.57% | 1.100596 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.194981 | 810/1512 | 53.57% | 1.100857 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.205243 | 810/1512 | 53.57% | 1.107671 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 538/1116 | 48.21% | 1.207574 | 810/1512 | 53.57% | 1.107897 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.210051 | 810/1512 | 53.57% | 1.108158 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.221826 | 810/1512 | 53.57% | 1.115907 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 538/1116 | 48.21% | 1.224158 | 810/1512 | 53.57% | 1.116133 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.226635 | 810/1512 | 53.57% | 1.116394 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.178089 | 821/1512 | 54.30% | 1.093977 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 536/1116 | 48.03% | 1.179910 | 821/1512 | 54.30% | 1.094023 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.181850 | 821/1512 | 54.30% | 1.094098 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.190669 | 821/1512 | 54.30% | 1.098520 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 536/1116 | 48.03% | 1.192490 | 821/1512 | 54.30% | 1.098566 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.194430 | 821/1512 | 54.30% | 1.098641 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.204467 | 821/1512 | 54.30% | 1.104163 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 536/1116 | 48.03% | 1.206288 | 821/1512 | 54.30% | 1.104209 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.208228 | 821/1512 | 54.30% | 1.104284 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.167418 | 826/1512 | 54.63% | 1.089880 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.168775 | 826/1512 | 54.63% | 1.089820 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.170181 | 826/1512 | 54.63% | 1.089769 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.177384 | 826/1512 | 54.63% | 1.092236 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.178741 | 826/1512 | 54.63% | 1.092176 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.180147 | 826/1512 | 54.63% | 1.092125 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.188795 | 826/1512 | 54.63% | 1.094941 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.190152 | 826/1512 | 54.63% | 1.094881 |
| Residual q 0.4; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.191558 | 826/1512 | 54.63% | 1.094830 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 537/1116 | 48.12% | 1.187702 | 793/1512 | 52.45% | 1.101955 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 537/1116 | 48.12% | 1.189956 | 793/1512 | 52.45% | 1.102256 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 537/1116 | 48.12% | 1.192301 | 793/1512 | 52.45% | 1.102600 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 537/1116 | 48.12% | 1.202886 | 793/1512 | 52.45% | 1.109897 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 537/1116 | 48.12% | 1.205139 | 793/1512 | 52.45% | 1.110198 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 537/1116 | 48.12% | 1.207484 | 793/1512 | 52.45% | 1.110542 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 537/1116 | 48.12% | 1.219090 | 793/1512 | 52.45% | 1.118883 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 537/1116 | 48.12% | 1.221344 | 793/1512 | 52.45% | 1.119184 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 537/1116 | 48.12% | 1.223689 | 793/1512 | 52.45% | 1.119527 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 535/1116 | 47.94% | 1.175938 | 795/1512 | 52.58% | 1.095188 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 535/1116 | 47.94% | 1.177706 | 795/1512 | 52.58% | 1.095285 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 535/1116 | 47.94% | 1.179562 | 795/1512 | 52.58% | 1.095415 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 535/1116 | 47.94% | 1.188604 | 795/1512 | 52.58% | 1.100146 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 535/1116 | 47.94% | 1.190372 | 795/1512 | 52.58% | 1.100244 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 535/1116 | 47.94% | 1.192228 | 795/1512 | 52.58% | 1.100373 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 535/1116 | 47.94% | 1.202320 | 795/1512 | 52.58% | 1.106111 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 535/1116 | 47.94% | 1.204088 | 795/1512 | 52.58% | 1.106209 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 535/1116 | 47.94% | 1.205944 | 795/1512 | 52.58% | 1.106338 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.165807 | 798/1512 | 52.78% | 1.090706 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.167116 | 798/1512 | 52.78% | 1.090685 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.168505 | 798/1512 | 52.78% | 1.090683 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.175519 | 798/1512 | 52.78% | 1.093229 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.176829 | 798/1512 | 52.78% | 1.093208 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.178218 | 798/1512 | 52.78% | 1.093206 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.186817 | 798/1512 | 52.78% | 1.096180 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.188127 | 798/1512 | 52.78% | 1.096160 |
| Residual q 0.4; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.189516 | 798/1512 | 52.78% | 1.096157 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.185951 | 793/1512 | 52.45% | 1.105611 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 538/1116 | 48.21% | 1.188169 | 793/1512 | 52.45% | 1.106015 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.190458 | 793/1512 | 52.45% | 1.106470 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.200840 | 793/1512 | 52.45% | 1.114592 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 538/1116 | 48.21% | 1.203058 | 793/1512 | 52.45% | 1.114996 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.205347 | 793/1512 | 52.45% | 1.115451 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.217058 | 793/1512 | 52.45% | 1.124873 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 538/1116 | 48.21% | 1.219276 | 793/1512 | 52.45% | 1.125277 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.221565 | 793/1512 | 52.45% | 1.125732 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 534/1116 | 47.85% | 1.174525 | 794/1512 | 52.51% | 1.096982 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 534/1116 | 47.85% | 1.176237 | 794/1512 | 52.51% | 1.097153 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 534/1116 | 47.85% | 1.178042 | 794/1512 | 52.51% | 1.097365 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 534/1116 | 47.85% | 1.186932 | 794/1512 | 52.51% | 1.102729 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 534/1116 | 47.85% | 1.188645 | 794/1512 | 52.51% | 1.102900 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 534/1116 | 47.85% | 1.190450 | 794/1512 | 52.51% | 1.103112 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 534/1116 | 47.85% | 1.200722 | 794/1512 | 52.51% | 1.109646 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 534/1116 | 47.85% | 1.202434 | 794/1512 | 52.51% | 1.109816 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 534/1116 | 47.85% | 1.204239 | 794/1512 | 52.51% | 1.110028 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.164678 | 793/1512 | 52.45% | 1.092062 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.165977 | 793/1512 | 52.45% | 1.092109 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.167361 | 793/1512 | 52.45% | 1.092176 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.174510 | 793/1512 | 52.45% | 1.094812 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.175809 | 793/1512 | 52.45% | 1.094858 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.177193 | 793/1512 | 52.45% | 1.094925 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.185622 | 793/1512 | 52.45% | 1.098242 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.186920 | 793/1512 | 52.45% | 1.098289 |
| Residual q 0.4; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.188304 | 793/1512 | 52.45% | 1.098356 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 539/1116 | 48.30% | 1.197843 | 827/1512 | 54.70% | 1.098124 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 539/1116 | 48.30% | 1.200312 | 827/1512 | 54.70% | 1.098284 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 539/1116 | 48.30% | 1.202909 | 827/1512 | 54.70% | 1.098477 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 539/1116 | 48.30% | 1.215613 | 827/1512 | 54.70% | 1.105062 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 539/1116 | 48.30% | 1.218082 | 827/1512 | 54.70% | 1.105222 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 539/1116 | 48.30% | 1.220679 | 827/1512 | 54.70% | 1.105415 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 539/1116 | 48.30% | 1.234912 | 827/1512 | 54.70% | 1.112861 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 539/1116 | 48.30% | 1.237381 | 827/1512 | 54.70% | 1.113021 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 539/1116 | 48.30% | 1.239978 | 827/1512 | 54.70% | 1.113214 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.183436 | 828/1512 | 54.76% | 1.092176 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 536/1116 | 48.03% | 1.185401 | 828/1512 | 54.76% | 1.092163 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.187454 | 828/1512 | 54.76% | 1.092184 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.198166 | 828/1512 | 54.76% | 1.096344 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 536/1116 | 48.03% | 1.200131 | 828/1512 | 54.76% | 1.096331 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.202184 | 828/1512 | 54.76% | 1.096352 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.214096 | 828/1512 | 54.76% | 1.101612 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 536/1116 | 48.03% | 1.216061 | 828/1512 | 54.76% | 1.101598 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.218114 | 828/1512 | 54.76% | 1.101619 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 537/1116 | 48.12% | 1.171362 | 828/1512 | 54.76% | 1.088556 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 537/1116 | 48.12% | 1.172834 | 828/1512 | 54.76% | 1.088414 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 537/1116 | 48.12% | 1.174378 | 828/1512 | 54.76% | 1.088302 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 537/1116 | 48.12% | 1.182218 | 828/1512 | 54.76% | 1.090701 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 537/1116 | 48.12% | 1.183690 | 828/1512 | 54.76% | 1.090559 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 537/1116 | 48.12% | 1.185233 | 828/1512 | 54.76% | 1.090447 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 537/1116 | 48.12% | 1.195115 | 828/1512 | 54.76% | 1.093243 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 537/1116 | 48.12% | 1.196587 | 828/1512 | 54.76% | 1.093101 |
| Residual q 0.4; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 537/1116 | 48.12% | 1.198131 | 828/1512 | 54.76% | 1.092989 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.197908 | 827/1512 | 54.70% | 1.099096 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 538/1116 | 48.21% | 1.200390 | 827/1512 | 54.70% | 1.099282 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.202968 | 827/1512 | 54.70% | 1.099506 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.215898 | 827/1512 | 54.70% | 1.106217 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 538/1116 | 48.21% | 1.218380 | 827/1512 | 54.70% | 1.106404 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.220958 | 827/1512 | 54.70% | 1.106627 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.235541 | 827/1512 | 54.70% | 1.114259 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 538/1116 | 48.21% | 1.238023 | 827/1512 | 54.70% | 1.114446 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.240601 | 827/1512 | 54.70% | 1.114669 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 535/1116 | 47.94% | 1.183569 | 829/1512 | 54.83% | 1.092873 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 535/1116 | 47.94% | 1.185532 | 829/1512 | 54.83% | 1.092885 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 535/1116 | 47.94% | 1.187570 | 829/1512 | 54.83% | 1.092933 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 535/1116 | 47.94% | 1.198374 | 829/1512 | 54.83% | 1.097231 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 535/1116 | 47.94% | 1.200337 | 829/1512 | 54.83% | 1.097244 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 535/1116 | 47.94% | 1.202375 | 829/1512 | 54.83% | 1.097292 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 535/1116 | 47.94% | 1.214454 | 829/1512 | 54.83% | 1.102694 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 535/1116 | 47.94% | 1.216417 | 829/1512 | 54.83% | 1.102706 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 535/1116 | 47.94% | 1.218455 | 829/1512 | 54.83% | 1.102755 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.171551 | 828/1512 | 54.76% | 1.089058 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.173000 | 828/1512 | 54.76% | 1.088941 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.174544 | 828/1512 | 54.76% | 1.088857 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.182448 | 828/1512 | 54.76% | 1.091306 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.183897 | 828/1512 | 54.76% | 1.091188 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.185441 | 828/1512 | 54.76% | 1.091104 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.195364 | 828/1512 | 54.76% | 1.093949 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.196813 | 828/1512 | 54.76% | 1.093832 |
| Residual q 0.4; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.198357 | 828/1512 | 54.76% | 1.093748 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.198252 | 826/1512 | 54.63% | 1.100049 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 538/1116 | 48.21% | 1.200739 | 826/1512 | 54.63% | 1.100259 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.203292 | 826/1512 | 54.63% | 1.100511 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.216461 | 826/1512 | 54.63% | 1.107348 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 538/1116 | 48.21% | 1.218948 | 826/1512 | 54.63% | 1.107558 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.221501 | 826/1512 | 54.63% | 1.107810 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.236622 | 826/1512 | 54.63% | 1.115626 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 538/1116 | 48.21% | 1.239109 | 826/1512 | 54.63% | 1.115836 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.241662 | 826/1512 | 54.63% | 1.116088 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 534/1116 | 47.85% | 1.183819 | 828/1512 | 54.76% | 1.093537 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 534/1116 | 47.85% | 1.185782 | 828/1512 | 54.76% | 1.093572 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 534/1116 | 47.85% | 1.187809 | 828/1512 | 54.76% | 1.093648 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 534/1116 | 47.85% | 1.198820 | 828/1512 | 54.76% | 1.098100 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 534/1116 | 47.85% | 1.200783 | 828/1512 | 54.76% | 1.098135 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 534/1116 | 47.85% | 1.202810 | 828/1512 | 54.76% | 1.098211 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 534/1116 | 47.85% | 1.215389 | 828/1512 | 54.76% | 1.103720 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 534/1116 | 47.85% | 1.217352 | 828/1512 | 54.76% | 1.103755 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 534/1116 | 47.85% | 1.219379 | 828/1512 | 54.76% | 1.103831 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 536/1116 | 48.03% | 1.171829 | 828/1512 | 54.76% | 1.089525 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 536/1116 | 48.03% | 1.173295 | 828/1512 | 54.76% | 1.089437 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 536/1116 | 48.03% | 1.174852 | 828/1512 | 54.76% | 1.089368 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 536/1116 | 48.03% | 1.182767 | 828/1512 | 54.76% | 1.091862 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 536/1116 | 48.03% | 1.184233 | 828/1512 | 54.76% | 1.091774 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 536/1116 | 48.03% | 1.185791 | 828/1512 | 54.76% | 1.091705 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 536/1116 | 48.03% | 1.195910 | 828/1512 | 54.76% | 1.094607 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 536/1116 | 48.03% | 1.197376 | 828/1512 | 54.76% | 1.094518 |
| Residual q 0.4; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 536/1116 | 48.03% | 1.198933 | 828/1512 | 54.76% | 1.094449 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 546/1116 | 48.92% | 1.178270 | 794/1512 | 52.51% | 1.098832 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 546/1116 | 48.92% | 1.179988 | 794/1512 | 52.51% | 1.099058 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 546/1116 | 48.92% | 1.181828 | 794/1512 | 52.51% | 1.099314 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 546/1116 | 48.92% | 1.191606 | 794/1512 | 52.51% | 1.105823 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 546/1116 | 48.92% | 1.193323 | 794/1512 | 52.51% | 1.106049 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 546/1116 | 48.92% | 1.195164 | 794/1512 | 52.51% | 1.106305 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 546/1116 | 48.92% | 1.206008 | 794/1512 | 52.51% | 1.113638 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 546/1116 | 48.92% | 1.207726 | 794/1512 | 52.51% | 1.113865 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 546/1116 | 48.92% | 1.209566 | 794/1512 | 52.51% | 1.114120 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 541/1116 | 48.48% | 1.164684 | 796/1512 | 52.65% | 1.092939 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 541/1116 | 48.48% | 1.165815 | 796/1512 | 52.65% | 1.092959 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 541/1116 | 48.48% | 1.167006 | 796/1512 | 52.65% | 1.092993 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 541/1116 | 48.48% | 1.174314 | 796/1512 | 52.65% | 1.096565 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 541/1116 | 48.48% | 1.175445 | 796/1512 | 52.65% | 1.096585 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 541/1116 | 48.48% | 1.176636 | 796/1512 | 52.65% | 1.096618 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 541/1116 | 48.48% | 1.185502 | 796/1512 | 52.65% | 1.101307 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 541/1116 | 48.48% | 1.186632 | 796/1512 | 52.65% | 1.101327 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 541/1116 | 48.48% | 1.187824 | 796/1512 | 52.65% | 1.101360 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.153506 | 807/1512 | 53.37% | 1.089130 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 542/1116 | 48.57% | 1.154115 | 807/1512 | 53.37% | 1.089034 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.154844 | 807/1512 | 53.37% | 1.088976 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.159639 | 807/1512 | 53.37% | 1.090725 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 542/1116 | 48.57% | 1.160248 | 807/1512 | 53.37% | 1.090629 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.160977 | 807/1512 | 53.37% | 1.090571 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.167173 | 807/1512 | 53.37% | 1.092855 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 542/1116 | 48.57% | 1.167782 | 807/1512 | 53.37% | 1.092760 |
| Residual q 0.4; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.168511 | 807/1512 | 53.37% | 1.092702 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 548/1116 | 49.10% | 1.178246 | 794/1512 | 52.51% | 1.104633 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 548/1116 | 49.10% | 1.179900 | 794/1512 | 52.51% | 1.105073 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 548/1116 | 49.10% | 1.181693 | 794/1512 | 52.51% | 1.105537 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 548/1116 | 49.10% | 1.191864 | 794/1512 | 52.51% | 1.113229 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 548/1116 | 49.10% | 1.193519 | 794/1512 | 52.51% | 1.113669 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 548/1116 | 49.10% | 1.195311 | 794/1512 | 52.51% | 1.114133 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 548/1116 | 49.10% | 1.206499 | 794/1512 | 52.51% | 1.122904 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 548/1116 | 49.10% | 1.208154 | 794/1512 | 52.51% | 1.123344 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 548/1116 | 49.10% | 1.209946 | 794/1512 | 52.51% | 1.123808 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 538/1116 | 48.21% | 1.164489 | 794/1512 | 52.51% | 1.095668 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 538/1116 | 48.21% | 1.165593 | 794/1512 | 52.51% | 1.095805 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 538/1116 | 48.21% | 1.166768 | 794/1512 | 52.51% | 1.095963 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 538/1116 | 48.21% | 1.174471 | 794/1512 | 52.51% | 1.100479 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 538/1116 | 48.21% | 1.175575 | 794/1512 | 52.51% | 1.100616 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 538/1116 | 48.21% | 1.176750 | 794/1512 | 52.51% | 1.100773 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 538/1116 | 48.21% | 1.185658 | 794/1512 | 52.51% | 1.106554 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 538/1116 | 48.21% | 1.186762 | 794/1512 | 52.51% | 1.106691 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 538/1116 | 48.21% | 1.187937 | 794/1512 | 52.51% | 1.106849 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 544/1116 | 48.75% | 1.153622 | 789/1512 | 52.18% | 1.089962 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 544/1116 | 48.75% | 1.154250 | 789/1512 | 52.18% | 1.089973 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 544/1116 | 48.75% | 1.154919 | 789/1512 | 52.18% | 1.089997 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 544/1116 | 48.75% | 1.160088 | 789/1512 | 52.18% | 1.091986 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 544/1116 | 48.75% | 1.160716 | 789/1512 | 52.18% | 1.091997 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 544/1116 | 48.75% | 1.161385 | 789/1512 | 52.18% | 1.092021 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 544/1116 | 48.75% | 1.167910 | 789/1512 | 52.18% | 1.094650 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 544/1116 | 48.75% | 1.168538 | 789/1512 | 52.18% | 1.094661 |
| Residual q 0.4; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 544/1116 | 48.75% | 1.169207 | 789/1512 | 52.18% | 1.094685 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 549/1116 | 49.19% | 1.180944 | 794/1512 | 52.51% | 1.113747 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 549/1116 | 49.19% | 1.182560 | 794/1512 | 52.51% | 1.114380 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 549/1116 | 49.19% | 1.184278 | 794/1512 | 52.51% | 1.115075 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 549/1116 | 49.19% | 1.195139 | 794/1512 | 52.51% | 1.125008 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 549/1116 | 49.19% | 1.196755 | 794/1512 | 52.51% | 1.125642 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 549/1116 | 49.19% | 1.198473 | 794/1512 | 52.51% | 1.126337 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 549/1116 | 49.19% | 1.211573 | 794/1512 | 52.51% | 1.137882 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 549/1116 | 49.19% | 1.213189 | 794/1512 | 52.51% | 1.138515 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 549/1116 | 49.19% | 1.214907 | 794/1512 | 52.51% | 1.139211 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 544/1116 | 48.75% | 1.167023 | 794/1512 | 52.51% | 1.101752 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 544/1116 | 48.75% | 1.168120 | 794/1512 | 52.51% | 1.102076 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 544/1116 | 48.75% | 1.169277 | 794/1512 | 52.51% | 1.102420 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 544/1116 | 48.75% | 1.177465 | 794/1512 | 52.51% | 1.108486 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 544/1116 | 48.75% | 1.178562 | 794/1512 | 52.51% | 1.108810 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 544/1116 | 48.75% | 1.179719 | 794/1512 | 52.51% | 1.109154 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 544/1116 | 48.75% | 1.189432 | 794/1512 | 52.51% | 1.116543 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 544/1116 | 48.75% | 1.190529 | 794/1512 | 52.51% | 1.116867 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 544/1116 | 48.75% | 1.191686 | 794/1512 | 52.51% | 1.117211 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 547/1116 | 49.01% | 1.155162 | 789/1512 | 52.18% | 1.093431 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 547/1116 | 49.01% | 1.155824 | 789/1512 | 52.18% | 1.093581 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 547/1116 | 49.01% | 1.156512 | 789/1512 | 52.18% | 1.093749 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 547/1116 | 49.01% | 1.162255 | 789/1512 | 52.18% | 1.096459 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 547/1116 | 49.01% | 1.162917 | 789/1512 | 52.18% | 1.096609 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 547/1116 | 49.01% | 1.163605 | 789/1512 | 52.18% | 1.096777 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 547/1116 | 49.01% | 1.170431 | 789/1512 | 52.18% | 1.100413 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 547/1116 | 49.01% | 1.171093 | 789/1512 | 52.18% | 1.100563 |
| Residual q 0.4; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 547/1116 | 49.01% | 1.171782 | 789/1512 | 52.18% | 1.100731 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 548/1116 | 49.10% | 1.178979 | 828/1512 | 54.76% | 1.097703 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 548/1116 | 49.10% | 1.180832 | 828/1512 | 54.76% | 1.097866 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 548/1116 | 49.10% | 1.182783 | 828/1512 | 54.76% | 1.098047 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 548/1116 | 49.10% | 1.191693 | 828/1512 | 54.76% | 1.104211 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 548/1116 | 49.10% | 1.193546 | 828/1512 | 54.76% | 1.104374 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 548/1116 | 49.10% | 1.195497 | 828/1512 | 54.76% | 1.104556 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 548/1116 | 49.10% | 1.205721 | 828/1512 | 54.76% | 1.111453 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 548/1116 | 49.10% | 1.207574 | 828/1512 | 54.76% | 1.111616 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 548/1116 | 49.10% | 1.209525 | 828/1512 | 54.76% | 1.111798 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.165534 | 828/1512 | 54.76% | 1.091812 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 542/1116 | 48.57% | 1.166754 | 828/1512 | 54.76% | 1.091775 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.168046 | 828/1512 | 54.76% | 1.091763 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.175092 | 828/1512 | 54.76% | 1.095157 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 542/1116 | 48.57% | 1.176312 | 828/1512 | 54.76% | 1.095120 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.177604 | 828/1512 | 54.76% | 1.095108 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.185808 | 828/1512 | 54.76% | 1.099599 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 542/1116 | 48.57% | 1.187028 | 828/1512 | 54.76% | 1.099562 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.188320 | 828/1512 | 54.76% | 1.099550 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 547/1116 | 49.01% | 1.154330 | 823/1512 | 54.43% | 1.088173 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 547/1116 | 49.01% | 1.154990 | 823/1512 | 54.43% | 1.088030 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 547/1116 | 49.01% | 1.155756 | 823/1512 | 54.43% | 1.087903 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 547/1116 | 49.01% | 1.161031 | 823/1512 | 54.43% | 1.089611 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 547/1116 | 49.01% | 1.161691 | 823/1512 | 54.43% | 1.089469 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 547/1116 | 49.01% | 1.162458 | 823/1512 | 54.43% | 1.089341 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 547/1116 | 49.01% | 1.168809 | 823/1512 | 54.43% | 1.091656 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 547/1116 | 49.01% | 1.169469 | 823/1512 | 54.43% | 1.091514 |
| Residual q 0.4; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 547/1116 | 49.01% | 1.170235 | 823/1512 | 54.43% | 1.091387 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 549/1116 | 49.19% | 1.176378 | 796/1512 | 52.65% | 1.098915 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 549/1116 | 49.19% | 1.178114 | 796/1512 | 52.65% | 1.099129 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 549/1116 | 49.19% | 1.179962 | 796/1512 | 52.65% | 1.099373 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 549/1116 | 49.19% | 1.188985 | 796/1512 | 52.65% | 1.105925 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 549/1116 | 49.19% | 1.190720 | 796/1512 | 52.65% | 1.106139 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 549/1116 | 49.19% | 1.192569 | 796/1512 | 52.65% | 1.106383 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 549/1116 | 49.19% | 1.202821 | 796/1512 | 52.65% | 1.113733 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 549/1116 | 49.19% | 1.204557 | 796/1512 | 52.65% | 1.113947 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 549/1116 | 49.19% | 1.206405 | 796/1512 | 52.65% | 1.114192 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.163271 | 801/1512 | 52.98% | 1.092983 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 542/1116 | 48.57% | 1.164451 | 801/1512 | 52.98% | 1.092999 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.165697 | 801/1512 | 52.98% | 1.093031 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.172607 | 801/1512 | 52.98% | 1.096640 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 542/1116 | 48.57% | 1.173787 | 801/1512 | 52.98% | 1.096656 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.175033 | 801/1512 | 52.98% | 1.096689 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.183306 | 801/1512 | 52.98% | 1.101426 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 542/1116 | 48.57% | 1.184486 | 801/1512 | 52.98% | 1.101442 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.185732 | 801/1512 | 52.98% | 1.101474 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 546/1116 | 48.92% | 1.152564 | 815/1512 | 53.90% | 1.089148 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 546/1116 | 48.92% | 1.153161 | 815/1512 | 53.90% | 1.089049 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 546/1116 | 48.92% | 1.153848 | 815/1512 | 53.90% | 1.088981 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 546/1116 | 48.92% | 1.158923 | 815/1512 | 53.90% | 1.090830 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 546/1116 | 48.92% | 1.159521 | 815/1512 | 53.90% | 1.090731 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 546/1116 | 48.92% | 1.160207 | 815/1512 | 53.90% | 1.090663 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 546/1116 | 48.92% | 1.166350 | 815/1512 | 53.90% | 1.093002 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 546/1116 | 48.92% | 1.166947 | 815/1512 | 53.90% | 1.092902 |
| Residual q 0.4; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 546/1116 | 48.92% | 1.167634 | 815/1512 | 53.90% | 1.092835 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 548/1116 | 49.10% | 1.174681 | 794/1512 | 52.51% | 1.102074 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 548/1116 | 49.10% | 1.176362 | 794/1512 | 52.51% | 1.102401 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 548/1116 | 49.10% | 1.178147 | 794/1512 | 52.51% | 1.102757 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 548/1116 | 49.10% | 1.187010 | 794/1512 | 52.51% | 1.109873 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 548/1116 | 49.10% | 1.188690 | 794/1512 | 52.51% | 1.110201 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 548/1116 | 49.10% | 1.190476 | 794/1512 | 52.51% | 1.110556 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 548/1116 | 49.10% | 1.200762 | 794/1512 | 52.51% | 1.118766 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 548/1116 | 49.10% | 1.202443 | 794/1512 | 52.51% | 1.119094 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 548/1116 | 49.10% | 1.204229 | 794/1512 | 52.51% | 1.119450 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.161924 | 794/1512 | 52.51% | 1.094071 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 542/1116 | 48.57% | 1.163024 | 794/1512 | 52.51% | 1.094152 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.164238 | 794/1512 | 52.51% | 1.094254 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.171405 | 794/1512 | 52.51% | 1.098418 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 542/1116 | 48.57% | 1.172504 | 794/1512 | 52.51% | 1.098500 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.173719 | 794/1512 | 52.51% | 1.098601 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.181808 | 794/1512 | 52.51% | 1.103806 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 542/1116 | 48.57% | 1.182907 | 794/1512 | 52.51% | 1.103888 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.184121 | 794/1512 | 52.51% | 1.103989 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.151697 | 790/1512 | 52.25% | 1.089866 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 542/1116 | 48.57% | 1.152295 | 790/1512 | 52.25% | 1.089837 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.152930 | 790/1512 | 52.25% | 1.089811 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.157783 | 790/1512 | 52.25% | 1.091753 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 542/1116 | 48.57% | 1.158381 | 790/1512 | 52.25% | 1.091724 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.159016 | 790/1512 | 52.25% | 1.091698 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.165422 | 790/1512 | 52.25% | 1.094088 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 542/1116 | 48.57% | 1.166021 | 790/1512 | 52.25% | 1.094058 |
| Residual q 0.4; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.166656 | 790/1512 | 52.25% | 1.094033 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 548/1116 | 49.10% | 1.186033 | 829/1512 | 54.83% | 1.095453 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 548/1116 | 49.10% | 1.188038 | 829/1512 | 54.83% | 1.095562 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 548/1116 | 49.10% | 1.190121 | 829/1512 | 54.83% | 1.095692 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 548/1116 | 49.10% | 1.201564 | 829/1512 | 54.83% | 1.101506 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 548/1116 | 49.10% | 1.203569 | 829/1512 | 54.83% | 1.101614 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 548/1116 | 49.10% | 1.205652 | 829/1512 | 54.83% | 1.101745 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 548/1116 | 49.10% | 1.218514 | 829/1512 | 54.83% | 1.108484 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 548/1116 | 49.10% | 1.220519 | 829/1512 | 54.83% | 1.108593 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 548/1116 | 49.10% | 1.222602 | 829/1512 | 54.83% | 1.108723 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 543/1116 | 48.66% | 1.170409 | 829/1512 | 54.83% | 1.090131 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 543/1116 | 48.66% | 1.171779 | 829/1512 | 54.83% | 1.090030 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 543/1116 | 48.66% | 1.173219 | 829/1512 | 54.83% | 1.089966 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 543/1116 | 48.66% | 1.181650 | 829/1512 | 54.83% | 1.093291 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 543/1116 | 48.66% | 1.183020 | 829/1512 | 54.83% | 1.093190 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 543/1116 | 48.66% | 1.184460 | 829/1512 | 54.83% | 1.093126 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 543/1116 | 48.66% | 1.194741 | 829/1512 | 54.83% | 1.097476 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 543/1116 | 48.66% | 1.196111 | 829/1512 | 54.83% | 1.097374 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 543/1116 | 48.66% | 1.197551 | 829/1512 | 54.83% | 1.097311 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 550/1116 | 49.28% | 1.158115 | 824/1512 | 54.50% | 1.087004 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 550/1116 | 49.28% | 1.158896 | 824/1512 | 54.50% | 1.086827 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 550/1116 | 49.28% | 1.159794 | 824/1512 | 54.50% | 1.086667 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 550/1116 | 49.28% | 1.165394 | 824/1512 | 54.50% | 1.088344 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 550/1116 | 49.28% | 1.166175 | 824/1512 | 54.50% | 1.088168 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 550/1116 | 49.28% | 1.167073 | 824/1512 | 54.50% | 1.088008 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 550/1116 | 49.28% | 1.174198 | 824/1512 | 54.50% | 1.090315 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 550/1116 | 49.28% | 1.174979 | 824/1512 | 54.50% | 1.090138 |
| Residual q 0.4; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 550/1116 | 49.28% | 1.175876 | 824/1512 | 54.50% | 1.089978 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 549/1116 | 49.19% | 1.185992 | 828/1512 | 54.76% | 1.096374 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 549/1116 | 49.19% | 1.187962 | 828/1512 | 54.76% | 1.096507 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 549/1116 | 49.19% | 1.190028 | 828/1512 | 54.76% | 1.096664 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 549/1116 | 49.19% | 1.201602 | 828/1512 | 54.76% | 1.102648 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 549/1116 | 49.19% | 1.203572 | 828/1512 | 54.76% | 1.102781 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 549/1116 | 49.19% | 1.205638 | 828/1512 | 54.76% | 1.102937 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 549/1116 | 49.19% | 1.218638 | 828/1512 | 54.76% | 1.109721 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 549/1116 | 49.19% | 1.220608 | 828/1512 | 54.76% | 1.109855 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 549/1116 | 49.19% | 1.222673 | 828/1512 | 54.76% | 1.110011 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 542/1116 | 48.57% | 1.170318 | 828/1512 | 54.76% | 1.090767 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 542/1116 | 48.57% | 1.171672 | 828/1512 | 54.76% | 1.090691 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 542/1116 | 48.57% | 1.173111 | 828/1512 | 54.76% | 1.090653 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 542/1116 | 48.57% | 1.181734 | 828/1512 | 54.76% | 1.094013 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 542/1116 | 48.57% | 1.183087 | 828/1512 | 54.76% | 1.093937 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 542/1116 | 48.57% | 1.184526 | 828/1512 | 54.76% | 1.093899 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 542/1116 | 48.57% | 1.194832 | 828/1512 | 54.76% | 1.098335 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 542/1116 | 48.57% | 1.196185 | 828/1512 | 54.76% | 1.098259 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 542/1116 | 48.57% | 1.197624 | 828/1512 | 54.76% | 1.098221 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 547/1116 | 49.01% | 1.157979 | 823/1512 | 54.43% | 1.087370 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 547/1116 | 49.01% | 1.158771 | 823/1512 | 54.43% | 1.087201 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 547/1116 | 49.01% | 1.159618 | 823/1512 | 54.43% | 1.087046 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 547/1116 | 49.01% | 1.165419 | 823/1512 | 54.43% | 1.088768 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 547/1116 | 49.01% | 1.166211 | 823/1512 | 54.43% | 1.088599 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 547/1116 | 49.01% | 1.167057 | 823/1512 | 54.43% | 1.088445 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 547/1116 | 49.01% | 1.174164 | 823/1512 | 54.43% | 1.090782 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 547/1116 | 49.01% | 1.174957 | 823/1512 | 54.43% | 1.090614 |
| Residual q 0.4; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 547/1116 | 49.01% | 1.175803 | 823/1512 | 54.43% | 1.090459 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 548/1116 | 49.10% | 1.186120 | 828/1512 | 54.76% | 1.097321 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 548/1116 | 49.10% | 1.188083 | 828/1512 | 54.76% | 1.097479 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 548/1116 | 49.10% | 1.190137 | 828/1512 | 54.76% | 1.097661 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 548/1116 | 49.10% | 1.201822 | 828/1512 | 54.76% | 1.103776 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 548/1116 | 49.10% | 1.203786 | 828/1512 | 54.76% | 1.103935 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 548/1116 | 49.10% | 1.205840 | 828/1512 | 54.76% | 1.104117 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 548/1116 | 49.10% | 1.219322 | 828/1512 | 54.76% | 1.111018 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 548/1116 | 49.10% | 1.221285 | 828/1512 | 54.76% | 1.111176 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 548/1116 | 49.10% | 1.223339 | 828/1512 | 54.76% | 1.111358 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 543/1116 | 48.66% | 1.170607 | 828/1512 | 54.76% | 1.091449 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 543/1116 | 48.66% | 1.171933 | 828/1512 | 54.76% | 1.091401 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 543/1116 | 48.66% | 1.173365 | 828/1512 | 54.76% | 1.091387 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 543/1116 | 48.66% | 1.182032 | 828/1512 | 54.76% | 1.094840 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 543/1116 | 48.66% | 1.183359 | 828/1512 | 54.76% | 1.094791 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 543/1116 | 48.66% | 1.184791 | 828/1512 | 54.76% | 1.094777 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 543/1116 | 48.66% | 1.195113 | 828/1512 | 54.76% | 1.099343 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 543/1116 | 48.66% | 1.196439 | 828/1512 | 54.76% | 1.099294 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 543/1116 | 48.66% | 1.197871 | 828/1512 | 54.76% | 1.099281 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 541/1116 | 48.48% | 1.157974 | 823/1512 | 54.43% | 1.087796 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 541/1116 | 48.48% | 1.158776 | 823/1512 | 54.43% | 1.087641 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 541/1116 | 48.48% | 1.159627 | 823/1512 | 54.43% | 1.087505 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 541/1116 | 48.48% | 1.165542 | 823/1512 | 54.43% | 1.089305 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 541/1116 | 48.48% | 1.166344 | 823/1512 | 54.43% | 1.089149 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 541/1116 | 48.48% | 1.167194 | 823/1512 | 54.43% | 1.089014 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 541/1116 | 48.48% | 1.174374 | 823/1512 | 54.43% | 1.091412 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 541/1116 | 48.48% | 1.175176 | 823/1512 | 54.43% | 1.091257 |
| Residual q 0.4; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 541/1116 | 48.48% | 1.176026 | 823/1512 | 54.43% | 1.091121 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 551/1116 | 49.37% | 1.165476 | 796/1512 | 52.65% | 1.096501 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 551/1116 | 49.37% | 1.166754 | 796/1512 | 52.65% | 1.096629 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 551/1116 | 49.37% | 1.168129 | 796/1512 | 52.65% | 1.096815 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 551/1116 | 49.37% | 1.174747 | 796/1512 | 52.65% | 1.102574 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 551/1116 | 49.37% | 1.176025 | 796/1512 | 52.65% | 1.102702 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 551/1116 | 49.37% | 1.177400 | 796/1512 | 52.65% | 1.102888 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 551/1116 | 49.37% | 1.184938 | 796/1512 | 52.65% | 1.109402 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 551/1116 | 49.37% | 1.186216 | 796/1512 | 52.65% | 1.109530 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 551/1116 | 49.37% | 1.187591 | 796/1512 | 52.65% | 1.109715 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 567/1116 | 50.81% | 1.151436 | 810/1512 | 53.57% | 1.091368 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 567/1116 | 50.81% | 1.152161 | 810/1512 | 53.57% | 1.091337 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 567/1116 | 50.81% | 1.152960 | 810/1512 | 53.57% | 1.091316 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 567/1116 | 50.81% | 1.156427 | 810/1512 | 53.57% | 1.094208 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 567/1116 | 50.81% | 1.157152 | 810/1512 | 53.57% | 1.094177 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 567/1116 | 50.81% | 1.157951 | 810/1512 | 53.57% | 1.094156 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 567/1116 | 50.81% | 1.162437 | 810/1512 | 53.57% | 1.097922 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 567/1116 | 50.81% | 1.163162 | 810/1512 | 53.57% | 1.097890 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 567/1116 | 50.81% | 1.163960 | 810/1512 | 53.57% | 1.097870 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 579/1116 | 51.88% | 1.142504 | 831/1512 | 54.96% | 1.087858 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 579/1116 | 51.88% | 1.142745 | 831/1512 | 54.96% | 1.087707 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 579/1116 | 51.88% | 1.142989 | 831/1512 | 54.96% | 1.087581 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 579/1116 | 51.88% | 1.144736 | 831/1512 | 54.96% | 1.088332 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 579/1116 | 51.88% | 1.144977 | 831/1512 | 54.96% | 1.088182 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 579/1116 | 51.88% | 1.145220 | 831/1512 | 54.96% | 1.088055 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 579/1116 | 51.88% | 1.147433 | 831/1512 | 54.96% | 1.089634 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 579/1116 | 51.88% | 1.147674 | 831/1512 | 54.96% | 1.089484 |
| Residual q 0.4; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 579/1116 | 51.88% | 1.147918 | 831/1512 | 54.96% | 1.089357 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 552/1116 | 49.46% | 1.164854 | 794/1512 | 52.51% | 1.101477 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 552/1116 | 49.46% | 1.166105 | 794/1512 | 52.51% | 1.101795 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 552/1116 | 49.46% | 1.167422 | 794/1512 | 52.51% | 1.102171 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 552/1116 | 49.46% | 1.174055 | 794/1512 | 52.51% | 1.108916 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 552/1116 | 49.46% | 1.175306 | 794/1512 | 52.51% | 1.109233 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 552/1116 | 49.46% | 1.176623 | 794/1512 | 52.51% | 1.109609 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 552/1116 | 49.46% | 1.184971 | 794/1512 | 52.51% | 1.117340 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 552/1116 | 49.46% | 1.186222 | 794/1512 | 52.51% | 1.117657 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 552/1116 | 49.46% | 1.187539 | 794/1512 | 52.51% | 1.118033 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 568/1116 | 50.90% | 1.151037 | 793/1512 | 52.45% | 1.093257 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 568/1116 | 50.90% | 1.151687 | 793/1512 | 52.45% | 1.093321 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 568/1116 | 50.90% | 1.152389 | 793/1512 | 52.45% | 1.093398 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 568/1116 | 50.90% | 1.156065 | 793/1512 | 52.45% | 1.096911 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 568/1116 | 50.90% | 1.156716 | 793/1512 | 52.45% | 1.096975 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 568/1116 | 50.90% | 1.157418 | 793/1512 | 52.45% | 1.097052 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 568/1116 | 50.90% | 1.161885 | 793/1512 | 52.45% | 1.101662 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 568/1116 | 50.90% | 1.162535 | 793/1512 | 52.45% | 1.101726 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 568/1116 | 50.90% | 1.163238 | 793/1512 | 52.45% | 1.101803 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 576/1116 | 51.61% | 1.142075 | 796/1512 | 52.65% | 1.088341 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 576/1116 | 51.61% | 1.142301 | 796/1512 | 52.65% | 1.088247 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 576/1116 | 51.61% | 1.142541 | 796/1512 | 52.65% | 1.088192 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 576/1116 | 51.61% | 1.144169 | 796/1512 | 52.65% | 1.088923 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 576/1116 | 51.61% | 1.144395 | 796/1512 | 52.65% | 1.088829 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 576/1116 | 51.61% | 1.144635 | 796/1512 | 52.65% | 1.088774 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 576/1116 | 51.61% | 1.147003 | 796/1512 | 52.65% | 1.090436 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 576/1116 | 51.61% | 1.147228 | 796/1512 | 52.65% | 1.090343 |
| Residual q 0.4; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 576/1116 | 51.61% | 1.147468 | 796/1512 | 52.65% | 1.090287 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 558/1116 | 50.00% | 1.166886 | 794/1512 | 52.51% | 1.109987 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 558/1116 | 50.00% | 1.168092 | 794/1512 | 52.51% | 1.110526 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 558/1116 | 50.00% | 1.169342 | 794/1512 | 52.51% | 1.111115 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 558/1116 | 50.00% | 1.176992 | 794/1512 | 52.51% | 1.119951 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 558/1116 | 50.00% | 1.178198 | 794/1512 | 52.51% | 1.120490 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 558/1116 | 50.00% | 1.179449 | 794/1512 | 52.51% | 1.121079 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 558/1116 | 50.00% | 1.188681 | 794/1512 | 52.51% | 1.131292 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 558/1116 | 50.00% | 1.189887 | 794/1512 | 52.51% | 1.131831 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 558/1116 | 50.00% | 1.191138 | 794/1512 | 52.51% | 1.132420 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 576/1116 | 51.61% | 1.152344 | 793/1512 | 52.45% | 1.098348 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 576/1116 | 51.61% | 1.153037 | 793/1512 | 52.45% | 1.098587 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 576/1116 | 51.61% | 1.153770 | 793/1512 | 52.45% | 1.098842 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 576/1116 | 51.61% | 1.157845 | 793/1512 | 52.45% | 1.103801 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 576/1116 | 51.61% | 1.158539 | 793/1512 | 52.45% | 1.104040 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 576/1116 | 51.61% | 1.159271 | 793/1512 | 52.45% | 1.104295 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 576/1116 | 51.61% | 1.164533 | 793/1512 | 52.45% | 1.110378 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 576/1116 | 51.61% | 1.165227 | 793/1512 | 52.45% | 1.110617 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 576/1116 | 51.61% | 1.165959 | 793/1512 | 52.45% | 1.110872 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.142346 | 795/1512 | 52.58% | 1.090825 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 584/1116 | 52.33% | 1.142567 | 795/1512 | 52.58% | 1.090860 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.142812 | 795/1512 | 52.58% | 1.090928 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.144685 | 795/1512 | 52.58% | 1.092145 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 584/1116 | 52.33% | 1.144907 | 795/1512 | 52.58% | 1.092180 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.145151 | 795/1512 | 52.58% | 1.092248 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.148103 | 795/1512 | 52.58% | 1.094685 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 584/1116 | 52.33% | 1.148324 | 795/1512 | 52.58% | 1.094720 |
| Residual q 0.4; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.148568 | 795/1512 | 52.58% | 1.094789 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 558/1116 | 50.00% | 1.167686 | 828/1512 | 54.76% | 1.095472 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 558/1116 | 50.00% | 1.169106 | 828/1512 | 54.76% | 1.095551 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 558/1116 | 50.00% | 1.170672 | 828/1512 | 54.76% | 1.095685 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 558/1116 | 50.00% | 1.177054 | 828/1512 | 54.76% | 1.101086 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 558/1116 | 50.00% | 1.178473 | 828/1512 | 54.76% | 1.101165 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 558/1116 | 50.00% | 1.180039 | 828/1512 | 54.76% | 1.101299 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 558/1116 | 50.00% | 1.187769 | 828/1512 | 54.76% | 1.107440 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 558/1116 | 50.00% | 1.189188 | 828/1512 | 54.76% | 1.107519 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 558/1116 | 50.00% | 1.190754 | 828/1512 | 54.76% | 1.107653 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 566/1116 | 50.72% | 1.153616 | 828/1512 | 54.76% | 1.090108 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 566/1116 | 50.72% | 1.154357 | 828/1512 | 54.76% | 1.090010 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 566/1116 | 50.72% | 1.155170 | 828/1512 | 54.76% | 1.089935 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 566/1116 | 50.72% | 1.159397 | 828/1512 | 54.76% | 1.092826 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 566/1116 | 50.72% | 1.160139 | 828/1512 | 54.76% | 1.092728 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 566/1116 | 50.72% | 1.160951 | 828/1512 | 54.76% | 1.092652 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 566/1116 | 50.72% | 1.166253 | 828/1512 | 54.76% | 1.096315 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 566/1116 | 50.72% | 1.166994 | 828/1512 | 54.76% | 1.096217 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 566/1116 | 50.72% | 1.167807 | 828/1512 | 54.76% | 1.096141 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 589/1116 | 52.78% | 1.143810 | 830/1512 | 54.89% | 1.086769 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 589/1116 | 52.78% | 1.144062 | 830/1512 | 54.89% | 1.086584 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 589/1116 | 52.78% | 1.144322 | 830/1512 | 54.89% | 1.086427 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 589/1116 | 52.78% | 1.146560 | 830/1512 | 54.89% | 1.087173 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 589/1116 | 52.78% | 1.146813 | 830/1512 | 54.89% | 1.086988 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 589/1116 | 52.78% | 1.147073 | 830/1512 | 54.89% | 1.086831 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 589/1116 | 52.78% | 1.149831 | 830/1512 | 54.89% | 1.088314 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 589/1116 | 52.78% | 1.150083 | 830/1512 | 54.89% | 1.088129 |
| Residual q 0.4; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 589/1116 | 52.78% | 1.150343 | 830/1512 | 54.89% | 1.087972 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 557/1116 | 49.91% | 1.164700 | 797/1512 | 52.71% | 1.096575 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 557/1116 | 49.91% | 1.166019 | 797/1512 | 52.71% | 1.096702 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 557/1116 | 49.91% | 1.167458 | 797/1512 | 52.71% | 1.096877 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 557/1116 | 49.91% | 1.173680 | 797/1512 | 52.71% | 1.102720 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 557/1116 | 49.91% | 1.174999 | 797/1512 | 52.71% | 1.102847 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 557/1116 | 49.91% | 1.176438 | 797/1512 | 52.71% | 1.103023 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 557/1116 | 49.91% | 1.183981 | 797/1512 | 52.71% | 1.109614 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 557/1116 | 49.91% | 1.185300 | 797/1512 | 52.71% | 1.109741 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 557/1116 | 49.91% | 1.186739 | 797/1512 | 52.71% | 1.109916 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 568/1116 | 50.90% | 1.151250 | 816/1512 | 53.97% | 1.091495 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 568/1116 | 50.90% | 1.151940 | 816/1512 | 53.97% | 1.091457 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 568/1116 | 50.90% | 1.152698 | 816/1512 | 53.97% | 1.091431 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 568/1116 | 50.90% | 1.156454 | 816/1512 | 53.97% | 1.094389 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 568/1116 | 50.90% | 1.157143 | 816/1512 | 53.97% | 1.094350 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 568/1116 | 50.90% | 1.157902 | 816/1512 | 53.97% | 1.094324 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 568/1116 | 50.90% | 1.162754 | 816/1512 | 53.97% | 1.098196 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 568/1116 | 50.90% | 1.163443 | 816/1512 | 53.97% | 1.098158 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 568/1116 | 50.90% | 1.164202 | 816/1512 | 53.97% | 1.098132 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 586/1116 | 52.51% | 1.142356 | 829/1512 | 54.83% | 1.087734 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 586/1116 | 52.51% | 1.142569 | 829/1512 | 54.83% | 1.087577 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 586/1116 | 52.51% | 1.142804 | 829/1512 | 54.83% | 1.087444 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 586/1116 | 52.51% | 1.144860 | 829/1512 | 54.83% | 1.088233 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 586/1116 | 52.51% | 1.145073 | 829/1512 | 54.83% | 1.088076 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 586/1116 | 52.51% | 1.145308 | 829/1512 | 54.83% | 1.087943 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 586/1116 | 52.51% | 1.147845 | 829/1512 | 54.83% | 1.089565 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 586/1116 | 52.51% | 1.148059 | 829/1512 | 54.83% | 1.089409 |
| Residual q 0.4; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 586/1116 | 52.51% | 1.148293 | 829/1512 | 54.83% | 1.089276 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 555/1116 | 49.73% | 1.162663 | 794/1512 | 52.51% | 1.099208 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 555/1116 | 49.73% | 1.163914 | 794/1512 | 52.51% | 1.099442 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 555/1116 | 49.73% | 1.165272 | 794/1512 | 52.51% | 1.099724 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 555/1116 | 49.73% | 1.171464 | 794/1512 | 52.51% | 1.105907 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 555/1116 | 49.73% | 1.172715 | 794/1512 | 52.51% | 1.106141 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 555/1116 | 49.73% | 1.174073 | 794/1512 | 52.51% | 1.106423 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 555/1116 | 49.73% | 1.181582 | 794/1512 | 52.51% | 1.113598 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 555/1116 | 49.73% | 1.182833 | 794/1512 | 52.51% | 1.113832 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 555/1116 | 49.73% | 1.184191 | 794/1512 | 52.51% | 1.114114 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 566/1116 | 50.72% | 1.150009 | 795/1512 | 52.58% | 1.091971 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 566/1116 | 50.72% | 1.150663 | 795/1512 | 52.58% | 1.091969 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 566/1116 | 50.72% | 1.151354 | 795/1512 | 52.58% | 1.091986 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 566/1116 | 50.72% | 1.155127 | 795/1512 | 52.58% | 1.095295 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 566/1116 | 50.72% | 1.155780 | 795/1512 | 52.58% | 1.095293 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 566/1116 | 50.72% | 1.156471 | 795/1512 | 52.58% | 1.095310 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 566/1116 | 50.72% | 1.161375 | 795/1512 | 52.58% | 1.099675 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 566/1116 | 50.72% | 1.162029 | 795/1512 | 52.58% | 1.099673 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 566/1116 | 50.72% | 1.162719 | 795/1512 | 52.58% | 1.099690 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 587/1116 | 52.60% | 1.141595 | 808/1512 | 53.44% | 1.088425 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 587/1116 | 52.60% | 1.141755 | 808/1512 | 53.44% | 1.088308 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 587/1116 | 52.60% | 1.141964 | 808/1512 | 53.44% | 1.088211 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 587/1116 | 52.60% | 1.144013 | 808/1512 | 53.44% | 1.089041 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 587/1116 | 52.60% | 1.144174 | 808/1512 | 53.44% | 1.088924 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 587/1116 | 52.60% | 1.144383 | 808/1512 | 53.44% | 1.088826 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 587/1116 | 52.60% | 1.146782 | 808/1512 | 53.44% | 1.090456 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 587/1116 | 52.60% | 1.146942 | 808/1512 | 53.44% | 1.090340 |
| Residual q 0.4; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 587/1116 | 52.60% | 1.147151 | 808/1512 | 53.44% | 1.090242 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 558/1116 | 50.00% | 1.173974 | 829/1512 | 54.83% | 1.093508 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 558/1116 | 50.00% | 1.175574 | 829/1512 | 54.83% | 1.093553 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 558/1116 | 50.00% | 1.177297 | 829/1512 | 54.83% | 1.093656 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 558/1116 | 50.00% | 1.185875 | 829/1512 | 54.83% | 1.098755 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 558/1116 | 50.00% | 1.187475 | 829/1512 | 54.83% | 1.098799 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 558/1116 | 50.00% | 1.189198 | 829/1512 | 54.83% | 1.098903 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 558/1116 | 50.00% | 1.199502 | 829/1512 | 54.83% | 1.104980 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 558/1116 | 50.00% | 1.201102 | 829/1512 | 54.83% | 1.105024 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 558/1116 | 50.00% | 1.202825 | 829/1512 | 54.83% | 1.105128 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 567/1116 | 50.81% | 1.158389 | 828/1512 | 54.76% | 1.088736 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 567/1116 | 50.81% | 1.159289 | 828/1512 | 54.76% | 1.088608 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 567/1116 | 50.81% | 1.160232 | 828/1512 | 54.76% | 1.088493 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 567/1116 | 50.81% | 1.165088 | 828/1512 | 54.76% | 1.091411 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 567/1116 | 50.81% | 1.165988 | 828/1512 | 54.76% | 1.091283 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 567/1116 | 50.81% | 1.166932 | 828/1512 | 54.76% | 1.091168 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 567/1116 | 50.81% | 1.173846 | 828/1512 | 54.76% | 1.094746 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 567/1116 | 50.81% | 1.174746 | 828/1512 | 54.76% | 1.094618 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 567/1116 | 50.81% | 1.175690 | 828/1512 | 54.76% | 1.094503 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.147326 | 829/1512 | 54.83% | 1.085991 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 588/1116 | 52.69% | 1.147668 | 829/1512 | 54.83% | 1.085803 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.148059 | 829/1512 | 54.83% | 1.085641 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.150976 | 829/1512 | 54.83% | 1.086451 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 588/1116 | 52.69% | 1.151318 | 829/1512 | 54.83% | 1.086263 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.151709 | 829/1512 | 54.83% | 1.086101 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.154945 | 829/1512 | 54.83% | 1.087580 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 588/1116 | 52.69% | 1.155286 | 829/1512 | 54.83% | 1.087392 |
| Residual q 0.4; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.155677 | 829/1512 | 54.83% | 1.087229 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 556/1116 | 49.82% | 1.173593 | 829/1512 | 54.83% | 1.094263 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 556/1116 | 49.82% | 1.175170 | 829/1512 | 54.83% | 1.094328 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 556/1116 | 49.82% | 1.176850 | 829/1512 | 54.83% | 1.094444 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 556/1116 | 49.82% | 1.185658 | 829/1512 | 54.83% | 1.099670 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 556/1116 | 49.82% | 1.187235 | 829/1512 | 54.83% | 1.099735 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 556/1116 | 49.82% | 1.188916 | 829/1512 | 54.83% | 1.099851 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 556/1116 | 49.82% | 1.199159 | 829/1512 | 54.83% | 1.106031 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 556/1116 | 49.82% | 1.200736 | 829/1512 | 54.83% | 1.106097 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 556/1116 | 49.82% | 1.202417 | 829/1512 | 54.83% | 1.106212 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 569/1116 | 50.99% | 1.158020 | 828/1512 | 54.76% | 1.089174 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 569/1116 | 50.99% | 1.158923 | 828/1512 | 54.76% | 1.089057 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 569/1116 | 50.99% | 1.159873 | 828/1512 | 54.76% | 1.088957 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 569/1116 | 50.99% | 1.164548 | 828/1512 | 54.76% | 1.091932 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 569/1116 | 50.99% | 1.165451 | 828/1512 | 54.76% | 1.091815 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 569/1116 | 50.99% | 1.166401 | 828/1512 | 54.76% | 1.091715 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 569/1116 | 50.99% | 1.173222 | 828/1512 | 54.76% | 1.095436 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 569/1116 | 50.99% | 1.174125 | 828/1512 | 54.76% | 1.095319 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 569/1116 | 50.99% | 1.175075 | 828/1512 | 54.76% | 1.095219 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 586/1116 | 52.51% | 1.146921 | 829/1512 | 54.83% | 1.086219 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 586/1116 | 52.51% | 1.147242 | 829/1512 | 54.83% | 1.086043 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 586/1116 | 52.51% | 1.147623 | 829/1512 | 54.83% | 1.085887 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 586/1116 | 52.51% | 1.150607 | 829/1512 | 54.83% | 1.086731 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 586/1116 | 52.51% | 1.150928 | 829/1512 | 54.83% | 1.086556 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 586/1116 | 52.51% | 1.151309 | 829/1512 | 54.83% | 1.086399 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 586/1116 | 52.51% | 1.154576 | 829/1512 | 54.83% | 1.087944 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 586/1116 | 52.51% | 1.154898 | 829/1512 | 54.83% | 1.087768 |
| Residual q 0.4; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 586/1116 | 52.51% | 1.155278 | 829/1512 | 54.83% | 1.087612 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 556/1116 | 49.82% | 1.173438 | 829/1512 | 54.83% | 1.095138 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 556/1116 | 49.82% | 1.174985 | 829/1512 | 54.83% | 1.095238 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 556/1116 | 49.82% | 1.176643 | 829/1512 | 54.83% | 1.095381 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 556/1116 | 49.82% | 1.185609 | 829/1512 | 54.83% | 1.100770 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 556/1116 | 49.82% | 1.187156 | 829/1512 | 54.83% | 1.100870 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 556/1116 | 49.82% | 1.188815 | 829/1512 | 54.83% | 1.101013 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 556/1116 | 49.82% | 1.199134 | 829/1512 | 54.83% | 1.107321 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 556/1116 | 49.82% | 1.200681 | 829/1512 | 54.83% | 1.107421 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 556/1116 | 49.82% | 1.202340 | 829/1512 | 54.83% | 1.107564 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 567/1116 | 50.81% | 1.157766 | 828/1512 | 54.76% | 1.089754 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 567/1116 | 50.81% | 1.158674 | 828/1512 | 54.76% | 1.089654 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 567/1116 | 50.81% | 1.159620 | 828/1512 | 54.76% | 1.089576 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 567/1116 | 50.81% | 1.164365 | 828/1512 | 54.76% | 1.092586 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 567/1116 | 50.81% | 1.165274 | 828/1512 | 54.76% | 1.092486 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 567/1116 | 50.81% | 1.166219 | 828/1512 | 54.76% | 1.092408 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 567/1116 | 50.81% | 1.173051 | 828/1512 | 54.76% | 1.096241 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 567/1116 | 50.81% | 1.173959 | 828/1512 | 54.76% | 1.096141 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 567/1116 | 50.81% | 1.174905 | 828/1512 | 54.76% | 1.096063 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.146688 | 829/1512 | 54.83% | 1.086468 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 584/1116 | 52.33% | 1.146977 | 829/1512 | 54.83% | 1.086294 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.147349 | 829/1512 | 54.83% | 1.086137 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.150319 | 829/1512 | 54.83% | 1.087013 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 584/1116 | 52.33% | 1.150608 | 829/1512 | 54.83% | 1.086839 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.150981 | 829/1512 | 54.83% | 1.086682 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.154317 | 829/1512 | 54.83% | 1.088307 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 584/1116 | 52.33% | 1.154606 | 829/1512 | 54.83% | 1.088133 |
| Residual q 0.4; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.154978 | 829/1512 | 54.83% | 1.087976 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 590/1116 | 52.87% | 1.145160 | 830/1512 | 54.89% | 1.087636 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 590/1116 | 52.87% | 1.145603 | 830/1512 | 54.89% | 1.087548 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 590/1116 | 52.87% | 1.146088 | 830/1512 | 54.89% | 1.087462 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 590/1116 | 52.87% | 1.149894 | 830/1512 | 54.89% | 1.090525 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 590/1116 | 52.87% | 1.150337 | 830/1512 | 54.89% | 1.090438 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 590/1116 | 52.87% | 1.150821 | 830/1512 | 54.89% | 1.090352 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 590/1116 | 52.87% | 1.155622 | 830/1512 | 54.89% | 1.094272 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 590/1116 | 52.87% | 1.156065 | 830/1512 | 54.89% | 1.094184 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 590/1116 | 52.87% | 1.156550 | 830/1512 | 54.89% | 1.094098 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.142791 | 831/1512 | 54.96% | 1.085833 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 584/1116 | 52.33% | 1.143105 | 831/1512 | 54.96% | 1.085708 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.143460 | 831/1512 | 54.96% | 1.085592 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.146761 | 831/1512 | 54.96% | 1.087215 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 584/1116 | 52.33% | 1.147076 | 831/1512 | 54.96% | 1.087089 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.147430 | 831/1512 | 54.96% | 1.086974 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.151454 | 831/1512 | 54.96% | 1.089363 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 584/1116 | 52.33% | 1.151768 | 831/1512 | 54.96% | 1.089237 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.152123 | 831/1512 | 54.96% | 1.089121 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 572/1116 | 51.25% | 1.141159 | 816/1512 | 53.97% | 1.086462 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 572/1116 | 51.25% | 1.141365 | 816/1512 | 53.97% | 1.086289 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 572/1116 | 51.25% | 1.141606 | 816/1512 | 53.97% | 1.086127 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 572/1116 | 51.25% | 1.144329 | 816/1512 | 53.97% | 1.086568 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 572/1116 | 51.25% | 1.144535 | 816/1512 | 53.97% | 1.086395 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 572/1116 | 51.25% | 1.144776 | 816/1512 | 53.97% | 1.086234 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 572/1116 | 51.25% | 1.148190 | 816/1512 | 53.97% | 1.087015 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 572/1116 | 51.25% | 1.148396 | 816/1512 | 53.97% | 1.086842 |
| Residual q 0.45; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 572/1116 | 51.25% | 1.148637 | 816/1512 | 53.97% | 1.086680 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 589/1116 | 52.78% | 1.145363 | 830/1512 | 54.89% | 1.088387 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 589/1116 | 52.78% | 1.145897 | 830/1512 | 54.89% | 1.088314 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 589/1116 | 52.78% | 1.146458 | 830/1512 | 54.89% | 1.088245 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 589/1116 | 52.78% | 1.150585 | 830/1512 | 54.89% | 1.091602 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 589/1116 | 52.78% | 1.151119 | 830/1512 | 54.89% | 1.091529 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 589/1116 | 52.78% | 1.151680 | 830/1512 | 54.89% | 1.091460 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 589/1116 | 52.78% | 1.157295 | 830/1512 | 54.89% | 1.095569 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 589/1116 | 52.78% | 1.157828 | 830/1512 | 54.89% | 1.095495 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 589/1116 | 52.78% | 1.158389 | 830/1512 | 54.89% | 1.095427 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 581/1116 | 52.06% | 1.143063 | 830/1512 | 54.89% | 1.086572 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 581/1116 | 52.06% | 1.143412 | 830/1512 | 54.89% | 1.086474 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 581/1116 | 52.06% | 1.143793 | 830/1512 | 54.89% | 1.086401 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 581/1116 | 52.06% | 1.147085 | 830/1512 | 54.89% | 1.087941 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 581/1116 | 52.06% | 1.147434 | 830/1512 | 54.89% | 1.087843 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 581/1116 | 52.06% | 1.147815 | 830/1512 | 54.89% | 1.087769 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 581/1116 | 52.06% | 1.152551 | 830/1512 | 54.89% | 1.090314 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 581/1116 | 52.06% | 1.152900 | 830/1512 | 54.89% | 1.090216 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 581/1116 | 52.06% | 1.153281 | 830/1512 | 54.89% | 1.090143 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 567/1116 | 50.81% | 1.141261 | 814/1512 | 53.84% | 1.086639 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 567/1116 | 50.81% | 1.141534 | 814/1512 | 53.84% | 1.086470 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 567/1116 | 50.81% | 1.141824 | 814/1512 | 53.84% | 1.086313 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 567/1116 | 50.81% | 1.144521 | 814/1512 | 53.84% | 1.086656 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 567/1116 | 50.81% | 1.144794 | 814/1512 | 53.84% | 1.086487 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 567/1116 | 50.81% | 1.145084 | 814/1512 | 53.84% | 1.086330 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 567/1116 | 50.81% | 1.148574 | 814/1512 | 53.84% | 1.087157 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 567/1116 | 50.81% | 1.148847 | 814/1512 | 53.84% | 1.086988 |
| Residual q 0.45; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 567/1116 | 50.81% | 1.149137 | 814/1512 | 53.84% | 1.086830 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 583/1116 | 52.24% | 1.147480 | 824/1512 | 54.50% | 1.089711 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 583/1116 | 52.24% | 1.148074 | 824/1512 | 54.50% | 1.089650 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 583/1116 | 52.24% | 1.148698 | 824/1512 | 54.50% | 1.089602 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 583/1116 | 52.24% | 1.154242 | 824/1512 | 54.50% | 1.093143 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 583/1116 | 52.24% | 1.154835 | 824/1512 | 54.50% | 1.093083 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 583/1116 | 52.24% | 1.155460 | 824/1512 | 54.50% | 1.093034 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 583/1116 | 52.24% | 1.162143 | 824/1512 | 54.50% | 1.097347 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 583/1116 | 52.24% | 1.162737 | 824/1512 | 54.50% | 1.097287 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 583/1116 | 52.24% | 1.163361 | 824/1512 | 54.50% | 1.097239 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 579/1116 | 51.88% | 1.144289 | 827/1512 | 54.70% | 1.087744 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 579/1116 | 51.88% | 1.144816 | 827/1512 | 54.70% | 1.087674 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 579/1116 | 51.88% | 1.145348 | 827/1512 | 54.70% | 1.087611 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 579/1116 | 51.88% | 1.149327 | 827/1512 | 54.70% | 1.089350 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 579/1116 | 51.88% | 1.149853 | 827/1512 | 54.70% | 1.089281 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 579/1116 | 51.88% | 1.150386 | 827/1512 | 54.70% | 1.089217 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 579/1116 | 51.88% | 1.155903 | 827/1512 | 54.70% | 1.092015 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 579/1116 | 51.88% | 1.156430 | 827/1512 | 54.70% | 1.091945 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 579/1116 | 51.88% | 1.156962 | 827/1512 | 54.70% | 1.091882 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 565/1116 | 50.63% | 1.142192 | 808/1512 | 53.44% | 1.087205 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 565/1116 | 50.63% | 1.142592 | 808/1512 | 53.44% | 1.087082 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 565/1116 | 50.63% | 1.143037 | 808/1512 | 53.44% | 1.086972 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 565/1116 | 50.63% | 1.145647 | 808/1512 | 53.44% | 1.087411 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 565/1116 | 50.63% | 1.146048 | 808/1512 | 53.44% | 1.087287 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 565/1116 | 50.63% | 1.146492 | 808/1512 | 53.44% | 1.087178 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 565/1116 | 50.63% | 1.150529 | 808/1512 | 53.44% | 1.087887 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 565/1116 | 50.63% | 1.150930 | 808/1512 | 53.44% | 1.087764 |
| Residual q 0.45; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 565/1116 | 50.63% | 1.151375 | 808/1512 | 53.44% | 1.087654 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.144960 | 828/1512 | 54.76% | 1.088373 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 588/1116 | 52.69% | 1.145319 | 828/1512 | 54.76% | 1.088315 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.145737 | 828/1512 | 54.76% | 1.088302 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.149243 | 828/1512 | 54.76% | 1.091016 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 588/1116 | 52.69% | 1.149602 | 828/1512 | 54.76% | 1.090957 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.150020 | 828/1512 | 54.76% | 1.090945 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.154332 | 828/1512 | 54.76% | 1.094211 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 588/1116 | 52.69% | 1.154690 | 828/1512 | 54.76% | 1.094152 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.155108 | 828/1512 | 54.76% | 1.094139 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 580/1116 | 51.97% | 1.142991 | 828/1512 | 54.76% | 1.086728 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 580/1116 | 51.97% | 1.143273 | 828/1512 | 54.76% | 1.086588 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 580/1116 | 51.97% | 1.143590 | 828/1512 | 54.76% | 1.086461 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 580/1116 | 51.97% | 1.146512 | 828/1512 | 54.76% | 1.088125 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 580/1116 | 51.97% | 1.146794 | 828/1512 | 54.76% | 1.087985 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 580/1116 | 51.97% | 1.147111 | 828/1512 | 54.76% | 1.087858 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 580/1116 | 51.97% | 1.150894 | 828/1512 | 54.76% | 1.090077 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 580/1116 | 51.97% | 1.151176 | 828/1512 | 54.76% | 1.089937 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 580/1116 | 51.97% | 1.151493 | 828/1512 | 54.76% | 1.089810 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 566/1116 | 50.72% | 1.141360 | 825/1512 | 54.56% | 1.086244 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 566/1116 | 50.72% | 1.141586 | 825/1512 | 54.56% | 1.086079 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 566/1116 | 50.72% | 1.141816 | 825/1512 | 54.56% | 1.085931 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 566/1116 | 50.72% | 1.144277 | 825/1512 | 54.56% | 1.086452 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 566/1116 | 50.72% | 1.144503 | 825/1512 | 54.56% | 1.086288 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 566/1116 | 50.72% | 1.144733 | 825/1512 | 54.56% | 1.086139 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 566/1116 | 50.72% | 1.147922 | 825/1512 | 54.56% | 1.086887 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 566/1116 | 50.72% | 1.148149 | 825/1512 | 54.56% | 1.086722 |
| Residual q 0.45; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 566/1116 | 50.72% | 1.148378 | 825/1512 | 54.56% | 1.086573 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.143849 | 829/1512 | 54.83% | 1.088531 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 588/1116 | 52.69% | 1.144202 | 829/1512 | 54.83% | 1.088448 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.144579 | 829/1512 | 54.83% | 1.088413 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.148103 | 829/1512 | 54.83% | 1.091361 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 588/1116 | 52.69% | 1.148456 | 829/1512 | 54.83% | 1.091277 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.148833 | 829/1512 | 54.83% | 1.091242 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.153556 | 829/1512 | 54.83% | 1.094779 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 588/1116 | 52.69% | 1.153909 | 829/1512 | 54.83% | 1.094695 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.154286 | 829/1512 | 54.83% | 1.094660 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 585/1116 | 52.42% | 1.141921 | 828/1512 | 54.76% | 1.086895 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 585/1116 | 52.42% | 1.142178 | 828/1512 | 54.76% | 1.086753 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 585/1116 | 52.42% | 1.142480 | 828/1512 | 54.76% | 1.086624 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 585/1116 | 52.42% | 1.145409 | 828/1512 | 54.76% | 1.088299 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 585/1116 | 52.42% | 1.145666 | 828/1512 | 54.76% | 1.088158 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 585/1116 | 52.42% | 1.145968 | 828/1512 | 54.76% | 1.088028 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 585/1116 | 52.42% | 1.149785 | 828/1512 | 54.76% | 1.090326 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 585/1116 | 52.42% | 1.150042 | 828/1512 | 54.76% | 1.090185 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 585/1116 | 52.42% | 1.150344 | 828/1512 | 54.76% | 1.090056 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 568/1116 | 50.90% | 1.141223 | 825/1512 | 54.56% | 1.086346 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 568/1116 | 50.90% | 1.141407 | 825/1512 | 54.56% | 1.086191 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 568/1116 | 50.90% | 1.141647 | 825/1512 | 54.56% | 1.086039 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 568/1116 | 50.90% | 1.144218 | 825/1512 | 54.56% | 1.086538 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 568/1116 | 50.90% | 1.144402 | 825/1512 | 54.56% | 1.086382 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 568/1116 | 50.90% | 1.144642 | 825/1512 | 54.56% | 1.086231 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 568/1116 | 50.90% | 1.147872 | 825/1512 | 54.56% | 1.086996 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 568/1116 | 50.90% | 1.148057 | 825/1512 | 54.56% | 1.086840 |
| Residual q 0.45; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 568/1116 | 50.90% | 1.148296 | 825/1512 | 54.56% | 1.086689 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 587/1116 | 52.60% | 1.144042 | 829/1512 | 54.83% | 1.088774 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 587/1116 | 52.60% | 1.144378 | 829/1512 | 54.83% | 1.088688 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 587/1116 | 52.60% | 1.144763 | 829/1512 | 54.83% | 1.088630 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 587/1116 | 52.60% | 1.148915 | 829/1512 | 54.83% | 1.091674 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 587/1116 | 52.60% | 1.149251 | 829/1512 | 54.83% | 1.091588 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 587/1116 | 52.60% | 1.149636 | 829/1512 | 54.83% | 1.091530 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 587/1116 | 52.60% | 1.154923 | 829/1512 | 54.83% | 1.095212 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 587/1116 | 52.60% | 1.155259 | 829/1512 | 54.83% | 1.095126 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 587/1116 | 52.60% | 1.155644 | 829/1512 | 54.83% | 1.095068 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.142169 | 827/1512 | 54.70% | 1.087069 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 584/1116 | 52.33% | 1.142446 | 827/1512 | 54.70% | 1.086927 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.142739 | 827/1512 | 54.70% | 1.086805 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.145894 | 827/1512 | 54.70% | 1.088473 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 584/1116 | 52.33% | 1.146171 | 827/1512 | 54.70% | 1.088330 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.146464 | 827/1512 | 54.70% | 1.088209 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.150975 | 827/1512 | 54.70% | 1.090568 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 584/1116 | 52.33% | 1.151252 | 827/1512 | 54.70% | 1.090426 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.151545 | 827/1512 | 54.70% | 1.090304 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 570/1116 | 51.08% | 1.140886 | 824/1512 | 54.50% | 1.086912 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 570/1116 | 51.08% | 1.141071 | 824/1512 | 54.50% | 1.086759 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 570/1116 | 51.08% | 1.141274 | 824/1512 | 54.50% | 1.086616 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 570/1116 | 51.08% | 1.143669 | 824/1512 | 54.50% | 1.087163 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 570/1116 | 51.08% | 1.143853 | 824/1512 | 54.50% | 1.087010 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 570/1116 | 51.08% | 1.144057 | 824/1512 | 54.50% | 1.086867 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 570/1116 | 51.08% | 1.147536 | 824/1512 | 54.50% | 1.087722 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 570/1116 | 51.08% | 1.147721 | 824/1512 | 54.50% | 1.087569 |
| Residual q 0.45; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 570/1116 | 51.08% | 1.147925 | 824/1512 | 54.50% | 1.087426 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 592/1116 | 53.05% | 1.145454 | 828/1512 | 54.76% | 1.088266 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 592/1116 | 53.05% | 1.145808 | 828/1512 | 54.76% | 1.088183 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 592/1116 | 53.05% | 1.146232 | 828/1512 | 54.76% | 1.088169 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 592/1116 | 53.05% | 1.149877 | 828/1512 | 54.76% | 1.090832 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 592/1116 | 53.05% | 1.150232 | 828/1512 | 54.76% | 1.090748 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 592/1116 | 53.05% | 1.150655 | 828/1512 | 54.76% | 1.090735 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 592/1116 | 53.05% | 1.155079 | 828/1512 | 54.76% | 1.093975 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 592/1116 | 53.05% | 1.155434 | 828/1512 | 54.76% | 1.093891 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 592/1116 | 53.05% | 1.155858 | 828/1512 | 54.76% | 1.093877 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 582/1116 | 52.15% | 1.143258 | 828/1512 | 54.76% | 1.086645 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 582/1116 | 52.15% | 1.143540 | 828/1512 | 54.76% | 1.086509 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 582/1116 | 52.15% | 1.143854 | 828/1512 | 54.76% | 1.086386 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 582/1116 | 52.15% | 1.146880 | 828/1512 | 54.76% | 1.088020 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 582/1116 | 52.15% | 1.147161 | 828/1512 | 54.76% | 1.087884 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 582/1116 | 52.15% | 1.147475 | 828/1512 | 54.76% | 1.087761 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 582/1116 | 52.15% | 1.151288 | 828/1512 | 54.76% | 1.089899 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 582/1116 | 52.15% | 1.151570 | 828/1512 | 54.76% | 1.089763 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 582/1116 | 52.15% | 1.151884 | 828/1512 | 54.76% | 1.089641 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 569/1116 | 50.99% | 1.141563 | 825/1512 | 54.56% | 1.086209 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 569/1116 | 50.99% | 1.141792 | 825/1512 | 54.56% | 1.086046 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 569/1116 | 50.99% | 1.142022 | 825/1512 | 54.56% | 1.085896 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 569/1116 | 50.99% | 1.144565 | 825/1512 | 54.56% | 1.086404 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 569/1116 | 50.99% | 1.144794 | 825/1512 | 54.56% | 1.086240 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 569/1116 | 50.99% | 1.145023 | 825/1512 | 54.56% | 1.086090 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 569/1116 | 50.99% | 1.148270 | 825/1512 | 54.56% | 1.086824 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 569/1116 | 50.99% | 1.148499 | 825/1512 | 54.56% | 1.086661 |
| Residual q 0.45; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 569/1116 | 50.99% | 1.148729 | 825/1512 | 54.56% | 1.086511 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.144580 | 828/1512 | 54.76% | 1.088413 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 588/1116 | 52.69% | 1.144910 | 828/1512 | 54.76% | 1.088319 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.145266 | 828/1512 | 54.76% | 1.088286 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.149050 | 828/1512 | 54.76% | 1.091011 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 588/1116 | 52.69% | 1.149379 | 828/1512 | 54.76% | 1.090917 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.149735 | 828/1512 | 54.76% | 1.090884 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.154600 | 828/1512 | 54.76% | 1.094196 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 588/1116 | 52.69% | 1.154930 | 828/1512 | 54.76% | 1.094102 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.155286 | 828/1512 | 54.76% | 1.094069 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 579/1116 | 51.88% | 1.142578 | 828/1512 | 54.76% | 1.086771 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 579/1116 | 51.88% | 1.142819 | 828/1512 | 54.76% | 1.086633 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 579/1116 | 51.88% | 1.143106 | 828/1512 | 54.76% | 1.086506 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 579/1116 | 51.88% | 1.146228 | 828/1512 | 54.76% | 1.088142 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 579/1116 | 51.88% | 1.146469 | 828/1512 | 54.76% | 1.088003 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 579/1116 | 51.88% | 1.146755 | 828/1512 | 54.76% | 1.087876 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 579/1116 | 51.88% | 1.150770 | 828/1512 | 54.76% | 1.090060 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 579/1116 | 51.88% | 1.151011 | 828/1512 | 54.76% | 1.089922 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 579/1116 | 51.88% | 1.151298 | 828/1512 | 54.76% | 1.089795 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 565/1116 | 50.63% | 1.141846 | 825/1512 | 54.56% | 1.086311 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 565/1116 | 50.63% | 1.142015 | 825/1512 | 54.56% | 1.086152 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 565/1116 | 50.63% | 1.142246 | 825/1512 | 54.56% | 1.086001 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 565/1116 | 50.63% | 1.144984 | 825/1512 | 54.56% | 1.086484 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 565/1116 | 50.63% | 1.145153 | 825/1512 | 54.56% | 1.086326 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 565/1116 | 50.63% | 1.145384 | 825/1512 | 54.56% | 1.086175 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 565/1116 | 50.63% | 1.148808 | 825/1512 | 54.56% | 1.086924 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 565/1116 | 50.63% | 1.148977 | 825/1512 | 54.56% | 1.086766 |
| Residual q 0.45; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 565/1116 | 50.63% | 1.149208 | 825/1512 | 54.56% | 1.086615 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 585/1116 | 52.42% | 1.145156 | 828/1512 | 54.76% | 1.088572 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 585/1116 | 52.42% | 1.145458 | 828/1512 | 54.76% | 1.088479 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 585/1116 | 52.42% | 1.145801 | 828/1512 | 54.76% | 1.088420 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 585/1116 | 52.42% | 1.150090 | 828/1512 | 54.76% | 1.091203 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 585/1116 | 52.42% | 1.150391 | 828/1512 | 54.76% | 1.091110 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 585/1116 | 52.42% | 1.150735 | 828/1512 | 54.76% | 1.091051 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 585/1116 | 52.42% | 1.156136 | 828/1512 | 54.76% | 1.094440 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 585/1116 | 52.42% | 1.156437 | 828/1512 | 54.76% | 1.094347 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 585/1116 | 52.42% | 1.156781 | 828/1512 | 54.76% | 1.094288 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 577/1116 | 51.70% | 1.143246 | 827/1512 | 54.70% | 1.086913 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 577/1116 | 51.70% | 1.143493 | 827/1512 | 54.70% | 1.086774 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 577/1116 | 51.70% | 1.143759 | 827/1512 | 54.70% | 1.086647 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 577/1116 | 51.70% | 1.147099 | 827/1512 | 54.70% | 1.088274 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 577/1116 | 51.70% | 1.147347 | 827/1512 | 54.70% | 1.088135 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 577/1116 | 51.70% | 1.147613 | 827/1512 | 54.70% | 1.088007 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 577/1116 | 51.70% | 1.152170 | 827/1512 | 54.70% | 1.090226 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 577/1116 | 51.70% | 1.152417 | 827/1512 | 54.70% | 1.090087 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 577/1116 | 51.70% | 1.152684 | 827/1512 | 54.70% | 1.089959 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 564/1116 | 50.54% | 1.141990 | 825/1512 | 54.56% | 1.086407 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 564/1116 | 50.54% | 1.142150 | 825/1512 | 54.56% | 1.086246 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 564/1116 | 50.54% | 1.142335 | 825/1512 | 54.56% | 1.086101 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 564/1116 | 50.54% | 1.144909 | 825/1512 | 54.56% | 1.086557 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 564/1116 | 50.54% | 1.145069 | 825/1512 | 54.56% | 1.086396 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 564/1116 | 50.54% | 1.145254 | 825/1512 | 54.56% | 1.086252 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 564/1116 | 50.54% | 1.148798 | 825/1512 | 54.56% | 1.087016 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 564/1116 | 50.54% | 1.148958 | 825/1512 | 54.56% | 1.086855 |
| Residual q 0.45; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 564/1116 | 50.54% | 1.149143 | 825/1512 | 54.56% | 1.086710 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.139914 | 830/1512 | 54.89% | 1.086704 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 594/1116 | 53.23% | 1.140094 | 830/1512 | 54.89% | 1.086617 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.140338 | 830/1512 | 54.89% | 1.086579 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.143380 | 830/1512 | 54.89% | 1.089184 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 594/1116 | 53.23% | 1.143559 | 830/1512 | 54.89% | 1.089097 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.143804 | 830/1512 | 54.89% | 1.089059 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.147555 | 830/1512 | 54.89% | 1.092236 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 594/1116 | 53.23% | 1.147734 | 830/1512 | 54.89% | 1.092149 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.147979 | 830/1512 | 54.89% | 1.092111 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 595/1116 | 53.32% | 1.137060 | 806/1512 | 53.31% | 1.085688 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 595/1116 | 53.32% | 1.137114 | 806/1512 | 53.31% | 1.085509 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 595/1116 | 53.32% | 1.137194 | 806/1512 | 53.31% | 1.085377 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 595/1116 | 53.32% | 1.139469 | 806/1512 | 53.31% | 1.086175 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 595/1116 | 53.32% | 1.139523 | 806/1512 | 53.31% | 1.085995 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 595/1116 | 53.32% | 1.139603 | 806/1512 | 53.31% | 1.085864 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 595/1116 | 53.32% | 1.142419 | 806/1512 | 53.31% | 1.087534 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 595/1116 | 53.32% | 1.142473 | 806/1512 | 53.31% | 1.087355 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 595/1116 | 53.32% | 1.142553 | 806/1512 | 53.31% | 1.087223 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.135077 | 827/1512 | 54.70% | 1.085437 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 598/1116 | 53.58% | 1.135070 | 827/1512 | 54.70% | 1.085267 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.135074 | 827/1512 | 54.70% | 1.085100 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.136521 | 827/1512 | 54.70% | 1.085581 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 598/1116 | 53.58% | 1.136514 | 827/1512 | 54.70% | 1.085411 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.136518 | 827/1512 | 54.70% | 1.085244 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.138577 | 827/1512 | 54.70% | 1.085725 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 598/1116 | 53.58% | 1.138570 | 827/1512 | 54.70% | 1.085555 |
| Residual q 0.45; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.138575 | 827/1512 | 54.70% | 1.085388 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 591/1116 | 52.96% | 1.140253 | 830/1512 | 54.89% | 1.087432 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 591/1116 | 52.96% | 1.140528 | 830/1512 | 54.89% | 1.087345 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 591/1116 | 52.96% | 1.140824 | 830/1512 | 54.89% | 1.087263 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 591/1116 | 52.96% | 1.143786 | 830/1512 | 54.89% | 1.090144 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 591/1116 | 52.96% | 1.144061 | 830/1512 | 54.89% | 1.090057 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 591/1116 | 52.96% | 1.144357 | 830/1512 | 54.89% | 1.089975 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 591/1116 | 52.96% | 1.148826 | 830/1512 | 54.89% | 1.093447 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 591/1116 | 52.96% | 1.149101 | 830/1512 | 54.89% | 1.093361 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 591/1116 | 52.96% | 1.149397 | 830/1512 | 54.89% | 1.093278 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.136946 | 823/1512 | 54.43% | 1.086293 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 594/1116 | 53.23% | 1.137081 | 823/1512 | 54.43% | 1.086159 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.137283 | 823/1512 | 54.43% | 1.086044 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.139444 | 823/1512 | 54.43% | 1.086923 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 594/1116 | 53.23% | 1.139579 | 823/1512 | 54.43% | 1.086789 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.139781 | 823/1512 | 54.43% | 1.086674 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.142451 | 823/1512 | 54.43% | 1.088382 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 594/1116 | 53.23% | 1.142586 | 823/1512 | 54.43% | 1.088248 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.142788 | 823/1512 | 54.43% | 1.088133 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 595/1116 | 53.32% | 1.134939 | 827/1512 | 54.70% | 1.086214 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 595/1116 | 53.32% | 1.134960 | 827/1512 | 54.70% | 1.086040 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 595/1116 | 53.32% | 1.135008 | 827/1512 | 54.70% | 1.085875 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 595/1116 | 53.32% | 1.136419 | 827/1512 | 54.70% | 1.086343 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 595/1116 | 53.32% | 1.136440 | 827/1512 | 54.70% | 1.086169 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 595/1116 | 53.32% | 1.136487 | 827/1512 | 54.70% | 1.086004 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 595/1116 | 53.32% | 1.138455 | 827/1512 | 54.70% | 1.086589 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 595/1116 | 53.32% | 1.138475 | 827/1512 | 54.70% | 1.086415 |
| Residual q 0.45; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 595/1116 | 53.32% | 1.138523 | 827/1512 | 54.70% | 1.086250 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.141767 | 833/1512 | 55.09% | 1.088834 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 584/1116 | 52.33% | 1.142174 | 833/1512 | 55.09% | 1.088769 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.142600 | 833/1512 | 55.09% | 1.088712 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.146425 | 833/1512 | 55.09% | 1.091959 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 584/1116 | 52.33% | 1.146832 | 833/1512 | 55.09% | 1.091894 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.147258 | 833/1512 | 55.09% | 1.091837 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.152491 | 833/1512 | 55.09% | 1.095605 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 584/1116 | 52.33% | 1.152898 | 833/1512 | 55.09% | 1.095540 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.153324 | 833/1512 | 55.09% | 1.095483 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 589/1116 | 52.78% | 1.137863 | 820/1512 | 54.23% | 1.087168 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 589/1116 | 52.78% | 1.138109 | 820/1512 | 54.23% | 1.087073 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 589/1116 | 52.78% | 1.138380 | 820/1512 | 54.23% | 1.087000 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 589/1116 | 52.78% | 1.140833 | 820/1512 | 54.23% | 1.087873 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 589/1116 | 52.78% | 1.141080 | 820/1512 | 54.23% | 1.087777 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 589/1116 | 52.78% | 1.141351 | 820/1512 | 54.23% | 1.087704 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 589/1116 | 52.78% | 1.144932 | 820/1512 | 54.23% | 1.089728 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 589/1116 | 52.78% | 1.145179 | 820/1512 | 54.23% | 1.089632 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 589/1116 | 52.78% | 1.145450 | 820/1512 | 54.23% | 1.089559 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 593/1116 | 53.14% | 1.135120 | 829/1512 | 54.83% | 1.086830 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 593/1116 | 53.14% | 1.135241 | 829/1512 | 54.83% | 1.086669 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 593/1116 | 53.14% | 1.135401 | 829/1512 | 54.83% | 1.086525 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 593/1116 | 53.14% | 1.136795 | 829/1512 | 54.83% | 1.086890 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 593/1116 | 53.14% | 1.136916 | 829/1512 | 54.83% | 1.086729 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 593/1116 | 53.14% | 1.137076 | 829/1512 | 54.83% | 1.086585 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 593/1116 | 53.14% | 1.139395 | 829/1512 | 54.83% | 1.087296 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 593/1116 | 53.14% | 1.139516 | 829/1512 | 54.83% | 1.087135 |
| Residual q 0.45; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 593/1116 | 53.14% | 1.139676 | 829/1512 | 54.83% | 1.086992 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 601/1116 | 53.85% | 1.140029 | 827/1512 | 54.70% | 1.087598 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 601/1116 | 53.85% | 1.140203 | 827/1512 | 54.70% | 1.087545 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 601/1116 | 53.85% | 1.140426 | 827/1512 | 54.70% | 1.087538 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 601/1116 | 53.85% | 1.143017 | 827/1512 | 54.70% | 1.089869 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 601/1116 | 53.85% | 1.143192 | 827/1512 | 54.70% | 1.089816 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 601/1116 | 53.85% | 1.143415 | 827/1512 | 54.70% | 1.089809 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 601/1116 | 53.85% | 1.146919 | 827/1512 | 54.70% | 1.092504 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 601/1116 | 53.85% | 1.147094 | 827/1512 | 54.70% | 1.092451 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 601/1116 | 53.85% | 1.147317 | 827/1512 | 54.70% | 1.092444 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 595/1116 | 53.32% | 1.137027 | 823/1512 | 54.43% | 1.085947 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 595/1116 | 53.32% | 1.137066 | 823/1512 | 54.43% | 1.085818 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 595/1116 | 53.32% | 1.137151 | 823/1512 | 54.43% | 1.085748 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 595/1116 | 53.32% | 1.139235 | 823/1512 | 54.43% | 1.086583 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 595/1116 | 53.32% | 1.139274 | 823/1512 | 54.43% | 1.086454 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 595/1116 | 53.32% | 1.139359 | 823/1512 | 54.43% | 1.086384 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 595/1116 | 53.32% | 1.141879 | 823/1512 | 54.43% | 1.087835 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 595/1116 | 53.32% | 1.141918 | 823/1512 | 54.43% | 1.087706 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 595/1116 | 53.32% | 1.142004 | 823/1512 | 54.43% | 1.087637 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 602/1116 | 53.94% | 1.135154 | 830/1512 | 54.89% | 1.085251 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 602/1116 | 53.94% | 1.135146 | 830/1512 | 54.89% | 1.085089 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 602/1116 | 53.94% | 1.135148 | 830/1512 | 54.89% | 1.084972 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 602/1116 | 53.94% | 1.136204 | 830/1512 | 54.89% | 1.085375 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 602/1116 | 53.94% | 1.136196 | 830/1512 | 54.89% | 1.085214 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 602/1116 | 53.94% | 1.136197 | 830/1512 | 54.89% | 1.085096 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 602/1116 | 53.94% | 1.137893 | 830/1512 | 54.89% | 1.085525 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 602/1116 | 53.94% | 1.137884 | 830/1512 | 54.89% | 1.085364 |
| Residual q 0.45; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 602/1116 | 53.94% | 1.137886 | 830/1512 | 54.89% | 1.085246 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 601/1116 | 53.85% | 1.138800 | 828/1512 | 54.76% | 1.087650 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 601/1116 | 53.85% | 1.138930 | 828/1512 | 54.76% | 1.087574 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 601/1116 | 53.85% | 1.139099 | 828/1512 | 54.76% | 1.087562 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 601/1116 | 53.85% | 1.141817 | 828/1512 | 54.76% | 1.090096 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 601/1116 | 53.85% | 1.141947 | 828/1512 | 54.76% | 1.090019 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 601/1116 | 53.85% | 1.142116 | 828/1512 | 54.76% | 1.090008 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 601/1116 | 53.85% | 1.145756 | 828/1512 | 54.76% | 1.092874 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 601/1116 | 53.85% | 1.145886 | 828/1512 | 54.76% | 1.092798 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 601/1116 | 53.85% | 1.146055 | 828/1512 | 54.76% | 1.092786 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136195 | 824/1512 | 54.50% | 1.086044 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 600/1116 | 53.76% | 1.136219 | 824/1512 | 54.50% | 1.085895 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136251 | 824/1512 | 54.50% | 1.085799 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.138216 | 824/1512 | 54.50% | 1.086713 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 600/1116 | 53.76% | 1.138240 | 824/1512 | 54.50% | 1.086564 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.138272 | 824/1512 | 54.50% | 1.086468 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.140956 | 824/1512 | 54.50% | 1.087990 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 600/1116 | 53.76% | 1.140980 | 824/1512 | 54.50% | 1.087841 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.141012 | 824/1512 | 54.50% | 1.087746 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 605/1116 | 54.21% | 1.134744 | 829/1512 | 54.83% | 1.085281 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 605/1116 | 54.21% | 1.134735 | 829/1512 | 54.83% | 1.085114 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 605/1116 | 54.21% | 1.134737 | 829/1512 | 54.83% | 1.084974 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 605/1116 | 54.21% | 1.135751 | 829/1512 | 54.83% | 1.085436 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 605/1116 | 54.21% | 1.135742 | 829/1512 | 54.83% | 1.085269 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 605/1116 | 54.21% | 1.135744 | 829/1512 | 54.83% | 1.085128 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 605/1116 | 54.21% | 1.137317 | 829/1512 | 54.83% | 1.085603 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 605/1116 | 54.21% | 1.137308 | 829/1512 | 54.83% | 1.085436 |
| Residual q 0.45; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 605/1116 | 54.21% | 1.137310 | 829/1512 | 54.83% | 1.085296 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.138100 | 828/1512 | 54.76% | 1.087825 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 594/1116 | 53.23% | 1.138243 | 828/1512 | 54.76% | 1.087746 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.138408 | 828/1512 | 54.76% | 1.087724 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.141136 | 828/1512 | 54.76% | 1.090340 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 594/1116 | 53.23% | 1.141278 | 828/1512 | 54.76% | 1.090261 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.141443 | 828/1512 | 54.76% | 1.090240 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.145483 | 828/1512 | 54.76% | 1.093156 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 594/1116 | 53.23% | 1.145625 | 828/1512 | 54.76% | 1.093077 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.145791 | 828/1512 | 54.76% | 1.093055 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.135922 | 823/1512 | 54.43% | 1.086152 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 599/1116 | 53.67% | 1.135950 | 823/1512 | 54.43% | 1.085985 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.136002 | 823/1512 | 54.43% | 1.085867 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.137645 | 823/1512 | 54.43% | 1.086854 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 599/1116 | 53.67% | 1.137673 | 823/1512 | 54.43% | 1.086687 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.137725 | 823/1512 | 54.43% | 1.086569 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.140337 | 823/1512 | 54.43% | 1.088173 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 599/1116 | 53.67% | 1.140365 | 823/1512 | 54.43% | 1.088006 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.140417 | 823/1512 | 54.43% | 1.087888 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 605/1116 | 54.21% | 1.134487 | 828/1512 | 54.76% | 1.085344 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 605/1116 | 54.21% | 1.134473 | 828/1512 | 54.76% | 1.085175 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 605/1116 | 54.21% | 1.134471 | 828/1512 | 54.76% | 1.085019 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 605/1116 | 54.21% | 1.135607 | 828/1512 | 54.76% | 1.085508 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 605/1116 | 54.21% | 1.135593 | 828/1512 | 54.76% | 1.085338 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 605/1116 | 54.21% | 1.135591 | 828/1512 | 54.76% | 1.085182 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 605/1116 | 54.21% | 1.137167 | 828/1512 | 54.76% | 1.085705 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 605/1116 | 54.21% | 1.137153 | 828/1512 | 54.76% | 1.085535 |
| Residual q 0.45; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 605/1116 | 54.21% | 1.137151 | 828/1512 | 54.76% | 1.085379 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 595/1116 | 53.32% | 1.140567 | 828/1512 | 54.76% | 1.086914 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 595/1116 | 53.32% | 1.140752 | 828/1512 | 54.76% | 1.086854 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 595/1116 | 53.32% | 1.140981 | 828/1512 | 54.76% | 1.086833 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 595/1116 | 53.32% | 1.143678 | 828/1512 | 54.76% | 1.089011 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 595/1116 | 53.32% | 1.143863 | 828/1512 | 54.76% | 1.088951 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 595/1116 | 53.32% | 1.144093 | 828/1512 | 54.76% | 1.088931 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 595/1116 | 53.32% | 1.147771 | 828/1512 | 54.76% | 1.091508 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 595/1116 | 53.32% | 1.147956 | 828/1512 | 54.76% | 1.091449 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 595/1116 | 53.32% | 1.148186 | 828/1512 | 54.76% | 1.091428 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 592/1116 | 53.05% | 1.137690 | 823/1512 | 54.43% | 1.085910 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 592/1116 | 53.05% | 1.137742 | 823/1512 | 54.43% | 1.085786 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 592/1116 | 53.05% | 1.137845 | 823/1512 | 54.43% | 1.085721 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 592/1116 | 53.05% | 1.140017 | 823/1512 | 54.43% | 1.086531 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 592/1116 | 53.05% | 1.140069 | 823/1512 | 54.43% | 1.086407 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 592/1116 | 53.05% | 1.140173 | 823/1512 | 54.43% | 1.086342 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 592/1116 | 53.05% | 1.142781 | 823/1512 | 54.43% | 1.087768 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 592/1116 | 53.05% | 1.142833 | 823/1512 | 54.43% | 1.087644 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 592/1116 | 53.05% | 1.142937 | 823/1512 | 54.43% | 1.087579 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.135769 | 830/1512 | 54.89% | 1.085282 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 594/1116 | 53.23% | 1.135761 | 830/1512 | 54.89% | 1.085121 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.135763 | 830/1512 | 54.89% | 1.085008 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.136928 | 830/1512 | 54.89% | 1.085340 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 594/1116 | 53.23% | 1.136920 | 830/1512 | 54.89% | 1.085179 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.136922 | 830/1512 | 54.89% | 1.085066 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.138725 | 830/1512 | 54.89% | 1.085478 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 594/1116 | 53.23% | 1.138717 | 830/1512 | 54.89% | 1.085317 |
| Residual q 0.45; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.138719 | 830/1512 | 54.89% | 1.085203 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 597/1116 | 53.49% | 1.139881 | 827/1512 | 54.70% | 1.087601 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 597/1116 | 53.49% | 1.140013 | 827/1512 | 54.70% | 1.087525 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 597/1116 | 53.49% | 1.140185 | 827/1512 | 54.70% | 1.087495 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 597/1116 | 53.49% | 1.143075 | 827/1512 | 54.70% | 1.089824 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 597/1116 | 53.49% | 1.143207 | 827/1512 | 54.70% | 1.089748 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 597/1116 | 53.49% | 1.143379 | 827/1512 | 54.70% | 1.089718 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 597/1116 | 53.49% | 1.147179 | 827/1512 | 54.70% | 1.092444 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 597/1116 | 53.49% | 1.147311 | 827/1512 | 54.70% | 1.092367 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 597/1116 | 53.49% | 1.147482 | 827/1512 | 54.70% | 1.092338 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 593/1116 | 53.14% | 1.136918 | 824/1512 | 54.50% | 1.085989 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 593/1116 | 53.14% | 1.136929 | 824/1512 | 54.50% | 1.085844 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 593/1116 | 53.14% | 1.136956 | 824/1512 | 54.50% | 1.085756 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 593/1116 | 53.14% | 1.139055 | 824/1512 | 54.50% | 1.086635 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 593/1116 | 53.14% | 1.139066 | 824/1512 | 54.50% | 1.086490 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 593/1116 | 53.14% | 1.139093 | 824/1512 | 54.50% | 1.086402 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 593/1116 | 53.14% | 1.141909 | 824/1512 | 54.50% | 1.087890 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 593/1116 | 53.14% | 1.141920 | 824/1512 | 54.50% | 1.087745 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 593/1116 | 53.14% | 1.141947 | 824/1512 | 54.50% | 1.087657 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 597/1116 | 53.49% | 1.135169 | 829/1512 | 54.83% | 1.085304 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 597/1116 | 53.49% | 1.135150 | 829/1512 | 54.83% | 1.085140 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 597/1116 | 53.49% | 1.135142 | 829/1512 | 54.83% | 1.085005 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 597/1116 | 53.49% | 1.136239 | 829/1512 | 54.83% | 1.085381 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 597/1116 | 53.49% | 1.136219 | 829/1512 | 54.83% | 1.085217 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 597/1116 | 53.49% | 1.136212 | 829/1512 | 54.83% | 1.085082 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 597/1116 | 53.49% | 1.137868 | 829/1512 | 54.83% | 1.085530 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 597/1116 | 53.49% | 1.137848 | 829/1512 | 54.83% | 1.085366 |
| Residual q 0.45; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 597/1116 | 53.49% | 1.137841 | 829/1512 | 54.83% | 1.085231 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.139911 | 827/1512 | 54.70% | 1.087716 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 598/1116 | 53.58% | 1.140024 | 827/1512 | 54.70% | 1.087619 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.140163 | 827/1512 | 54.70% | 1.087573 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.143232 | 827/1512 | 54.70% | 1.089968 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 598/1116 | 53.58% | 1.143345 | 827/1512 | 54.70% | 1.089872 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.143484 | 827/1512 | 54.70% | 1.089826 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.147777 | 827/1512 | 54.70% | 1.092606 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 598/1116 | 53.58% | 1.147890 | 827/1512 | 54.70% | 1.092509 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.148030 | 827/1512 | 54.70% | 1.092464 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.136612 | 823/1512 | 54.43% | 1.086077 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 599/1116 | 53.67% | 1.136615 | 823/1512 | 54.43% | 1.085917 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.136641 | 823/1512 | 54.43% | 1.085804 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.138447 | 823/1512 | 54.43% | 1.086748 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 599/1116 | 53.67% | 1.138449 | 823/1512 | 54.43% | 1.086589 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.138475 | 823/1512 | 54.43% | 1.086476 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.141132 | 823/1512 | 54.43% | 1.088021 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 599/1116 | 53.67% | 1.141134 | 823/1512 | 54.43% | 1.087861 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.141160 | 823/1512 | 54.43% | 1.087748 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.134849 | 828/1512 | 54.76% | 1.085326 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 599/1116 | 53.67% | 1.134829 | 828/1512 | 54.76% | 1.085165 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.134821 | 828/1512 | 54.76% | 1.085014 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.136032 | 828/1512 | 54.76% | 1.085422 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 599/1116 | 53.67% | 1.136012 | 828/1512 | 54.76% | 1.085260 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.136004 | 828/1512 | 54.76% | 1.085109 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.137546 | 828/1512 | 54.76% | 1.085593 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 599/1116 | 53.67% | 1.137526 | 828/1512 | 54.76% | 1.085431 |
| Residual q 0.45; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.137518 | 828/1512 | 54.76% | 1.085280 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.135386 | 824/1512 | 54.50% | 1.086143 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 594/1116 | 53.23% | 1.135414 | 824/1512 | 54.50% | 1.086085 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.135453 | 824/1512 | 54.50% | 1.086061 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.137205 | 824/1512 | 54.50% | 1.088020 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 594/1116 | 53.23% | 1.137232 | 824/1512 | 54.50% | 1.087961 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.137272 | 824/1512 | 54.50% | 1.087938 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.139552 | 824/1512 | 54.50% | 1.090500 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 594/1116 | 53.23% | 1.139579 | 824/1512 | 54.50% | 1.090442 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.139618 | 824/1512 | 54.50% | 1.090418 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.133638 | 824/1512 | 54.50% | 1.085276 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.133575 | 824/1512 | 54.50% | 1.085146 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.133530 | 824/1512 | 54.50% | 1.085047 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.133902 | 824/1512 | 54.50% | 1.085500 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.133839 | 824/1512 | 54.50% | 1.085371 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.133794 | 824/1512 | 54.50% | 1.085272 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.134881 | 824/1512 | 54.50% | 1.085893 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.134817 | 824/1512 | 54.50% | 1.085763 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.134772 | 824/1512 | 54.50% | 1.085664 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.132491 | 831/1512 | 54.96% | 1.085405 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.132362 | 831/1512 | 54.96% | 1.085296 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.132253 | 831/1512 | 54.96% | 1.085220 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.132567 | 831/1512 | 54.96% | 1.085461 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.132438 | 831/1512 | 54.96% | 1.085352 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.132329 | 831/1512 | 54.96% | 1.085276 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.132643 | 831/1512 | 54.96% | 1.085601 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.132515 | 831/1512 | 54.96% | 1.085492 |
| Residual q 0.45; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.132405 | 831/1512 | 54.96% | 1.085416 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.135237 | 814/1512 | 53.84% | 1.086935 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 598/1116 | 53.58% | 1.135349 | 814/1512 | 53.84% | 1.086859 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.135487 | 814/1512 | 53.84% | 1.086820 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.137288 | 814/1512 | 53.84% | 1.088939 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 598/1116 | 53.58% | 1.137400 | 814/1512 | 53.84% | 1.088863 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.137538 | 814/1512 | 53.84% | 1.088824 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.140116 | 814/1512 | 53.84% | 1.091833 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 598/1116 | 53.58% | 1.140228 | 814/1512 | 53.84% | 1.091756 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.140367 | 814/1512 | 53.84% | 1.091717 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.132852 | 827/1512 | 54.70% | 1.086153 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 599/1116 | 53.67% | 1.132863 | 827/1512 | 54.70% | 1.085994 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.132874 | 827/1512 | 54.70% | 1.085898 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.133171 | 827/1512 | 54.70% | 1.086546 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 599/1116 | 53.67% | 1.133182 | 827/1512 | 54.70% | 1.086387 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.133193 | 827/1512 | 54.70% | 1.086291 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.134242 | 827/1512 | 54.70% | 1.087190 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 599/1116 | 53.67% | 1.134254 | 827/1512 | 54.70% | 1.087031 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.134265 | 827/1512 | 54.70% | 1.086935 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.131742 | 831/1512 | 54.96% | 1.085749 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.131649 | 831/1512 | 54.96% | 1.085605 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131566 | 831/1512 | 54.96% | 1.085502 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.131465 | 831/1512 | 54.96% | 1.085838 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.131372 | 831/1512 | 54.96% | 1.085694 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.131290 | 831/1512 | 54.96% | 1.085591 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.131289 | 831/1512 | 54.96% | 1.085926 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.131195 | 831/1512 | 54.96% | 1.085782 |
| Residual q 0.45; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.131113 | 831/1512 | 54.96% | 1.085679 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 601/1116 | 53.85% | 1.136878 | 814/1512 | 53.84% | 1.087943 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 601/1116 | 53.85% | 1.137130 | 814/1512 | 53.84% | 1.087871 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 601/1116 | 53.85% | 1.137409 | 814/1512 | 53.84% | 1.087805 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 601/1116 | 53.85% | 1.139516 | 814/1512 | 53.84% | 1.090448 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 601/1116 | 53.85% | 1.139768 | 814/1512 | 53.84% | 1.090376 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 601/1116 | 53.85% | 1.140047 | 814/1512 | 53.84% | 1.090310 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 601/1116 | 53.85% | 1.142822 | 814/1512 | 53.84% | 1.093685 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 601/1116 | 53.85% | 1.143074 | 814/1512 | 53.84% | 1.093613 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 601/1116 | 53.85% | 1.143353 | 814/1512 | 53.84% | 1.093546 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 606/1116 | 54.30% | 1.133348 | 828/1512 | 54.76% | 1.086839 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 606/1116 | 54.30% | 1.133402 | 828/1512 | 54.76% | 1.086716 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 606/1116 | 54.30% | 1.133473 | 828/1512 | 54.76% | 1.086617 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 606/1116 | 54.30% | 1.134262 | 828/1512 | 54.76% | 1.087346 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 606/1116 | 54.30% | 1.134316 | 828/1512 | 54.76% | 1.087223 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 606/1116 | 54.30% | 1.134388 | 828/1512 | 54.76% | 1.087125 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 606/1116 | 54.30% | 1.136046 | 828/1512 | 54.76% | 1.088119 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 606/1116 | 54.30% | 1.136100 | 828/1512 | 54.76% | 1.087995 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 606/1116 | 54.30% | 1.136171 | 828/1512 | 54.76% | 1.087897 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.131825 | 832/1512 | 55.03% | 1.086082 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 600/1116 | 53.76% | 1.131766 | 832/1512 | 55.03% | 1.085930 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.131717 | 832/1512 | 55.03% | 1.085795 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.131832 | 832/1512 | 55.03% | 1.086176 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 600/1116 | 53.76% | 1.131773 | 832/1512 | 55.03% | 1.086025 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.131724 | 832/1512 | 55.03% | 1.085890 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.132088 | 832/1512 | 55.03% | 1.086287 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 600/1116 | 53.76% | 1.132028 | 832/1512 | 55.03% | 1.086135 |
| Residual q 0.45; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.131980 | 832/1512 | 55.03% | 1.086000 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 605/1116 | 54.21% | 1.136627 | 827/1512 | 54.70% | 1.086562 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 605/1116 | 54.21% | 1.136714 | 827/1512 | 54.70% | 1.086524 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 605/1116 | 54.21% | 1.136835 | 827/1512 | 54.70% | 1.086535 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 605/1116 | 54.21% | 1.138444 | 827/1512 | 54.70% | 1.088351 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 605/1116 | 54.21% | 1.138532 | 827/1512 | 54.70% | 1.088313 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 605/1116 | 54.21% | 1.138652 | 827/1512 | 54.70% | 1.088325 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 605/1116 | 54.21% | 1.140530 | 827/1512 | 54.70% | 1.090619 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 605/1116 | 54.21% | 1.140617 | 827/1512 | 54.70% | 1.090581 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 605/1116 | 54.21% | 1.140738 | 827/1512 | 54.70% | 1.090592 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.134615 | 825/1512 | 54.56% | 1.085223 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.134568 | 825/1512 | 54.56% | 1.085153 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.134532 | 825/1512 | 54.56% | 1.085135 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.134981 | 825/1512 | 54.56% | 1.085544 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.134934 | 825/1512 | 54.56% | 1.085474 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.134898 | 825/1512 | 54.56% | 1.085456 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.136145 | 825/1512 | 54.56% | 1.085956 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.136098 | 825/1512 | 54.56% | 1.085885 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.136062 | 825/1512 | 54.56% | 1.085867 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.133371 | 831/1512 | 54.96% | 1.085629 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.133281 | 831/1512 | 54.96% | 1.085578 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.133198 | 831/1512 | 54.96% | 1.085568 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.133525 | 831/1512 | 54.96% | 1.085665 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.133435 | 831/1512 | 54.96% | 1.085614 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.133352 | 831/1512 | 54.96% | 1.085604 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.133680 | 831/1512 | 54.96% | 1.085709 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.133590 | 831/1512 | 54.96% | 1.085658 |
| Residual q 0.45; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.133506 | 831/1512 | 54.96% | 1.085648 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 610/1116 | 54.66% | 1.135386 | 827/1512 | 54.70% | 1.086641 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 610/1116 | 54.66% | 1.135435 | 827/1512 | 54.70% | 1.086586 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 610/1116 | 54.66% | 1.135517 | 827/1512 | 54.70% | 1.086569 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 610/1116 | 54.66% | 1.137057 | 827/1512 | 54.70% | 1.088462 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 610/1116 | 54.66% | 1.137106 | 827/1512 | 54.70% | 1.088406 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 610/1116 | 54.66% | 1.137188 | 827/1512 | 54.70% | 1.088389 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 610/1116 | 54.66% | 1.139089 | 827/1512 | 54.70% | 1.090802 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 610/1116 | 54.66% | 1.139138 | 827/1512 | 54.70% | 1.090746 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 610/1116 | 54.66% | 1.139220 | 827/1512 | 54.70% | 1.090730 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.133804 | 824/1512 | 54.50% | 1.085265 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.133740 | 824/1512 | 54.50% | 1.085184 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.133699 | 824/1512 | 54.50% | 1.085132 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.133962 | 824/1512 | 54.50% | 1.085605 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.133898 | 824/1512 | 54.50% | 1.085524 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.133857 | 824/1512 | 54.50% | 1.085471 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.134586 | 824/1512 | 54.50% | 1.086034 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.134522 | 824/1512 | 54.50% | 1.085953 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.134481 | 824/1512 | 54.50% | 1.085901 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.132993 | 838/1512 | 55.42% | 1.085582 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 622/1116 | 55.73% | 1.132894 | 838/1512 | 55.42% | 1.085515 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.132813 | 838/1512 | 55.42% | 1.085477 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.132851 | 838/1512 | 55.42% | 1.085614 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 622/1116 | 55.73% | 1.132752 | 838/1512 | 55.42% | 1.085547 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.132671 | 838/1512 | 55.42% | 1.085508 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.132809 | 838/1512 | 55.42% | 1.085686 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 622/1116 | 55.73% | 1.132710 | 838/1512 | 55.42% | 1.085619 |
| Residual q 0.45; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.132629 | 838/1512 | 55.42% | 1.085581 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 609/1116 | 54.57% | 1.134851 | 827/1512 | 54.70% | 1.086734 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 609/1116 | 54.57% | 1.134850 | 827/1512 | 54.70% | 1.086662 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 609/1116 | 54.57% | 1.134861 | 827/1512 | 54.70% | 1.086627 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 609/1116 | 54.57% | 1.136213 | 827/1512 | 54.70% | 1.088618 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 609/1116 | 54.57% | 1.136212 | 827/1512 | 54.70% | 1.088546 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 609/1116 | 54.57% | 1.136223 | 827/1512 | 54.70% | 1.088511 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 609/1116 | 54.57% | 1.138090 | 827/1512 | 54.70% | 1.091002 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 609/1116 | 54.57% | 1.138089 | 827/1512 | 54.70% | 1.090931 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 609/1116 | 54.57% | 1.138101 | 827/1512 | 54.70% | 1.090896 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133420 | 823/1512 | 54.43% | 1.085333 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133353 | 823/1512 | 54.43% | 1.085231 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133294 | 823/1512 | 54.43% | 1.085160 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.133527 | 823/1512 | 54.43% | 1.085688 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.133461 | 823/1512 | 54.43% | 1.085586 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133401 | 823/1512 | 54.43% | 1.085514 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134170 | 823/1512 | 54.43% | 1.086138 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.134103 | 823/1512 | 54.43% | 1.086036 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134043 | 823/1512 | 54.43% | 1.085964 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.132745 | 837/1512 | 55.36% | 1.085526 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 616/1116 | 55.20% | 1.132639 | 837/1512 | 55.36% | 1.085435 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.132533 | 837/1512 | 55.36% | 1.085382 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.132465 | 837/1512 | 55.36% | 1.085549 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 616/1116 | 55.20% | 1.132359 | 837/1512 | 55.36% | 1.085458 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.132253 | 837/1512 | 55.36% | 1.085405 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.132206 | 837/1512 | 55.36% | 1.085646 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 616/1116 | 55.20% | 1.132099 | 837/1512 | 55.36% | 1.085556 |
| Residual q 0.45; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.131993 | 837/1512 | 55.36% | 1.085502 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 604/1116 | 54.12% | 1.137309 | 827/1512 | 54.70% | 1.086500 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 604/1116 | 54.12% | 1.137443 | 827/1512 | 54.70% | 1.086468 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 604/1116 | 54.12% | 1.137596 | 827/1512 | 54.70% | 1.086482 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 604/1116 | 54.12% | 1.139221 | 827/1512 | 54.70% | 1.088267 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 604/1116 | 54.12% | 1.139355 | 827/1512 | 54.70% | 1.088235 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 604/1116 | 54.12% | 1.139508 | 827/1512 | 54.70% | 1.088249 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 604/1116 | 54.12% | 1.141401 | 827/1512 | 54.70% | 1.090453 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 604/1116 | 54.12% | 1.141535 | 827/1512 | 54.70% | 1.090421 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 604/1116 | 54.12% | 1.141688 | 827/1512 | 54.70% | 1.090435 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 610/1116 | 54.66% | 1.134945 | 825/1512 | 54.56% | 1.085178 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 610/1116 | 54.66% | 1.134937 | 825/1512 | 54.56% | 1.085114 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 610/1116 | 54.66% | 1.134946 | 825/1512 | 54.56% | 1.085097 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 610/1116 | 54.66% | 1.135346 | 825/1512 | 54.56% | 1.085481 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 610/1116 | 54.66% | 1.135337 | 825/1512 | 54.56% | 1.085416 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 610/1116 | 54.66% | 1.135346 | 825/1512 | 54.56% | 1.085400 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 610/1116 | 54.66% | 1.136543 | 825/1512 | 54.56% | 1.085874 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 610/1116 | 54.66% | 1.136535 | 825/1512 | 54.56% | 1.085809 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 610/1116 | 54.66% | 1.136544 | 825/1512 | 54.56% | 1.085793 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.133548 | 831/1512 | 54.96% | 1.085695 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.133472 | 831/1512 | 54.96% | 1.085648 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.133418 | 831/1512 | 54.96% | 1.085642 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.133707 | 831/1512 | 54.96% | 1.085733 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.133631 | 831/1512 | 54.96% | 1.085687 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.133577 | 831/1512 | 54.96% | 1.085681 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.133866 | 831/1512 | 54.96% | 1.085772 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.133790 | 831/1512 | 54.96% | 1.085725 |
| Residual q 0.45; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.133736 | 831/1512 | 54.96% | 1.085719 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 604/1116 | 54.12% | 1.136000 | 827/1512 | 54.70% | 1.086545 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 604/1116 | 54.12% | 1.136073 | 827/1512 | 54.70% | 1.086495 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 604/1116 | 54.12% | 1.136178 | 827/1512 | 54.70% | 1.086480 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 604/1116 | 54.12% | 1.137748 | 827/1512 | 54.70% | 1.088332 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 604/1116 | 54.12% | 1.137821 | 827/1512 | 54.70% | 1.088282 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 604/1116 | 54.12% | 1.137926 | 827/1512 | 54.70% | 1.088267 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 604/1116 | 54.12% | 1.139857 | 827/1512 | 54.70% | 1.090551 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 604/1116 | 54.12% | 1.139930 | 827/1512 | 54.70% | 1.090500 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 604/1116 | 54.12% | 1.140035 | 827/1512 | 54.70% | 1.090485 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.134347 | 824/1512 | 54.50% | 1.085213 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.134293 | 824/1512 | 54.50% | 1.085135 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.134271 | 824/1512 | 54.50% | 1.085088 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.134582 | 824/1512 | 54.50% | 1.085528 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.134528 | 824/1512 | 54.50% | 1.085450 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.134506 | 824/1512 | 54.50% | 1.085403 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.135283 | 824/1512 | 54.50% | 1.085932 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.135229 | 824/1512 | 54.50% | 1.085854 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.135207 | 824/1512 | 54.50% | 1.085807 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.133412 | 838/1512 | 55.42% | 1.085678 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.133317 | 838/1512 | 55.42% | 1.085615 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.133236 | 838/1512 | 55.42% | 1.085586 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.133340 | 838/1512 | 55.42% | 1.085713 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.133245 | 838/1512 | 55.42% | 1.085650 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.133164 | 838/1512 | 55.42% | 1.085621 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.133368 | 838/1512 | 55.42% | 1.085748 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.133274 | 838/1512 | 55.42% | 1.085685 |
| Residual q 0.45; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.133193 | 838/1512 | 55.42% | 1.085655 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 613/1116 | 54.93% | 1.135477 | 827/1512 | 54.70% | 1.086598 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 613/1116 | 54.93% | 1.135468 | 827/1512 | 54.70% | 1.086531 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 613/1116 | 54.93% | 1.135476 | 827/1512 | 54.70% | 1.086493 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 613/1116 | 54.93% | 1.136921 | 827/1512 | 54.70% | 1.088404 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 613/1116 | 54.93% | 1.136912 | 827/1512 | 54.70% | 1.088337 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 613/1116 | 54.93% | 1.136920 | 827/1512 | 54.70% | 1.088298 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 613/1116 | 54.93% | 1.138866 | 827/1512 | 54.70% | 1.090659 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 613/1116 | 54.93% | 1.138857 | 827/1512 | 54.70% | 1.090592 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 613/1116 | 54.93% | 1.138865 | 827/1512 | 54.70% | 1.090553 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.133887 | 823/1512 | 54.43% | 1.085267 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.133817 | 823/1512 | 54.43% | 1.085169 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.133754 | 823/1512 | 54.43% | 1.085103 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.134087 | 823/1512 | 54.43% | 1.085591 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.134017 | 823/1512 | 54.43% | 1.085493 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.133954 | 823/1512 | 54.43% | 1.085427 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.134822 | 823/1512 | 54.43% | 1.086009 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.134752 | 823/1512 | 54.43% | 1.085911 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.134689 | 823/1512 | 54.43% | 1.085845 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.133258 | 837/1512 | 55.36% | 1.085662 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.133151 | 837/1512 | 55.36% | 1.085578 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.133044 | 837/1512 | 55.36% | 1.085534 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.133088 | 837/1512 | 55.36% | 1.085691 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.132981 | 837/1512 | 55.36% | 1.085608 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.132874 | 837/1512 | 55.36% | 1.085564 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.132938 | 837/1512 | 55.36% | 1.085721 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.132832 | 837/1512 | 55.36% | 1.085637 |
| Residual q 0.45; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.132725 | 837/1512 | 55.36% | 1.085593 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 608/1116 | 54.48% | 1.133678 | 827/1512 | 54.70% | 1.084398 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 608/1116 | 54.48% | 1.133608 | 827/1512 | 54.70% | 1.084288 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 608/1116 | 54.48% | 1.133557 | 827/1512 | 54.70% | 1.084231 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 608/1116 | 54.48% | 1.134608 | 827/1512 | 54.70% | 1.085278 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 608/1116 | 54.48% | 1.134538 | 827/1512 | 54.70% | 1.085169 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 608/1116 | 54.48% | 1.134486 | 827/1512 | 54.70% | 1.085112 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 608/1116 | 54.48% | 1.136304 | 827/1512 | 54.70% | 1.086628 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 608/1116 | 54.48% | 1.136234 | 827/1512 | 54.70% | 1.086519 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 608/1116 | 54.48% | 1.136183 | 827/1512 | 54.70% | 1.086462 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 603/1116 | 54.03% | 1.133951 | 816/1512 | 53.97% | 1.084880 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 603/1116 | 54.03% | 1.133898 | 816/1512 | 53.97% | 1.084729 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 603/1116 | 54.03% | 1.133852 | 816/1512 | 53.97% | 1.084597 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 603/1116 | 54.03% | 1.134771 | 816/1512 | 53.97% | 1.084845 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 603/1116 | 54.03% | 1.134718 | 816/1512 | 53.97% | 1.084694 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 603/1116 | 54.03% | 1.134672 | 816/1512 | 53.97% | 1.084562 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 603/1116 | 54.03% | 1.136321 | 816/1512 | 53.97% | 1.085158 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 603/1116 | 54.03% | 1.136268 | 816/1512 | 53.97% | 1.085007 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 603/1116 | 54.03% | 1.136222 | 816/1512 | 53.97% | 1.084874 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 584/1116 | 52.33% | 1.134514 | 819/1512 | 54.17% | 1.085222 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 584/1116 | 52.33% | 1.134478 | 819/1512 | 54.17% | 1.085081 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 584/1116 | 52.33% | 1.134445 | 819/1512 | 54.17% | 1.084957 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 584/1116 | 52.33% | 1.135133 | 819/1512 | 54.17% | 1.084895 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 584/1116 | 52.33% | 1.135097 | 819/1512 | 54.17% | 1.084754 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 584/1116 | 52.33% | 1.135064 | 819/1512 | 54.17% | 1.084630 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 584/1116 | 52.33% | 1.136436 | 819/1512 | 54.17% | 1.084696 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 584/1116 | 52.33% | 1.136400 | 819/1512 | 54.17% | 1.084555 |
| Residual q 0.475; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 584/1116 | 52.33% | 1.136367 | 819/1512 | 54.17% | 1.084431 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.133468 | 824/1512 | 54.50% | 1.085358 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 598/1116 | 53.58% | 1.133437 | 824/1512 | 54.50% | 1.085217 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.133441 | 824/1512 | 54.50% | 1.085119 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.134969 | 824/1512 | 54.50% | 1.086318 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 598/1116 | 53.58% | 1.134939 | 824/1512 | 54.50% | 1.086177 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.134943 | 824/1512 | 54.50% | 1.086079 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.137400 | 824/1512 | 54.50% | 1.087935 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 598/1116 | 53.58% | 1.137370 | 824/1512 | 54.50% | 1.087794 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.137374 | 824/1512 | 54.50% | 1.087696 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 603/1116 | 54.03% | 1.133917 | 813/1512 | 53.77% | 1.085186 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 603/1116 | 54.03% | 1.133900 | 813/1512 | 53.77% | 1.085029 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 603/1116 | 54.03% | 1.133899 | 813/1512 | 53.77% | 1.084881 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 603/1116 | 54.03% | 1.134977 | 813/1512 | 53.77% | 1.085184 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 603/1116 | 54.03% | 1.134960 | 813/1512 | 53.77% | 1.085027 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 603/1116 | 54.03% | 1.134959 | 813/1512 | 53.77% | 1.084878 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 603/1116 | 54.03% | 1.136832 | 813/1512 | 53.77% | 1.085450 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 603/1116 | 54.03% | 1.136814 | 813/1512 | 53.77% | 1.085293 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 603/1116 | 54.03% | 1.136814 | 813/1512 | 53.77% | 1.085145 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.134525 | 813/1512 | 53.77% | 1.085743 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 588/1116 | 52.69% | 1.134493 | 813/1512 | 53.77% | 1.085596 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.134464 | 813/1512 | 53.77% | 1.085454 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.135255 | 813/1512 | 53.77% | 1.085637 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 588/1116 | 52.69% | 1.135223 | 813/1512 | 53.77% | 1.085490 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.135194 | 813/1512 | 53.77% | 1.085348 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.136841 | 813/1512 | 53.77% | 1.085617 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 588/1116 | 52.69% | 1.136808 | 813/1512 | 53.77% | 1.085470 |
| Residual q 0.475; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.136779 | 813/1512 | 53.77% | 1.085329 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 605/1116 | 54.21% | 1.134903 | 826/1512 | 54.63% | 1.085353 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 605/1116 | 54.21% | 1.134989 | 826/1512 | 54.63% | 1.085235 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 605/1116 | 54.21% | 1.135097 | 826/1512 | 54.63% | 1.085145 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 605/1116 | 54.21% | 1.137603 | 826/1512 | 54.63% | 1.086468 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 605/1116 | 54.21% | 1.137689 | 826/1512 | 54.63% | 1.086350 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 605/1116 | 54.21% | 1.137798 | 826/1512 | 54.63% | 1.086260 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 605/1116 | 54.21% | 1.141171 | 826/1512 | 54.63% | 1.088408 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 605/1116 | 54.21% | 1.141257 | 826/1512 | 54.63% | 1.088290 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 605/1116 | 54.21% | 1.141365 | 826/1512 | 54.63% | 1.088200 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 607/1116 | 54.39% | 1.134731 | 812/1512 | 53.70% | 1.085623 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 607/1116 | 54.39% | 1.134788 | 812/1512 | 53.70% | 1.085455 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 607/1116 | 54.39% | 1.134861 | 812/1512 | 53.70% | 1.085307 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 607/1116 | 54.39% | 1.136596 | 812/1512 | 53.70% | 1.085645 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 607/1116 | 54.39% | 1.136653 | 812/1512 | 53.70% | 1.085477 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 607/1116 | 54.39% | 1.136726 | 812/1512 | 53.70% | 1.085329 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 607/1116 | 54.39% | 1.139642 | 812/1512 | 53.70% | 1.086131 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 607/1116 | 54.39% | 1.139698 | 812/1512 | 53.70% | 1.085963 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 607/1116 | 54.39% | 1.139772 | 812/1512 | 53.70% | 1.085815 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.134913 | 816/1512 | 53.97% | 1.086032 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 594/1116 | 53.23% | 1.134966 | 816/1512 | 53.97% | 1.085886 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.135032 | 816/1512 | 53.97% | 1.085753 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.136040 | 816/1512 | 53.97% | 1.085952 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 594/1116 | 53.23% | 1.136093 | 816/1512 | 53.97% | 1.085806 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.136160 | 816/1512 | 53.97% | 1.085673 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.138146 | 816/1512 | 53.97% | 1.085989 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 594/1116 | 53.23% | 1.138199 | 816/1512 | 53.97% | 1.085842 |
| Residual q 0.475; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.138266 | 816/1512 | 53.97% | 1.085710 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 603/1116 | 54.03% | 1.135915 | 827/1512 | 54.70% | 1.084372 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 603/1116 | 54.03% | 1.135968 | 827/1512 | 54.70% | 1.084329 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 603/1116 | 54.03% | 1.136071 | 827/1512 | 54.70% | 1.084330 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 603/1116 | 54.03% | 1.137367 | 827/1512 | 54.70% | 1.085246 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 603/1116 | 54.03% | 1.137420 | 827/1512 | 54.70% | 1.085203 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 603/1116 | 54.03% | 1.137523 | 827/1512 | 54.70% | 1.085204 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 603/1116 | 54.03% | 1.139308 | 827/1512 | 54.70% | 1.086590 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 603/1116 | 54.03% | 1.139362 | 827/1512 | 54.70% | 1.086546 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 603/1116 | 54.03% | 1.139464 | 827/1512 | 54.70% | 1.086548 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 605/1116 | 54.21% | 1.135761 | 816/1512 | 53.97% | 1.084785 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 605/1116 | 54.21% | 1.135754 | 816/1512 | 53.97% | 1.084663 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 605/1116 | 54.21% | 1.135757 | 816/1512 | 53.97% | 1.084593 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 605/1116 | 54.21% | 1.136729 | 816/1512 | 53.97% | 1.084734 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 605/1116 | 54.21% | 1.136723 | 816/1512 | 53.97% | 1.084612 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 605/1116 | 54.21% | 1.136725 | 816/1512 | 53.97% | 1.084542 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 605/1116 | 54.21% | 1.138489 | 816/1512 | 53.97% | 1.085037 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 605/1116 | 54.21% | 1.138482 | 816/1512 | 53.97% | 1.084916 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 605/1116 | 54.21% | 1.138485 | 816/1512 | 53.97% | 1.084846 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 588/1116 | 52.69% | 1.136094 | 819/1512 | 54.17% | 1.085240 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 588/1116 | 52.69% | 1.136085 | 819/1512 | 54.17% | 1.085111 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 588/1116 | 52.69% | 1.136078 | 819/1512 | 54.17% | 1.084986 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 588/1116 | 52.69% | 1.136643 | 819/1512 | 54.17% | 1.084981 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 588/1116 | 52.69% | 1.136634 | 819/1512 | 54.17% | 1.084851 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 588/1116 | 52.69% | 1.136627 | 819/1512 | 54.17% | 1.084727 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 588/1116 | 52.69% | 1.138033 | 819/1512 | 54.17% | 1.084741 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 588/1116 | 52.69% | 1.138024 | 819/1512 | 54.17% | 1.084612 |
| Residual q 0.475; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 588/1116 | 52.69% | 1.138017 | 819/1512 | 54.17% | 1.084487 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 603/1116 | 54.03% | 1.135560 | 825/1512 | 54.56% | 1.084599 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 603/1116 | 54.03% | 1.135575 | 825/1512 | 54.56% | 1.084535 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 603/1116 | 54.03% | 1.135618 | 825/1512 | 54.56% | 1.084498 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 603/1116 | 54.03% | 1.137051 | 825/1512 | 54.56% | 1.085432 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 603/1116 | 54.03% | 1.137066 | 825/1512 | 54.56% | 1.085367 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 603/1116 | 54.03% | 1.137109 | 825/1512 | 54.56% | 1.085330 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 603/1116 | 54.03% | 1.139184 | 825/1512 | 54.56% | 1.086798 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 603/1116 | 54.03% | 1.139200 | 825/1512 | 54.56% | 1.086733 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 603/1116 | 54.03% | 1.139242 | 825/1512 | 54.56% | 1.086696 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 603/1116 | 54.03% | 1.135475 | 813/1512 | 53.77% | 1.085037 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 603/1116 | 54.03% | 1.135470 | 813/1512 | 53.77% | 1.084896 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 603/1116 | 54.03% | 1.135465 | 813/1512 | 53.77% | 1.084808 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 603/1116 | 54.03% | 1.136437 | 813/1512 | 53.77% | 1.085036 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 603/1116 | 54.03% | 1.136432 | 813/1512 | 53.77% | 1.084895 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 603/1116 | 54.03% | 1.136427 | 813/1512 | 53.77% | 1.084807 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 603/1116 | 54.03% | 1.138349 | 813/1512 | 53.77% | 1.085294 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 603/1116 | 54.03% | 1.138343 | 813/1512 | 53.77% | 1.085153 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 603/1116 | 54.03% | 1.138339 | 813/1512 | 53.77% | 1.085065 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 593/1116 | 53.14% | 1.135842 | 814/1512 | 53.84% | 1.085118 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 593/1116 | 53.14% | 1.135827 | 814/1512 | 53.84% | 1.084981 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 593/1116 | 53.14% | 1.135812 | 814/1512 | 53.84% | 1.084848 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 593/1116 | 53.14% | 1.136384 | 814/1512 | 53.84% | 1.084946 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 593/1116 | 53.14% | 1.136369 | 814/1512 | 53.84% | 1.084809 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 593/1116 | 53.14% | 1.136354 | 814/1512 | 53.84% | 1.084676 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 593/1116 | 53.14% | 1.137915 | 814/1512 | 53.84% | 1.084841 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 593/1116 | 53.14% | 1.137900 | 814/1512 | 53.84% | 1.084704 |
| Residual q 0.475; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 593/1116 | 53.14% | 1.137885 | 814/1512 | 53.84% | 1.084571 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.135475 | 825/1512 | 54.56% | 1.085567 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 598/1116 | 53.58% | 1.135469 | 825/1512 | 54.56% | 1.085497 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.135495 | 825/1512 | 54.56% | 1.085482 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.137137 | 825/1512 | 54.56% | 1.086531 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 598/1116 | 53.58% | 1.137130 | 825/1512 | 54.56% | 1.086461 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.137156 | 825/1512 | 54.56% | 1.086446 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.139461 | 825/1512 | 54.56% | 1.088183 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 598/1116 | 53.58% | 1.139455 | 825/1512 | 54.56% | 1.088113 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.139481 | 825/1512 | 54.56% | 1.088098 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 602/1116 | 53.94% | 1.135430 | 813/1512 | 53.77% | 1.084718 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 602/1116 | 53.94% | 1.135420 | 813/1512 | 53.77% | 1.084564 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 602/1116 | 53.94% | 1.135427 | 813/1512 | 53.77% | 1.084451 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 602/1116 | 53.94% | 1.136591 | 813/1512 | 53.77% | 1.084670 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 602/1116 | 53.94% | 1.136582 | 813/1512 | 53.77% | 1.084516 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 602/1116 | 53.94% | 1.136589 | 813/1512 | 53.77% | 1.084404 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 602/1116 | 53.94% | 1.138494 | 813/1512 | 53.77% | 1.084881 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 602/1116 | 53.94% | 1.138485 | 813/1512 | 53.77% | 1.084728 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 602/1116 | 53.94% | 1.138491 | 813/1512 | 53.77% | 1.084615 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.135843 | 817/1512 | 54.03% | 1.085296 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 600/1116 | 53.76% | 1.135843 | 817/1512 | 54.03% | 1.085147 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.135846 | 817/1512 | 54.03% | 1.085014 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.136527 | 817/1512 | 54.03% | 1.085229 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 600/1116 | 53.76% | 1.136527 | 817/1512 | 54.03% | 1.085080 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.136530 | 817/1512 | 54.03% | 1.084947 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.138239 | 817/1512 | 54.03% | 1.085183 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 600/1116 | 53.76% | 1.138240 | 817/1512 | 54.03% | 1.085034 |
| Residual q 0.475; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.138242 | 817/1512 | 54.03% | 1.084901 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136541 | 827/1512 | 54.70% | 1.084249 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 600/1116 | 53.76% | 1.136661 | 827/1512 | 54.70% | 1.084229 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136808 | 827/1512 | 54.70% | 1.084251 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.138049 | 827/1512 | 54.70% | 1.085105 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 600/1116 | 53.76% | 1.138169 | 827/1512 | 54.70% | 1.085085 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.138317 | 827/1512 | 54.70% | 1.085107 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.139949 | 827/1512 | 54.70% | 1.086463 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 600/1116 | 53.76% | 1.140069 | 827/1512 | 54.70% | 1.086443 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.140216 | 827/1512 | 54.70% | 1.086466 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136451 | 816/1512 | 53.97% | 1.084687 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 600/1116 | 53.76% | 1.136482 | 816/1512 | 53.97% | 1.084580 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136554 | 816/1512 | 53.97% | 1.084529 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.137701 | 816/1512 | 53.97% | 1.084590 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 600/1116 | 53.76% | 1.137733 | 816/1512 | 53.97% | 1.084482 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.137805 | 816/1512 | 53.97% | 1.084432 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.139481 | 816/1512 | 53.97% | 1.084878 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 600/1116 | 53.76% | 1.139513 | 816/1512 | 53.97% | 1.084771 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.139585 | 816/1512 | 53.97% | 1.084720 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 591/1116 | 52.96% | 1.136838 | 819/1512 | 54.17% | 1.085188 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 591/1116 | 52.96% | 1.136848 | 819/1512 | 54.17% | 1.085055 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 591/1116 | 52.96% | 1.136857 | 819/1512 | 54.17% | 1.084937 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 591/1116 | 52.96% | 1.137464 | 819/1512 | 54.17% | 1.084931 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 591/1116 | 52.96% | 1.137473 | 819/1512 | 54.17% | 1.084798 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 591/1116 | 52.96% | 1.137483 | 819/1512 | 54.17% | 1.084680 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 591/1116 | 52.96% | 1.139014 | 819/1512 | 54.17% | 1.084677 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 591/1116 | 52.96% | 1.139023 | 819/1512 | 54.17% | 1.084544 |
| Residual q 0.475; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 591/1116 | 52.96% | 1.139032 | 819/1512 | 54.17% | 1.084426 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.136428 | 825/1512 | 54.56% | 1.084373 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 599/1116 | 53.67% | 1.136533 | 825/1512 | 54.56% | 1.084342 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.136673 | 825/1512 | 54.56% | 1.084344 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.138059 | 825/1512 | 54.56% | 1.085176 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 599/1116 | 53.67% | 1.138164 | 825/1512 | 54.56% | 1.085144 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.138304 | 825/1512 | 54.56% | 1.085146 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.140157 | 825/1512 | 54.56% | 1.086460 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 599/1116 | 53.67% | 1.140262 | 825/1512 | 54.56% | 1.086428 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.140402 | 825/1512 | 54.56% | 1.086430 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136383 | 814/1512 | 53.84% | 1.084269 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 600/1116 | 53.76% | 1.136409 | 814/1512 | 53.84% | 1.084138 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136486 | 814/1512 | 53.84% | 1.084061 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.137739 | 814/1512 | 53.84% | 1.084150 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 600/1116 | 53.76% | 1.137765 | 814/1512 | 53.84% | 1.084019 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.137841 | 814/1512 | 53.84% | 1.083943 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.139674 | 814/1512 | 53.84% | 1.084366 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 600/1116 | 53.76% | 1.139700 | 814/1512 | 53.84% | 1.084235 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.139777 | 814/1512 | 53.84% | 1.084159 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 592/1116 | 53.05% | 1.136824 | 814/1512 | 53.84% | 1.085018 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 592/1116 | 53.05% | 1.136835 | 814/1512 | 53.84% | 1.084876 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 592/1116 | 53.05% | 1.136849 | 814/1512 | 53.84% | 1.084746 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 592/1116 | 53.05% | 1.137459 | 814/1512 | 53.84% | 1.084785 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 592/1116 | 53.05% | 1.137470 | 814/1512 | 53.84% | 1.084643 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 592/1116 | 53.05% | 1.137484 | 814/1512 | 53.84% | 1.084513 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 592/1116 | 53.05% | 1.139165 | 814/1512 | 53.84% | 1.084642 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 592/1116 | 53.05% | 1.139176 | 814/1512 | 53.84% | 1.084500 |
| Residual q 0.475; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 592/1116 | 53.05% | 1.139190 | 814/1512 | 53.84% | 1.084370 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136534 | 826/1512 | 54.63% | 1.084592 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 600/1116 | 53.76% | 1.136632 | 826/1512 | 54.63% | 1.084541 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136768 | 826/1512 | 54.63% | 1.084533 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.138387 | 826/1512 | 54.63% | 1.085334 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 600/1116 | 53.76% | 1.138485 | 826/1512 | 54.63% | 1.085282 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.138620 | 826/1512 | 54.63% | 1.085274 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.140688 | 826/1512 | 54.63% | 1.086819 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 600/1116 | 53.76% | 1.140785 | 826/1512 | 54.63% | 1.086767 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.140921 | 826/1512 | 54.63% | 1.086759 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.136449 | 813/1512 | 53.77% | 1.084424 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 594/1116 | 53.23% | 1.136474 | 813/1512 | 53.77% | 1.084285 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.136543 | 813/1512 | 53.77% | 1.084199 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.137982 | 813/1512 | 53.77% | 1.084346 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 594/1116 | 53.23% | 1.138008 | 813/1512 | 53.77% | 1.084207 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.138077 | 813/1512 | 53.77% | 1.084121 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.140073 | 813/1512 | 53.77% | 1.084515 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 594/1116 | 53.23% | 1.140098 | 813/1512 | 53.77% | 1.084376 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.140167 | 813/1512 | 53.77% | 1.084290 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 594/1116 | 53.23% | 1.136759 | 817/1512 | 54.03% | 1.085015 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 594/1116 | 53.23% | 1.136773 | 817/1512 | 54.03% | 1.084869 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 594/1116 | 53.23% | 1.136787 | 817/1512 | 54.03% | 1.084736 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 594/1116 | 53.23% | 1.137547 | 817/1512 | 54.03% | 1.084926 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 594/1116 | 53.23% | 1.137561 | 817/1512 | 54.03% | 1.084780 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 594/1116 | 53.23% | 1.137575 | 817/1512 | 54.03% | 1.084647 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 594/1116 | 53.23% | 1.139365 | 817/1512 | 54.03% | 1.084850 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 594/1116 | 53.23% | 1.139379 | 817/1512 | 54.03% | 1.084704 |
| Residual q 0.475; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 594/1116 | 53.23% | 1.139393 | 817/1512 | 54.03% | 1.084571 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131624 | 812/1512 | 53.70% | 1.084248 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.131534 | 812/1512 | 53.70% | 1.084203 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131459 | 812/1512 | 53.70% | 1.084213 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131942 | 812/1512 | 53.70% | 1.084483 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.131852 | 812/1512 | 53.70% | 1.084438 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131777 | 812/1512 | 53.70% | 1.084447 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132779 | 812/1512 | 53.70% | 1.085610 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.132688 | 812/1512 | 53.70% | 1.085566 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132613 | 812/1512 | 53.70% | 1.085575 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.131539 | 826/1512 | 54.63% | 1.084972 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.131403 | 826/1512 | 54.63% | 1.084908 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.131284 | 826/1512 | 54.63% | 1.084888 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.131567 | 826/1512 | 54.63% | 1.084807 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.131431 | 826/1512 | 54.63% | 1.084744 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.131312 | 826/1512 | 54.63% | 1.084723 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.131799 | 826/1512 | 54.63% | 1.084735 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.131662 | 826/1512 | 54.63% | 1.084671 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.131543 | 826/1512 | 54.63% | 1.084651 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.131787 | 831/1512 | 54.96% | 1.086036 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.131649 | 831/1512 | 54.96% | 1.085952 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131528 | 831/1512 | 54.96% | 1.085917 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.131789 | 831/1512 | 54.96% | 1.085857 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.131651 | 831/1512 | 54.96% | 1.085773 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.131530 | 831/1512 | 54.96% | 1.085739 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.131859 | 831/1512 | 54.96% | 1.085726 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.131721 | 831/1512 | 54.96% | 1.085641 |
| Residual q 0.475; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.131600 | 831/1512 | 54.96% | 1.085607 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.131005 | 808/1512 | 53.44% | 1.085132 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 622/1116 | 55.73% | 1.130909 | 808/1512 | 53.44% | 1.085046 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130821 | 808/1512 | 53.44% | 1.085009 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.131823 | 808/1512 | 53.44% | 1.085457 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 622/1116 | 55.73% | 1.131728 | 808/1512 | 53.44% | 1.085371 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.131640 | 808/1512 | 53.44% | 1.085334 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.133390 | 808/1512 | 53.44% | 1.086468 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 622/1116 | 55.73% | 1.133295 | 808/1512 | 53.44% | 1.086382 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.133207 | 808/1512 | 53.44% | 1.086345 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.130901 | 827/1512 | 54.70% | 1.085158 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 622/1116 | 55.73% | 1.130807 | 827/1512 | 54.70% | 1.085042 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130717 | 827/1512 | 54.70% | 1.084981 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.131137 | 827/1512 | 54.70% | 1.085156 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 622/1116 | 55.73% | 1.131043 | 827/1512 | 54.70% | 1.085039 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.130953 | 827/1512 | 54.70% | 1.084979 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.131923 | 827/1512 | 54.70% | 1.085153 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 622/1116 | 55.73% | 1.131829 | 827/1512 | 54.70% | 1.085037 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.131738 | 827/1512 | 54.70% | 1.084976 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130982 | 831/1512 | 54.96% | 1.085795 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 617/1116 | 55.29% | 1.130854 | 831/1512 | 54.96% | 1.085682 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130774 | 831/1512 | 54.96% | 1.085603 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.131017 | 831/1512 | 54.96% | 1.085648 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 617/1116 | 55.29% | 1.130889 | 831/1512 | 54.96% | 1.085534 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130809 | 831/1512 | 54.96% | 1.085455 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.131302 | 831/1512 | 54.96% | 1.085572 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 617/1116 | 55.29% | 1.131174 | 831/1512 | 54.96% | 1.085459 |
| Residual q 0.475; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.131094 | 831/1512 | 54.96% | 1.085380 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.132067 | 812/1512 | 53.70% | 1.085643 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.132057 | 812/1512 | 53.70% | 1.085548 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.132060 | 812/1512 | 53.70% | 1.085517 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.133449 | 812/1512 | 53.70% | 1.086117 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.133439 | 812/1512 | 53.70% | 1.086022 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.133442 | 812/1512 | 53.70% | 1.085991 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.135690 | 812/1512 | 53.70% | 1.087382 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.135680 | 812/1512 | 53.70% | 1.087287 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.135683 | 812/1512 | 53.70% | 1.087256 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 613/1116 | 54.93% | 1.131116 | 827/1512 | 54.70% | 1.085423 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 613/1116 | 54.93% | 1.131041 | 827/1512 | 54.70% | 1.085282 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 613/1116 | 54.93% | 1.131000 | 827/1512 | 54.70% | 1.085177 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 613/1116 | 54.93% | 1.132112 | 827/1512 | 54.70% | 1.085484 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 613/1116 | 54.93% | 1.132036 | 827/1512 | 54.70% | 1.085343 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 613/1116 | 54.93% | 1.131995 | 827/1512 | 54.70% | 1.085238 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 613/1116 | 54.93% | 1.133310 | 827/1512 | 54.70% | 1.085561 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 613/1116 | 54.93% | 1.133235 | 827/1512 | 54.70% | 1.085419 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 613/1116 | 54.93% | 1.133194 | 827/1512 | 54.70% | 1.085315 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.130858 | 833/1512 | 55.09% | 1.085775 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.130783 | 833/1512 | 55.09% | 1.085654 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.130721 | 833/1512 | 55.09% | 1.085544 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.131214 | 833/1512 | 55.09% | 1.085798 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.131139 | 833/1512 | 55.09% | 1.085677 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.131076 | 833/1512 | 55.09% | 1.085567 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.132009 | 833/1512 | 55.09% | 1.085821 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.131934 | 833/1512 | 55.09% | 1.085700 |
| Residual q 0.475; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.131871 | 833/1512 | 55.09% | 1.085590 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.134106 | 812/1512 | 53.70% | 1.084301 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.134122 | 812/1512 | 53.70% | 1.084312 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.134137 | 812/1512 | 53.70% | 1.084367 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.134649 | 812/1512 | 53.70% | 1.084525 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.134664 | 812/1512 | 53.70% | 1.084537 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.134680 | 812/1512 | 53.70% | 1.084591 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.135991 | 812/1512 | 53.70% | 1.085703 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.136007 | 812/1512 | 53.70% | 1.085714 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.136022 | 812/1512 | 53.70% | 1.085769 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.133548 | 826/1512 | 54.63% | 1.085161 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.133502 | 826/1512 | 54.63% | 1.085157 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.133488 | 826/1512 | 54.63% | 1.085186 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.133740 | 826/1512 | 54.63% | 1.084967 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.133695 | 826/1512 | 54.63% | 1.084963 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.133681 | 826/1512 | 54.63% | 1.084992 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.134359 | 826/1512 | 54.63% | 1.084837 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.134314 | 826/1512 | 54.63% | 1.084833 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.134300 | 826/1512 | 54.63% | 1.084862 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.132985 | 830/1512 | 54.89% | 1.086198 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.132894 | 830/1512 | 54.89% | 1.086166 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.132808 | 830/1512 | 54.89% | 1.086185 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.133109 | 830/1512 | 54.89% | 1.086028 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.133018 | 830/1512 | 54.89% | 1.085996 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.132932 | 830/1512 | 54.89% | 1.086015 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.133256 | 830/1512 | 54.89% | 1.085871 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.133165 | 830/1512 | 54.89% | 1.085839 |
| Residual q 0.475; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.133079 | 830/1512 | 54.89% | 1.085858 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.133602 | 809/1512 | 53.51% | 1.084534 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.133605 | 809/1512 | 53.51% | 1.084522 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.133609 | 809/1512 | 53.51% | 1.084560 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.134122 | 809/1512 | 53.51% | 1.084744 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.134125 | 809/1512 | 53.51% | 1.084732 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.134128 | 809/1512 | 53.51% | 1.084770 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.135429 | 809/1512 | 53.51% | 1.085743 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.135432 | 809/1512 | 53.51% | 1.085731 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.135435 | 809/1512 | 53.51% | 1.085769 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.133004 | 827/1512 | 54.70% | 1.085083 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.132957 | 827/1512 | 54.70% | 1.085050 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.132930 | 827/1512 | 54.70% | 1.085057 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.133188 | 827/1512 | 54.70% | 1.085065 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.133141 | 827/1512 | 54.70% | 1.085032 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.133114 | 827/1512 | 54.70% | 1.085038 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.133776 | 827/1512 | 54.70% | 1.085046 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.133729 | 827/1512 | 54.70% | 1.085014 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.133702 | 827/1512 | 54.70% | 1.085020 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.132622 | 831/1512 | 54.96% | 1.085923 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.132524 | 831/1512 | 54.96% | 1.085869 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.132449 | 831/1512 | 54.96% | 1.085860 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.132708 | 831/1512 | 54.96% | 1.085806 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.132610 | 831/1512 | 54.96% | 1.085752 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.132535 | 831/1512 | 54.96% | 1.085742 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.132878 | 831/1512 | 54.96% | 1.085688 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.132780 | 831/1512 | 54.96% | 1.085634 |
| Residual q 0.475; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.132705 | 831/1512 | 54.96% | 1.085625 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.133110 | 813/1512 | 53.77% | 1.084854 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.133084 | 813/1512 | 53.77% | 1.084808 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.133093 | 813/1512 | 53.77% | 1.084826 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.133678 | 813/1512 | 53.77% | 1.085060 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.133652 | 813/1512 | 53.77% | 1.085015 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.133661 | 813/1512 | 53.77% | 1.085032 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.135222 | 813/1512 | 53.77% | 1.086134 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.135196 | 813/1512 | 53.77% | 1.086089 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.135205 | 813/1512 | 53.77% | 1.086107 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.132429 | 827/1512 | 54.70% | 1.085308 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 615/1116 | 55.11% | 1.132351 | 827/1512 | 54.70% | 1.085263 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.132304 | 827/1512 | 54.70% | 1.085246 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.132638 | 827/1512 | 54.70% | 1.085358 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 615/1116 | 55.11% | 1.132559 | 827/1512 | 54.70% | 1.085314 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.132512 | 827/1512 | 54.70% | 1.085296 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.133299 | 827/1512 | 54.70% | 1.085408 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 615/1116 | 55.11% | 1.133221 | 827/1512 | 54.70% | 1.085364 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.133174 | 827/1512 | 54.70% | 1.085346 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 613/1116 | 54.93% | 1.132036 | 833/1512 | 55.09% | 1.085759 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 613/1116 | 54.93% | 1.131944 | 833/1512 | 55.09% | 1.085684 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 613/1116 | 54.93% | 1.131862 | 833/1512 | 55.09% | 1.085659 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 613/1116 | 54.93% | 1.132103 | 833/1512 | 55.09% | 1.085676 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 613/1116 | 54.93% | 1.132011 | 833/1512 | 55.09% | 1.085601 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 613/1116 | 54.93% | 1.131930 | 833/1512 | 55.09% | 1.085576 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 613/1116 | 54.93% | 1.132317 | 833/1512 | 55.09% | 1.085678 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 613/1116 | 54.93% | 1.132225 | 833/1512 | 55.09% | 1.085603 |
| Residual q 0.475; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 613/1116 | 54.93% | 1.132143 | 833/1512 | 55.09% | 1.085578 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.133947 | 812/1512 | 53.70% | 1.084196 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.133965 | 812/1512 | 53.70% | 1.084234 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.134010 | 812/1512 | 53.70% | 1.084314 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.134561 | 812/1512 | 53.70% | 1.084400 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.134579 | 812/1512 | 53.70% | 1.084438 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.134624 | 812/1512 | 53.70% | 1.084517 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.135973 | 812/1512 | 53.70% | 1.085648 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.135991 | 812/1512 | 53.70% | 1.085686 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.136035 | 812/1512 | 53.70% | 1.085765 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 612/1116 | 54.84% | 1.133434 | 826/1512 | 54.63% | 1.085157 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 612/1116 | 54.84% | 1.133403 | 826/1512 | 54.63% | 1.085172 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 612/1116 | 54.84% | 1.133387 | 826/1512 | 54.63% | 1.085226 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 612/1116 | 54.84% | 1.133564 | 826/1512 | 54.63% | 1.084963 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 612/1116 | 54.84% | 1.133534 | 826/1512 | 54.63% | 1.084979 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 612/1116 | 54.84% | 1.133518 | 826/1512 | 54.63% | 1.085032 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 612/1116 | 54.84% | 1.134106 | 826/1512 | 54.63% | 1.084861 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 612/1116 | 54.84% | 1.134075 | 826/1512 | 54.63% | 1.084876 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 612/1116 | 54.84% | 1.134059 | 826/1512 | 54.63% | 1.084930 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 613/1116 | 54.93% | 1.133179 | 831/1512 | 54.96% | 1.086210 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 613/1116 | 54.93% | 1.133102 | 831/1512 | 54.96% | 1.086194 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 613/1116 | 54.93% | 1.133031 | 831/1512 | 54.96% | 1.086230 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 613/1116 | 54.93% | 1.133305 | 831/1512 | 54.96% | 1.086018 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 613/1116 | 54.93% | 1.133227 | 831/1512 | 54.96% | 1.086003 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 613/1116 | 54.93% | 1.133157 | 831/1512 | 54.96% | 1.086039 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 613/1116 | 54.93% | 1.133431 | 831/1512 | 54.96% | 1.085858 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 613/1116 | 54.93% | 1.133353 | 831/1512 | 54.96% | 1.085843 |
| Residual q 0.475; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 613/1116 | 54.93% | 1.133282 | 831/1512 | 54.96% | 1.085878 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 614/1116 | 55.02% | 1.133623 | 809/1512 | 53.51% | 1.084378 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 614/1116 | 55.02% | 1.133658 | 809/1512 | 53.51% | 1.084405 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 614/1116 | 55.02% | 1.133704 | 809/1512 | 53.51% | 1.084481 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 614/1116 | 55.02% | 1.134202 | 809/1512 | 53.51% | 1.084560 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 614/1116 | 55.02% | 1.134237 | 809/1512 | 53.51% | 1.084587 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 614/1116 | 55.02% | 1.134283 | 809/1512 | 53.51% | 1.084664 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 614/1116 | 55.02% | 1.135633 | 809/1512 | 53.51% | 1.085663 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 614/1116 | 55.02% | 1.135668 | 809/1512 | 53.51% | 1.085690 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 614/1116 | 55.02% | 1.135714 | 809/1512 | 53.51% | 1.085766 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 614/1116 | 55.02% | 1.133247 | 827/1512 | 54.70% | 1.084953 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 614/1116 | 55.02% | 1.133207 | 827/1512 | 54.70% | 1.084955 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 614/1116 | 55.02% | 1.133202 | 827/1512 | 54.70% | 1.084991 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 614/1116 | 55.02% | 1.133337 | 827/1512 | 54.70% | 1.084884 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 614/1116 | 55.02% | 1.133297 | 827/1512 | 54.70% | 1.084886 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 614/1116 | 55.02% | 1.133292 | 827/1512 | 54.70% | 1.084922 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 614/1116 | 55.02% | 1.133931 | 827/1512 | 54.70% | 1.084891 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 614/1116 | 55.02% | 1.133891 | 827/1512 | 54.70% | 1.084892 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 614/1116 | 55.02% | 1.133886 | 827/1512 | 54.70% | 1.084928 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.133123 | 832/1512 | 55.03% | 1.085900 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 611/1116 | 54.75% | 1.133048 | 832/1512 | 55.03% | 1.085865 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.132974 | 832/1512 | 55.03% | 1.085887 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.133229 | 832/1512 | 55.03% | 1.085761 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 611/1116 | 54.75% | 1.133154 | 832/1512 | 55.03% | 1.085725 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.133079 | 832/1512 | 55.03% | 1.085747 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.133334 | 832/1512 | 55.03% | 1.085642 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 611/1116 | 54.75% | 1.133259 | 832/1512 | 55.03% | 1.085607 |
| Residual q 0.475; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.133185 | 832/1512 | 55.03% | 1.085629 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 614/1116 | 55.02% | 1.133569 | 813/1512 | 53.77% | 1.084582 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 614/1116 | 55.02% | 1.133606 | 813/1512 | 53.77% | 1.084586 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 614/1116 | 55.02% | 1.133653 | 813/1512 | 53.77% | 1.084640 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 614/1116 | 55.02% | 1.134273 | 813/1512 | 53.77% | 1.084746 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 614/1116 | 55.02% | 1.134309 | 813/1512 | 53.77% | 1.084750 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 614/1116 | 55.02% | 1.134357 | 813/1512 | 53.77% | 1.084804 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 614/1116 | 55.02% | 1.135874 | 813/1512 | 53.77% | 1.085792 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 614/1116 | 55.02% | 1.135910 | 813/1512 | 53.77% | 1.085796 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 614/1116 | 55.02% | 1.135958 | 813/1512 | 53.77% | 1.085851 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.133036 | 827/1512 | 54.70% | 1.085085 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 611/1116 | 54.75% | 1.132991 | 827/1512 | 54.70% | 1.085072 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.132987 | 827/1512 | 54.70% | 1.085095 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.133110 | 827/1512 | 54.70% | 1.085105 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 611/1116 | 54.75% | 1.133064 | 827/1512 | 54.70% | 1.085092 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.133060 | 827/1512 | 54.70% | 1.085115 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.133806 | 827/1512 | 54.70% | 1.085154 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 611/1116 | 54.75% | 1.133761 | 827/1512 | 54.70% | 1.085140 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.133757 | 827/1512 | 54.70% | 1.085164 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.132916 | 833/1512 | 55.09% | 1.085698 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 611/1116 | 54.75% | 1.132843 | 833/1512 | 55.09% | 1.085647 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.132777 | 833/1512 | 55.09% | 1.085658 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.132976 | 833/1512 | 55.09% | 1.085573 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 611/1116 | 54.75% | 1.132902 | 833/1512 | 55.09% | 1.085523 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.132837 | 833/1512 | 55.09% | 1.085533 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.133078 | 833/1512 | 55.09% | 1.085509 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 611/1116 | 54.75% | 1.133004 | 833/1512 | 55.09% | 1.085459 |
| Residual q 0.475; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.132938 | 833/1512 | 55.09% | 1.085469 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.130192 | 821/1512 | 54.30% | 1.084842 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 622/1116 | 55.73% | 1.130118 | 821/1512 | 54.30% | 1.084865 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130062 | 821/1512 | 54.30% | 1.084919 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.130035 | 821/1512 | 54.30% | 1.084837 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 622/1116 | 55.73% | 1.129962 | 821/1512 | 54.30% | 1.084860 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.129906 | 821/1512 | 54.30% | 1.084915 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.130148 | 821/1512 | 54.30% | 1.085316 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 622/1116 | 55.73% | 1.130074 | 821/1512 | 54.30% | 1.085339 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.130018 | 821/1512 | 54.30% | 1.085394 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.130056 | 831/1512 | 54.96% | 1.085680 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 629/1116 | 56.36% | 1.129940 | 831/1512 | 54.96% | 1.085714 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.129856 | 831/1512 | 54.96% | 1.085789 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.129666 | 831/1512 | 54.96% | 1.085548 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 629/1116 | 56.36% | 1.129550 | 831/1512 | 54.96% | 1.085582 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.129466 | 831/1512 | 54.96% | 1.085657 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.129486 | 831/1512 | 54.96% | 1.085458 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 629/1116 | 56.36% | 1.129371 | 831/1512 | 54.96% | 1.085491 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.129286 | 831/1512 | 54.96% | 1.085567 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130635 | 817/1512 | 54.03% | 1.087144 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 636/1116 | 56.99% | 1.130447 | 817/1512 | 54.03% | 1.087198 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130353 | 817/1512 | 54.03% | 1.087287 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130058 | 817/1512 | 54.03% | 1.086998 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 636/1116 | 56.99% | 1.129870 | 817/1512 | 54.03% | 1.087052 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.129776 | 817/1512 | 54.03% | 1.087141 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.129557 | 817/1512 | 54.03% | 1.086874 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 636/1116 | 56.99% | 1.129369 | 817/1512 | 54.03% | 1.086928 |
| Residual q 0.475; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.129275 | 817/1512 | 54.03% | 1.087017 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.129683 | 823/1512 | 54.43% | 1.085064 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 627/1116 | 56.18% | 1.129567 | 823/1512 | 54.43% | 1.085031 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.129478 | 823/1512 | 54.43% | 1.085045 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130009 | 823/1512 | 54.43% | 1.085121 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 627/1116 | 56.18% | 1.129893 | 823/1512 | 54.43% | 1.085089 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.129804 | 823/1512 | 54.43% | 1.085102 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.130391 | 823/1512 | 54.43% | 1.085484 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 627/1116 | 56.18% | 1.130275 | 823/1512 | 54.43% | 1.085451 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.130186 | 823/1512 | 54.43% | 1.085465 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 626/1116 | 56.09% | 1.129448 | 830/1512 | 54.89% | 1.085413 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 626/1116 | 56.09% | 1.129322 | 830/1512 | 54.89% | 1.085397 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 626/1116 | 56.09% | 1.129212 | 830/1512 | 54.89% | 1.085421 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 626/1116 | 56.09% | 1.129220 | 830/1512 | 54.89% | 1.085425 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 626/1116 | 56.09% | 1.129094 | 830/1512 | 54.89% | 1.085408 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 626/1116 | 56.09% | 1.128984 | 830/1512 | 54.89% | 1.085433 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 626/1116 | 56.09% | 1.129288 | 830/1512 | 54.89% | 1.085442 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 626/1116 | 56.09% | 1.129162 | 830/1512 | 54.89% | 1.085425 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 626/1116 | 56.09% | 1.129052 | 830/1512 | 54.89% | 1.085450 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.130240 | 828/1512 | 54.76% | 1.086731 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 625/1116 | 56.00% | 1.130112 | 828/1512 | 54.76% | 1.086733 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.130015 | 828/1512 | 54.76% | 1.086783 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.129611 | 828/1512 | 54.76% | 1.086604 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 625/1116 | 56.00% | 1.129483 | 828/1512 | 54.76% | 1.086605 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.129385 | 828/1512 | 54.76% | 1.086655 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.129413 | 828/1512 | 54.76% | 1.086536 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 625/1116 | 56.00% | 1.129285 | 828/1512 | 54.76% | 1.086538 |
| Residual q 0.475; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.129188 | 828/1512 | 54.76% | 1.086588 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129882 | 828/1512 | 54.76% | 1.085402 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.129824 | 828/1512 | 54.76% | 1.085335 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129777 | 828/1512 | 54.76% | 1.085305 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.130399 | 828/1512 | 54.76% | 1.085569 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.130341 | 828/1512 | 54.76% | 1.085502 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130294 | 828/1512 | 54.76% | 1.085472 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.131067 | 828/1512 | 54.76% | 1.086106 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.131009 | 828/1512 | 54.76% | 1.086039 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130963 | 828/1512 | 54.76% | 1.086009 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.129310 | 830/1512 | 54.89% | 1.085638 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 624/1116 | 55.91% | 1.129220 | 830/1512 | 54.89% | 1.085587 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.129157 | 830/1512 | 54.89% | 1.085567 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.129362 | 830/1512 | 54.89% | 1.085726 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 624/1116 | 55.91% | 1.129272 | 830/1512 | 54.89% | 1.085675 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.129209 | 830/1512 | 54.89% | 1.085655 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.129520 | 830/1512 | 54.89% | 1.085814 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 624/1116 | 55.91% | 1.129430 | 830/1512 | 54.89% | 1.085763 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.129367 | 830/1512 | 54.89% | 1.085743 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.129894 | 832/1512 | 55.03% | 1.086461 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 625/1116 | 56.00% | 1.129776 | 832/1512 | 55.03% | 1.086432 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.129680 | 832/1512 | 55.03% | 1.086445 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.129618 | 832/1512 | 55.03% | 1.086359 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 625/1116 | 56.00% | 1.129501 | 832/1512 | 55.03% | 1.086329 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.129405 | 832/1512 | 55.03% | 1.086343 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.129395 | 832/1512 | 55.03% | 1.086341 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 625/1116 | 56.00% | 1.129277 | 832/1512 | 55.03% | 1.086312 |
| Residual q 0.475; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.129181 | 832/1512 | 55.03% | 1.086325 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.132437 | 821/1512 | 54.30% | 1.084997 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 629/1116 | 56.36% | 1.132415 | 821/1512 | 54.30% | 1.085070 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.132400 | 821/1512 | 54.30% | 1.085179 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.132496 | 821/1512 | 54.30% | 1.084954 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 629/1116 | 56.36% | 1.132474 | 821/1512 | 54.30% | 1.085027 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.132458 | 821/1512 | 54.30% | 1.085135 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.132554 | 821/1512 | 54.30% | 1.085535 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 629/1116 | 56.36% | 1.132532 | 821/1512 | 54.30% | 1.085608 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.132517 | 821/1512 | 54.30% | 1.085717 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131581 | 832/1512 | 55.03% | 1.085977 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 629/1116 | 56.36% | 1.131517 | 832/1512 | 55.03% | 1.086063 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131471 | 832/1512 | 55.03% | 1.086179 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.131343 | 832/1512 | 55.03% | 1.085837 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 629/1116 | 56.36% | 1.131280 | 832/1512 | 55.03% | 1.085924 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.131234 | 832/1512 | 55.03% | 1.086040 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.131292 | 832/1512 | 55.03% | 1.085864 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 629/1116 | 56.36% | 1.131228 | 832/1512 | 55.03% | 1.085950 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.131182 | 832/1512 | 55.03% | 1.086066 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131402 | 819/1512 | 54.17% | 1.087424 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.131292 | 819/1512 | 54.17% | 1.087515 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131219 | 819/1512 | 54.17% | 1.087646 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130903 | 819/1512 | 54.17% | 1.087312 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.130793 | 819/1512 | 54.17% | 1.087403 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.130720 | 819/1512 | 54.17% | 1.087534 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.130508 | 819/1512 | 54.17% | 1.087299 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130398 | 819/1512 | 54.17% | 1.087390 |
| Residual q 0.475; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130325 | 819/1512 | 54.17% | 1.087521 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.132040 | 823/1512 | 54.43% | 1.085198 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.132016 | 823/1512 | 54.43% | 1.085248 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131996 | 823/1512 | 54.43% | 1.085332 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.132063 | 823/1512 | 54.43% | 1.085246 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.132039 | 823/1512 | 54.43% | 1.085296 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.132019 | 823/1512 | 54.43% | 1.085380 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.132086 | 823/1512 | 54.43% | 1.085705 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.132062 | 823/1512 | 54.43% | 1.085755 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.132042 | 823/1512 | 54.43% | 1.085839 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131299 | 830/1512 | 54.89% | 1.085688 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.131212 | 830/1512 | 54.89% | 1.085747 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131148 | 830/1512 | 54.89% | 1.085833 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131010 | 830/1512 | 54.89% | 1.085588 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.130924 | 830/1512 | 54.89% | 1.085647 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130859 | 830/1512 | 54.89% | 1.085732 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130902 | 830/1512 | 54.89% | 1.085642 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.130816 | 830/1512 | 54.89% | 1.085701 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130751 | 830/1512 | 54.89% | 1.085787 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131230 | 828/1512 | 54.76% | 1.087099 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.131098 | 828/1512 | 54.76% | 1.087167 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131004 | 828/1512 | 54.76% | 1.087281 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130719 | 828/1512 | 54.76% | 1.086969 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.130588 | 828/1512 | 54.76% | 1.087036 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.130494 | 828/1512 | 54.76% | 1.087151 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.130346 | 828/1512 | 54.76% | 1.086933 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130215 | 828/1512 | 54.76% | 1.087000 |
| Residual q 0.475; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130120 | 828/1512 | 54.76% | 1.087114 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.131627 | 828/1512 | 54.76% | 1.085416 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.131597 | 828/1512 | 54.76% | 1.085443 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.131571 | 828/1512 | 54.76% | 1.085497 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.131585 | 828/1512 | 54.76% | 1.085524 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.131556 | 828/1512 | 54.76% | 1.085551 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.131530 | 828/1512 | 54.76% | 1.085605 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.131544 | 828/1512 | 54.76% | 1.085922 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.131514 | 828/1512 | 54.76% | 1.085948 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.131488 | 828/1512 | 54.76% | 1.086002 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.130971 | 830/1512 | 54.89% | 1.085683 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.130887 | 830/1512 | 54.89% | 1.085720 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130824 | 830/1512 | 54.89% | 1.085782 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.130645 | 830/1512 | 54.89% | 1.085756 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.130562 | 830/1512 | 54.89% | 1.085793 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130498 | 830/1512 | 54.89% | 1.085854 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.130478 | 830/1512 | 54.89% | 1.085848 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.130395 | 830/1512 | 54.89% | 1.085885 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130332 | 830/1512 | 54.89% | 1.085947 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.131081 | 833/1512 | 55.09% | 1.086792 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 627/1116 | 56.18% | 1.130963 | 833/1512 | 55.09% | 1.086843 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.130870 | 833/1512 | 55.09% | 1.086936 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130608 | 833/1512 | 55.09% | 1.086722 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 627/1116 | 56.18% | 1.130490 | 833/1512 | 55.09% | 1.086772 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.130397 | 833/1512 | 55.09% | 1.086866 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.130204 | 833/1512 | 55.09% | 1.086673 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 627/1116 | 56.18% | 1.130086 | 833/1512 | 55.09% | 1.086723 |
| Residual q 0.475; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.129994 | 833/1512 | 55.09% | 1.086816 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.132925 | 821/1512 | 54.30% | 1.085009 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.132957 | 821/1512 | 54.30% | 1.085104 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.132999 | 821/1512 | 54.30% | 1.085216 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.133116 | 821/1512 | 54.30% | 1.084949 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.133148 | 821/1512 | 54.30% | 1.085043 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.133189 | 821/1512 | 54.30% | 1.085155 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.133539 | 821/1512 | 54.30% | 1.085538 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.133571 | 821/1512 | 54.30% | 1.085632 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.133613 | 821/1512 | 54.30% | 1.085745 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.132090 | 830/1512 | 54.89% | 1.086039 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 629/1116 | 56.36% | 1.132076 | 830/1512 | 54.89% | 1.086148 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.132088 | 830/1512 | 54.89% | 1.086273 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.132052 | 830/1512 | 54.89% | 1.085890 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 629/1116 | 56.36% | 1.132038 | 830/1512 | 54.89% | 1.085998 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.132050 | 830/1512 | 54.89% | 1.086123 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.132165 | 830/1512 | 54.89% | 1.085973 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 629/1116 | 56.36% | 1.132151 | 830/1512 | 54.89% | 1.086082 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.132162 | 830/1512 | 54.89% | 1.086206 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.131863 | 820/1512 | 54.23% | 1.087469 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 624/1116 | 55.91% | 1.131808 | 820/1512 | 54.23% | 1.087578 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.131787 | 820/1512 | 54.23% | 1.087727 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.131517 | 820/1512 | 54.23% | 1.087363 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 624/1116 | 55.91% | 1.131462 | 820/1512 | 54.23% | 1.087472 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.131441 | 820/1512 | 54.23% | 1.087620 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.131249 | 820/1512 | 54.23% | 1.087419 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 624/1116 | 55.91% | 1.131194 | 820/1512 | 54.23% | 1.087528 |
| Residual q 0.475; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.131174 | 820/1512 | 54.23% | 1.087677 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.132842 | 823/1512 | 54.43% | 1.085089 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 622/1116 | 55.73% | 1.132882 | 823/1512 | 54.43% | 1.085170 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.132922 | 823/1512 | 54.43% | 1.085269 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.133024 | 823/1512 | 54.43% | 1.085151 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 622/1116 | 55.73% | 1.133063 | 823/1512 | 54.43% | 1.085232 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.133103 | 823/1512 | 54.43% | 1.085332 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.133400 | 823/1512 | 54.43% | 1.085676 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 622/1116 | 55.73% | 1.133439 | 823/1512 | 54.43% | 1.085757 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.133479 | 823/1512 | 54.43% | 1.085857 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.132024 | 830/1512 | 54.89% | 1.085733 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.132014 | 830/1512 | 54.89% | 1.085825 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.132022 | 830/1512 | 54.89% | 1.085939 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131959 | 830/1512 | 54.89% | 1.085617 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.131949 | 830/1512 | 54.89% | 1.085709 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131957 | 830/1512 | 54.89% | 1.085823 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.132046 | 830/1512 | 54.89% | 1.085732 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.132037 | 830/1512 | 54.89% | 1.085824 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.132044 | 830/1512 | 54.89% | 1.085937 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131782 | 822/1512 | 54.37% | 1.087147 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.131721 | 822/1512 | 54.37% | 1.087242 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131706 | 822/1512 | 54.37% | 1.087384 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131415 | 822/1512 | 54.37% | 1.086996 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.131354 | 822/1512 | 54.37% | 1.087091 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131339 | 822/1512 | 54.37% | 1.087233 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131144 | 822/1512 | 54.37% | 1.087021 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.131083 | 822/1512 | 54.37% | 1.087116 |
| Residual q 0.475; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131068 | 822/1512 | 54.37% | 1.087258 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.132657 | 828/1512 | 54.76% | 1.085242 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 620/1116 | 55.56% | 1.132704 | 828/1512 | 54.76% | 1.085315 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.132762 | 828/1512 | 54.76% | 1.085405 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.132795 | 828/1512 | 54.76% | 1.085337 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 620/1116 | 55.56% | 1.132843 | 828/1512 | 54.76% | 1.085409 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.132900 | 828/1512 | 54.76% | 1.085500 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.133090 | 828/1512 | 54.76% | 1.085810 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 620/1116 | 55.56% | 1.133137 | 828/1512 | 54.76% | 1.085883 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.133195 | 828/1512 | 54.76% | 1.085973 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.131924 | 830/1512 | 54.89% | 1.085536 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.131917 | 830/1512 | 54.89% | 1.085612 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.131935 | 830/1512 | 54.89% | 1.085714 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.131847 | 830/1512 | 54.89% | 1.085560 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.131841 | 830/1512 | 54.89% | 1.085635 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.131858 | 830/1512 | 54.89% | 1.085737 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.131925 | 830/1512 | 54.89% | 1.085774 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.131919 | 830/1512 | 54.89% | 1.085850 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.131936 | 830/1512 | 54.89% | 1.085952 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131674 | 831/1512 | 54.96% | 1.086847 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.131620 | 831/1512 | 54.96% | 1.086931 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131596 | 831/1512 | 54.96% | 1.087063 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.131295 | 831/1512 | 54.96% | 1.086729 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.131241 | 831/1512 | 54.96% | 1.086813 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.131217 | 831/1512 | 54.96% | 1.086945 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.131021 | 831/1512 | 54.96% | 1.086805 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130967 | 831/1512 | 54.96% | 1.086889 |
| Residual q 0.475; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130943 | 831/1512 | 54.96% | 1.087020 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131057 | 833/1512 | 55.09% | 1.085315 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 628/1116 | 56.27% | 1.131008 | 833/1512 | 55.09% | 1.085420 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130974 | 833/1512 | 55.09% | 1.085555 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131068 | 833/1512 | 55.09% | 1.085161 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 628/1116 | 56.27% | 1.131019 | 833/1512 | 55.09% | 1.085266 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130985 | 833/1512 | 55.09% | 1.085401 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131688 | 833/1512 | 55.09% | 1.085254 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 628/1116 | 56.27% | 1.131640 | 833/1512 | 55.09% | 1.085360 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131606 | 833/1512 | 55.09% | 1.085495 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.131638 | 833/1512 | 55.09% | 1.085774 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 623/1116 | 55.82% | 1.131498 | 833/1512 | 55.09% | 1.085782 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.131405 | 833/1512 | 55.09% | 1.085846 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.131676 | 833/1512 | 55.09% | 1.085577 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 623/1116 | 55.82% | 1.131537 | 833/1512 | 55.09% | 1.085584 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.131444 | 833/1512 | 55.09% | 1.085649 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.131761 | 833/1512 | 55.09% | 1.085470 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 623/1116 | 55.82% | 1.131621 | 833/1512 | 55.09% | 1.085477 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.131528 | 833/1512 | 55.09% | 1.085542 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.132371 | 830/1512 | 54.89% | 1.086584 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.132209 | 830/1512 | 54.89% | 1.086548 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.132055 | 830/1512 | 54.89% | 1.086553 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.132420 | 830/1512 | 54.89% | 1.086331 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.132259 | 830/1512 | 54.89% | 1.086295 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.132105 | 830/1512 | 54.89% | 1.086301 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.132470 | 830/1512 | 54.89% | 1.086138 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.132308 | 830/1512 | 54.89% | 1.086102 |
| Residual q 0.5; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.132154 | 830/1512 | 54.89% | 1.086107 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129938 | 833/1512 | 55.09% | 1.085261 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 620/1116 | 55.56% | 1.129877 | 833/1512 | 55.09% | 1.085266 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.129873 | 833/1512 | 55.09% | 1.085335 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130228 | 833/1512 | 55.09% | 1.085262 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 620/1116 | 55.56% | 1.130168 | 833/1512 | 55.09% | 1.085266 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130163 | 833/1512 | 55.09% | 1.085335 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130721 | 833/1512 | 55.09% | 1.085381 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 620/1116 | 55.56% | 1.130661 | 833/1512 | 55.09% | 1.085385 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130656 | 833/1512 | 55.09% | 1.085455 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130608 | 833/1512 | 55.09% | 1.085415 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.130481 | 833/1512 | 55.09% | 1.085367 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130373 | 833/1512 | 55.09% | 1.085342 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130667 | 833/1512 | 55.09% | 1.085383 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.130540 | 833/1512 | 55.09% | 1.085334 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130432 | 833/1512 | 55.09% | 1.085309 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.131118 | 833/1512 | 55.09% | 1.085350 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.130991 | 833/1512 | 55.09% | 1.085302 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130884 | 833/1512 | 55.09% | 1.085277 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.131398 | 832/1512 | 55.03% | 1.086011 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.131259 | 832/1512 | 55.03% | 1.085937 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.131144 | 832/1512 | 55.03% | 1.085894 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.131304 | 832/1512 | 55.03% | 1.085752 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.131165 | 832/1512 | 55.03% | 1.085678 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.131050 | 832/1512 | 55.03% | 1.085634 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.131336 | 832/1512 | 55.03% | 1.085657 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.131197 | 832/1512 | 55.03% | 1.085582 |
| Residual q 0.5; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.131082 | 832/1512 | 55.03% | 1.085539 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130059 | 832/1512 | 55.03% | 1.086197 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 617/1116 | 55.29% | 1.130017 | 832/1512 | 55.03% | 1.086168 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130009 | 832/1512 | 55.03% | 1.086188 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.130683 | 832/1512 | 55.03% | 1.086557 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 617/1116 | 55.29% | 1.130641 | 832/1512 | 55.03% | 1.086529 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130634 | 832/1512 | 55.03% | 1.086549 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.132046 | 832/1512 | 55.03% | 1.087004 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 617/1116 | 55.29% | 1.132004 | 832/1512 | 55.03% | 1.086976 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.131996 | 832/1512 | 55.03% | 1.086996 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.130545 | 832/1512 | 55.03% | 1.086175 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 616/1116 | 55.20% | 1.130458 | 832/1512 | 55.03% | 1.086094 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.130390 | 832/1512 | 55.03% | 1.086030 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.131002 | 832/1512 | 55.03% | 1.086272 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 616/1116 | 55.20% | 1.130915 | 832/1512 | 55.03% | 1.086190 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.130846 | 832/1512 | 55.03% | 1.086127 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.132159 | 832/1512 | 55.03% | 1.086487 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 616/1116 | 55.20% | 1.132072 | 832/1512 | 55.03% | 1.086405 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.132004 | 832/1512 | 55.03% | 1.086342 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.131168 | 832/1512 | 55.03% | 1.086032 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 616/1116 | 55.20% | 1.131075 | 832/1512 | 55.03% | 1.085924 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.130982 | 832/1512 | 55.03% | 1.085851 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.131238 | 832/1512 | 55.03% | 1.085914 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 616/1116 | 55.20% | 1.131145 | 832/1512 | 55.03% | 1.085806 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.131052 | 832/1512 | 55.03% | 1.085733 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.132013 | 832/1512 | 55.03% | 1.085932 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 616/1116 | 55.20% | 1.131920 | 832/1512 | 55.03% | 1.085824 |
| Residual q 0.5; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.131827 | 832/1512 | 55.03% | 1.085751 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.132305 | 833/1512 | 55.09% | 1.085820 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.132254 | 833/1512 | 55.09% | 1.085979 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.132249 | 833/1512 | 55.09% | 1.086164 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.132855 | 833/1512 | 55.09% | 1.085671 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.132804 | 833/1512 | 55.09% | 1.085829 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.132799 | 833/1512 | 55.09% | 1.086014 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.133406 | 833/1512 | 55.09% | 1.085732 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.133355 | 833/1512 | 55.09% | 1.085890 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.133350 | 833/1512 | 55.09% | 1.086075 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.132667 | 834/1512 | 55.16% | 1.086139 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 624/1116 | 55.91% | 1.132580 | 834/1512 | 55.16% | 1.086217 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.132499 | 834/1512 | 55.16% | 1.086340 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.133061 | 834/1512 | 55.16% | 1.085945 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 624/1116 | 55.91% | 1.132974 | 834/1512 | 55.16% | 1.086023 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.132893 | 834/1512 | 55.16% | 1.086146 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.133592 | 834/1512 | 55.16% | 1.085878 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 624/1116 | 55.91% | 1.133505 | 834/1512 | 55.16% | 1.085956 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.133424 | 834/1512 | 55.16% | 1.086079 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.133040 | 823/1512 | 54.43% | 1.086846 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 617/1116 | 55.29% | 1.132899 | 823/1512 | 54.43% | 1.086819 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.132788 | 823/1512 | 54.43% | 1.086858 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.133177 | 823/1512 | 54.43% | 1.086628 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 617/1116 | 55.29% | 1.133036 | 823/1512 | 54.43% | 1.086601 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.132926 | 823/1512 | 54.43% | 1.086641 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.133657 | 823/1512 | 54.43% | 1.086445 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 617/1116 | 55.29% | 1.133516 | 823/1512 | 54.43% | 1.086418 |
| Residual q 0.5; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.133405 | 823/1512 | 54.43% | 1.086457 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.131486 | 833/1512 | 55.09% | 1.085669 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 625/1116 | 56.00% | 1.131430 | 833/1512 | 55.09% | 1.085771 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.131396 | 833/1512 | 55.09% | 1.085921 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.132100 | 833/1512 | 55.09% | 1.085697 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 625/1116 | 56.00% | 1.132044 | 833/1512 | 55.09% | 1.085799 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.132010 | 833/1512 | 55.09% | 1.085949 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.132964 | 833/1512 | 55.09% | 1.085845 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 625/1116 | 56.00% | 1.132908 | 833/1512 | 55.09% | 1.085946 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.132874 | 833/1512 | 55.09% | 1.086096 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131964 | 833/1512 | 55.09% | 1.085649 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.131889 | 833/1512 | 55.09% | 1.085670 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131831 | 833/1512 | 55.09% | 1.085741 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132275 | 833/1512 | 55.09% | 1.085621 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.132200 | 833/1512 | 55.09% | 1.085642 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132142 | 833/1512 | 55.09% | 1.085713 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132786 | 833/1512 | 55.09% | 1.085607 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.132711 | 833/1512 | 55.09% | 1.085628 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132653 | 833/1512 | 55.09% | 1.085699 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.132519 | 832/1512 | 55.03% | 1.086304 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.132370 | 832/1512 | 55.03% | 1.086243 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.132229 | 832/1512 | 55.03% | 1.086230 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.132590 | 832/1512 | 55.03% | 1.086158 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.132441 | 832/1512 | 55.03% | 1.086097 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.132300 | 832/1512 | 55.03% | 1.086083 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.132994 | 832/1512 | 55.03% | 1.086034 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.132846 | 832/1512 | 55.03% | 1.085973 |
| Residual q 0.5; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.132704 | 832/1512 | 55.03% | 1.085960 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.130813 | 833/1512 | 55.09% | 1.085922 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.130753 | 833/1512 | 55.09% | 1.085968 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.130756 | 833/1512 | 55.09% | 1.086067 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.131653 | 833/1512 | 55.09% | 1.086065 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.131593 | 833/1512 | 55.09% | 1.086111 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.131595 | 833/1512 | 55.09% | 1.086210 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.132616 | 833/1512 | 55.09% | 1.086399 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.132556 | 833/1512 | 55.09% | 1.086445 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.132559 | 833/1512 | 55.09% | 1.086544 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.131189 | 833/1512 | 55.09% | 1.085860 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 622/1116 | 55.73% | 1.131102 | 833/1512 | 55.09% | 1.085841 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.131043 | 833/1512 | 55.09% | 1.085866 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.131543 | 833/1512 | 55.09% | 1.085942 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 622/1116 | 55.73% | 1.131456 | 833/1512 | 55.09% | 1.085923 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.131397 | 833/1512 | 55.09% | 1.085948 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.132435 | 833/1512 | 55.09% | 1.086024 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 622/1116 | 55.73% | 1.132348 | 833/1512 | 55.09% | 1.086005 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.132289 | 833/1512 | 55.09% | 1.086031 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.131781 | 832/1512 | 55.03% | 1.086095 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 622/1116 | 55.73% | 1.131648 | 832/1512 | 55.03% | 1.086009 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.131548 | 832/1512 | 55.03% | 1.085958 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.131774 | 832/1512 | 55.03% | 1.086113 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 622/1116 | 55.73% | 1.131641 | 832/1512 | 55.03% | 1.086027 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.131540 | 832/1512 | 55.03% | 1.085976 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.132198 | 832/1512 | 55.03% | 1.086149 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 622/1116 | 55.73% | 1.132065 | 832/1512 | 55.03% | 1.086064 |
| Residual q 0.5; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.131964 | 832/1512 | 55.03% | 1.086012 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.132682 | 813/1512 | 53.77% | 1.087581 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 629/1116 | 56.36% | 1.132583 | 813/1512 | 53.77% | 1.087824 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.132533 | 813/1512 | 53.77% | 1.088088 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.133357 | 813/1512 | 53.77% | 1.087494 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 629/1116 | 56.36% | 1.133258 | 813/1512 | 53.77% | 1.087737 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.133208 | 813/1512 | 53.77% | 1.088001 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.134033 | 813/1512 | 53.77% | 1.087511 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 629/1116 | 56.36% | 1.133933 | 813/1512 | 53.77% | 1.087754 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.133883 | 813/1512 | 53.77% | 1.088018 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.133053 | 811/1512 | 53.64% | 1.087563 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 630/1116 | 56.45% | 1.132930 | 811/1512 | 53.64% | 1.087730 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.132820 | 811/1512 | 53.64% | 1.087938 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.133551 | 811/1512 | 53.64% | 1.087386 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 630/1116 | 56.45% | 1.133428 | 811/1512 | 53.64% | 1.087554 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.133318 | 811/1512 | 53.64% | 1.087762 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.134186 | 811/1512 | 53.64% | 1.087369 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 630/1116 | 56.45% | 1.134063 | 811/1512 | 53.64% | 1.087537 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.133953 | 811/1512 | 53.64% | 1.087745 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.133577 | 810/1512 | 53.57% | 1.087842 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.133433 | 810/1512 | 53.57% | 1.087882 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.133326 | 810/1512 | 53.57% | 1.087991 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.133814 | 810/1512 | 53.57% | 1.087681 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.133670 | 810/1512 | 53.57% | 1.087721 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.133563 | 810/1512 | 53.57% | 1.087830 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.134393 | 810/1512 | 53.57% | 1.087538 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.134250 | 810/1512 | 53.57% | 1.087579 |
| Residual q 0.5; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.134142 | 810/1512 | 53.57% | 1.087688 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.132126 | 813/1512 | 53.77% | 1.087631 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 632/1116 | 56.63% | 1.131989 | 813/1512 | 53.77% | 1.087872 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.131894 | 813/1512 | 53.77% | 1.088130 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.132783 | 813/1512 | 53.77% | 1.087476 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 632/1116 | 56.63% | 1.132645 | 813/1512 | 53.77% | 1.087717 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.132550 | 813/1512 | 53.77% | 1.087974 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.133439 | 813/1512 | 53.77% | 1.087487 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 632/1116 | 56.63% | 1.133302 | 813/1512 | 53.77% | 1.087727 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.133207 | 813/1512 | 53.77% | 1.087985 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.132624 | 811/1512 | 53.64% | 1.087636 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 632/1116 | 56.63% | 1.132471 | 811/1512 | 53.64% | 1.087789 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.132333 | 811/1512 | 53.64% | 1.087980 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.133097 | 811/1512 | 53.64% | 1.087465 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 632/1116 | 56.63% | 1.132943 | 811/1512 | 53.64% | 1.087617 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.132806 | 811/1512 | 53.64% | 1.087809 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.133719 | 811/1512 | 53.64% | 1.087380 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 632/1116 | 56.63% | 1.133566 | 811/1512 | 53.64% | 1.087532 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.133428 | 811/1512 | 53.64% | 1.087723 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.133305 | 810/1512 | 53.57% | 1.087932 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.133138 | 810/1512 | 53.57% | 1.087957 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.132988 | 810/1512 | 53.57% | 1.088058 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.133538 | 810/1512 | 53.57% | 1.087775 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.133371 | 810/1512 | 53.57% | 1.087800 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.133221 | 810/1512 | 53.57% | 1.087901 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.134105 | 810/1512 | 53.57% | 1.087636 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.133938 | 810/1512 | 53.57% | 1.087662 |
| Residual q 0.5; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.133788 | 810/1512 | 53.57% | 1.087763 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.131720 | 813/1512 | 53.77% | 1.087701 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.131562 | 813/1512 | 53.77% | 1.087922 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.131456 | 813/1512 | 53.77% | 1.088179 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.132368 | 813/1512 | 53.77% | 1.087514 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.132210 | 813/1512 | 53.77% | 1.087736 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.132104 | 813/1512 | 53.77% | 1.087992 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.133129 | 813/1512 | 53.77% | 1.087481 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.132971 | 813/1512 | 53.77% | 1.087703 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.132865 | 813/1512 | 53.77% | 1.087959 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.132224 | 811/1512 | 53.64% | 1.087723 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.132061 | 811/1512 | 53.64% | 1.087863 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131918 | 811/1512 | 53.64% | 1.088038 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.132669 | 811/1512 | 53.64% | 1.087557 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.132505 | 811/1512 | 53.64% | 1.087697 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.132362 | 811/1512 | 53.64% | 1.087873 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.133384 | 811/1512 | 53.64% | 1.087403 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.133220 | 811/1512 | 53.64% | 1.087543 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.133078 | 811/1512 | 53.64% | 1.087719 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.133038 | 810/1512 | 53.57% | 1.088029 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 627/1116 | 56.18% | 1.132857 | 810/1512 | 53.57% | 1.088050 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.132700 | 810/1512 | 53.57% | 1.088133 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.133268 | 810/1512 | 53.57% | 1.087876 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 627/1116 | 56.18% | 1.133087 | 810/1512 | 53.57% | 1.087898 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.132930 | 810/1512 | 53.57% | 1.087981 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.133923 | 810/1512 | 53.57% | 1.087742 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 627/1116 | 56.18% | 1.133742 | 810/1512 | 53.57% | 1.087764 |
| Residual q 0.5; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.133585 | 810/1512 | 53.57% | 1.087846 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130006 | 830/1512 | 54.89% | 1.086014 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.129984 | 830/1512 | 54.89% | 1.086185 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.129984 | 830/1512 | 54.89% | 1.086414 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130101 | 830/1512 | 54.89% | 1.085971 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.130080 | 830/1512 | 54.89% | 1.086142 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130080 | 830/1512 | 54.89% | 1.086371 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130397 | 830/1512 | 54.89% | 1.086134 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.130376 | 830/1512 | 54.89% | 1.086305 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130376 | 830/1512 | 54.89% | 1.086534 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130311 | 831/1512 | 54.96% | 1.086759 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.130232 | 831/1512 | 54.96% | 1.086918 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130176 | 831/1512 | 54.96% | 1.087106 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130099 | 831/1512 | 54.96% | 1.086624 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.130020 | 831/1512 | 54.96% | 1.086784 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.129964 | 831/1512 | 54.96% | 1.086971 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130221 | 831/1512 | 54.96% | 1.086734 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.130142 | 831/1512 | 54.96% | 1.086893 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130087 | 831/1512 | 54.96% | 1.087081 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130866 | 815/1512 | 53.90% | 1.087882 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 637/1116 | 57.08% | 1.130714 | 815/1512 | 53.90% | 1.087983 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130616 | 815/1512 | 53.90% | 1.088144 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130620 | 815/1512 | 53.90% | 1.087740 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 637/1116 | 57.08% | 1.130467 | 815/1512 | 53.90% | 1.087841 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130369 | 815/1512 | 53.90% | 1.088002 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130408 | 815/1512 | 53.90% | 1.087742 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 637/1116 | 57.08% | 1.130256 | 815/1512 | 53.90% | 1.087842 |
| Residual q 0.5; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130158 | 815/1512 | 53.90% | 1.088004 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.129487 | 830/1512 | 54.89% | 1.085585 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 627/1116 | 56.18% | 1.129510 | 830/1512 | 54.89% | 1.085699 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.129545 | 830/1512 | 54.89% | 1.085860 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.129568 | 830/1512 | 54.89% | 1.085629 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 627/1116 | 56.18% | 1.129590 | 830/1512 | 54.89% | 1.085744 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.129625 | 830/1512 | 54.89% | 1.085904 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.129804 | 830/1512 | 54.89% | 1.085960 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 627/1116 | 56.18% | 1.129827 | 830/1512 | 54.89% | 1.086075 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.129862 | 830/1512 | 54.89% | 1.086235 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.129623 | 833/1512 | 55.09% | 1.085900 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 629/1116 | 56.36% | 1.129538 | 833/1512 | 55.09% | 1.085968 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.129483 | 833/1512 | 55.09% | 1.086100 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.129653 | 833/1512 | 55.09% | 1.085817 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 629/1116 | 56.36% | 1.129569 | 833/1512 | 55.09% | 1.085884 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.129514 | 833/1512 | 55.09% | 1.086017 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.129732 | 833/1512 | 55.09% | 1.086015 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 629/1116 | 56.36% | 1.129647 | 833/1512 | 55.09% | 1.086083 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.129592 | 833/1512 | 55.09% | 1.086216 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130427 | 828/1512 | 54.76% | 1.087068 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.130304 | 828/1512 | 54.76% | 1.087089 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130198 | 828/1512 | 54.76% | 1.087166 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130020 | 828/1512 | 54.76% | 1.086925 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.129897 | 828/1512 | 54.76% | 1.086946 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.129791 | 828/1512 | 54.76% | 1.087023 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130025 | 828/1512 | 54.76% | 1.086877 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.129902 | 828/1512 | 54.76% | 1.086898 |
| Residual q 0.5; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.129796 | 828/1512 | 54.76% | 1.086975 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.128950 | 830/1512 | 54.89% | 1.085702 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.129012 | 830/1512 | 54.89% | 1.085723 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129151 | 830/1512 | 54.89% | 1.085830 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.128991 | 830/1512 | 54.89% | 1.085849 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.129053 | 830/1512 | 54.89% | 1.085870 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129192 | 830/1512 | 54.89% | 1.085977 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129422 | 830/1512 | 54.89% | 1.086395 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.129484 | 830/1512 | 54.89% | 1.086417 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129623 | 830/1512 | 54.89% | 1.086524 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.129294 | 833/1512 | 55.09% | 1.085927 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 625/1116 | 56.00% | 1.129211 | 833/1512 | 55.09% | 1.085915 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.129188 | 833/1512 | 55.09% | 1.085963 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.129197 | 833/1512 | 55.09% | 1.086002 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 625/1116 | 56.00% | 1.129114 | 833/1512 | 55.09% | 1.085991 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.129092 | 833/1512 | 55.09% | 1.086039 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.129252 | 833/1512 | 55.09% | 1.086182 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 625/1116 | 56.00% | 1.129169 | 833/1512 | 55.09% | 1.086170 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.129146 | 833/1512 | 55.09% | 1.086218 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.130055 | 827/1512 | 54.70% | 1.086528 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.129936 | 827/1512 | 54.70% | 1.086498 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.129832 | 827/1512 | 54.70% | 1.086505 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.129986 | 827/1512 | 54.70% | 1.086503 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.129868 | 827/1512 | 54.70% | 1.086473 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.129764 | 827/1512 | 54.70% | 1.086480 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.129947 | 827/1512 | 54.70% | 1.086536 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.129829 | 827/1512 | 54.70% | 1.086506 |
| Residual q 0.5; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.129725 | 827/1512 | 54.70% | 1.086512 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 634/1116 | 56.81% | 1.131091 | 831/1512 | 54.96% | 1.086572 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 634/1116 | 56.81% | 1.131087 | 831/1512 | 54.96% | 1.086785 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 634/1116 | 56.81% | 1.131092 | 831/1512 | 54.96% | 1.087048 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 634/1116 | 56.81% | 1.131198 | 831/1512 | 54.96% | 1.086557 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 634/1116 | 56.81% | 1.131195 | 831/1512 | 54.96% | 1.086771 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 634/1116 | 56.81% | 1.131200 | 831/1512 | 54.96% | 1.087033 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 634/1116 | 56.81% | 1.131779 | 831/1512 | 54.96% | 1.086758 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 634/1116 | 56.81% | 1.131775 | 831/1512 | 54.96% | 1.086971 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 634/1116 | 56.81% | 1.131780 | 831/1512 | 54.96% | 1.087234 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131085 | 826/1512 | 54.63% | 1.087243 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.130981 | 826/1512 | 54.63% | 1.087445 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130913 | 826/1512 | 54.63% | 1.087674 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131097 | 826/1512 | 54.63% | 1.087116 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.130993 | 826/1512 | 54.63% | 1.087318 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130925 | 826/1512 | 54.63% | 1.087547 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131142 | 826/1512 | 54.63% | 1.087234 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.131038 | 826/1512 | 54.63% | 1.087436 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130970 | 826/1512 | 54.63% | 1.087665 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131239 | 811/1512 | 53.64% | 1.088214 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131127 | 811/1512 | 53.64% | 1.088370 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.131024 | 811/1512 | 53.64% | 1.088567 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131253 | 811/1512 | 53.64% | 1.088113 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131141 | 811/1512 | 53.64% | 1.088269 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.131038 | 811/1512 | 53.64% | 1.088466 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131271 | 811/1512 | 53.64% | 1.088155 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131160 | 811/1512 | 53.64% | 1.088311 |
| Residual q 0.5; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131056 | 811/1512 | 53.64% | 1.088508 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130403 | 830/1512 | 54.89% | 1.086078 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 638/1116 | 57.17% | 1.130393 | 830/1512 | 54.89% | 1.086259 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130402 | 830/1512 | 54.89% | 1.086474 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130756 | 830/1512 | 54.89% | 1.086146 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 638/1116 | 57.17% | 1.130746 | 830/1512 | 54.89% | 1.086326 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130755 | 830/1512 | 54.89% | 1.086541 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131465 | 830/1512 | 54.89% | 1.086500 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 638/1116 | 57.17% | 1.131456 | 830/1512 | 54.89% | 1.086680 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131465 | 830/1512 | 54.89% | 1.086895 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130508 | 833/1512 | 55.09% | 1.086500 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.130435 | 833/1512 | 55.09% | 1.086646 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130381 | 833/1512 | 55.09% | 1.086841 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130433 | 833/1512 | 55.09% | 1.086403 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.130359 | 833/1512 | 55.09% | 1.086549 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130306 | 833/1512 | 55.09% | 1.086744 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130731 | 833/1512 | 55.09% | 1.086567 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.130658 | 833/1512 | 55.09% | 1.086713 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130604 | 833/1512 | 55.09% | 1.086908 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130719 | 825/1512 | 54.56% | 1.087563 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 636/1116 | 56.99% | 1.130611 | 825/1512 | 54.56% | 1.087670 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130547 | 825/1512 | 54.56% | 1.087816 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130652 | 825/1512 | 54.56% | 1.087447 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 636/1116 | 56.99% | 1.130544 | 825/1512 | 54.56% | 1.087554 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130479 | 825/1512 | 54.56% | 1.087700 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.130599 | 825/1512 | 54.56% | 1.087400 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 636/1116 | 56.99% | 1.130491 | 825/1512 | 54.56% | 1.087507 |
| Residual q 0.5; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.130426 | 825/1512 | 54.56% | 1.087653 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130075 | 830/1512 | 54.89% | 1.086244 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 631/1116 | 56.54% | 1.130108 | 830/1512 | 54.89% | 1.086373 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130155 | 830/1512 | 54.89% | 1.086551 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130475 | 830/1512 | 54.89% | 1.086388 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 631/1116 | 56.54% | 1.130508 | 830/1512 | 54.89% | 1.086517 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130555 | 830/1512 | 54.89% | 1.086695 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.131168 | 830/1512 | 54.89% | 1.086829 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 631/1116 | 56.54% | 1.131201 | 830/1512 | 54.89% | 1.086958 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.131247 | 830/1512 | 54.89% | 1.087136 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.129967 | 833/1512 | 55.09% | 1.086363 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.129897 | 833/1512 | 55.09% | 1.086459 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.129846 | 833/1512 | 55.09% | 1.086604 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130232 | 833/1512 | 55.09% | 1.086470 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.130162 | 833/1512 | 55.09% | 1.086566 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130111 | 833/1512 | 55.09% | 1.086711 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.130537 | 833/1512 | 55.09% | 1.086681 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.130467 | 833/1512 | 55.09% | 1.086776 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.130416 | 833/1512 | 55.09% | 1.086922 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.130303 | 827/1512 | 54.70% | 1.087036 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.130222 | 827/1512 | 54.70% | 1.087091 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.130161 | 827/1512 | 54.70% | 1.087196 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130170 | 827/1512 | 54.70% | 1.086965 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.130090 | 827/1512 | 54.70% | 1.087021 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.130029 | 827/1512 | 54.70% | 1.087125 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.130381 | 827/1512 | 54.70% | 1.086972 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130301 | 827/1512 | 54.70% | 1.087027 |
| Residual q 0.5; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130239 | 827/1512 | 54.70% | 1.087131 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 634/1116 | 56.81% | 1.131285 | 806/1512 | 53.31% | 1.088244 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 634/1116 | 56.81% | 1.131206 | 806/1512 | 53.31% | 1.088544 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 634/1116 | 56.81% | 1.131144 | 806/1512 | 53.31% | 1.088927 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 634/1116 | 56.81% | 1.131490 | 806/1512 | 53.31% | 1.088302 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 634/1116 | 56.81% | 1.131411 | 806/1512 | 53.31% | 1.088602 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 634/1116 | 56.81% | 1.131349 | 806/1512 | 53.31% | 1.088985 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 634/1116 | 56.81% | 1.131964 | 806/1512 | 53.31% | 1.088541 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 634/1116 | 56.81% | 1.131885 | 806/1512 | 53.31% | 1.088841 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 634/1116 | 56.81% | 1.131823 | 806/1512 | 53.31% | 1.089224 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.131273 | 808/1512 | 53.44% | 1.088462 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 637/1116 | 57.08% | 1.131130 | 808/1512 | 53.44% | 1.088735 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.131005 | 808/1512 | 53.44% | 1.089029 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.131361 | 808/1512 | 53.44% | 1.088457 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 637/1116 | 57.08% | 1.131218 | 808/1512 | 53.44% | 1.088730 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.131093 | 808/1512 | 53.44% | 1.089024 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.131481 | 808/1512 | 53.44% | 1.088635 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 637/1116 | 57.08% | 1.131338 | 808/1512 | 53.44% | 1.088908 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.131213 | 808/1512 | 53.44% | 1.089201 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131381 | 802/1512 | 53.04% | 1.088964 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131240 | 802/1512 | 53.04% | 1.089186 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.131115 | 802/1512 | 53.04% | 1.089448 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131448 | 802/1512 | 53.04% | 1.088882 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131307 | 802/1512 | 53.04% | 1.089104 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.131181 | 802/1512 | 53.04% | 1.089366 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131519 | 802/1512 | 53.04% | 1.088999 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131378 | 802/1512 | 53.04% | 1.089221 |
| Residual q 0.5; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131252 | 802/1512 | 53.04% | 1.089483 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130888 | 806/1512 | 53.31% | 1.088291 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.130777 | 806/1512 | 53.31% | 1.088581 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130699 | 806/1512 | 53.31% | 1.088926 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131077 | 806/1512 | 53.31% | 1.088280 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.130966 | 806/1512 | 53.31% | 1.088571 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130887 | 806/1512 | 53.31% | 1.088916 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131548 | 806/1512 | 53.31% | 1.088470 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131437 | 806/1512 | 53.31% | 1.088761 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131359 | 806/1512 | 53.31% | 1.089106 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130960 | 808/1512 | 53.44% | 1.088505 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.130798 | 808/1512 | 53.44% | 1.088775 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130662 | 808/1512 | 53.44% | 1.089064 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131049 | 808/1512 | 53.44% | 1.088442 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.130886 | 808/1512 | 53.44% | 1.088712 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130751 | 808/1512 | 53.44% | 1.089002 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131153 | 808/1512 | 53.44% | 1.088615 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.130991 | 808/1512 | 53.44% | 1.088885 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130855 | 808/1512 | 53.44% | 1.089174 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.131107 | 802/1512 | 53.04% | 1.089017 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 636/1116 | 56.99% | 1.130959 | 802/1512 | 53.04% | 1.089227 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130824 | 802/1512 | 53.04% | 1.089481 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.131159 | 802/1512 | 53.04% | 1.088939 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 636/1116 | 56.99% | 1.131011 | 802/1512 | 53.04% | 1.089149 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130875 | 802/1512 | 53.04% | 1.089403 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.131225 | 802/1512 | 53.04% | 1.089000 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 636/1116 | 56.99% | 1.131077 | 802/1512 | 53.04% | 1.089211 |
| Residual q 0.5; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.130941 | 802/1512 | 53.04% | 1.089465 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130553 | 806/1512 | 53.31% | 1.088337 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.130436 | 806/1512 | 53.31% | 1.088629 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130341 | 806/1512 | 53.31% | 1.088962 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130718 | 806/1512 | 53.31% | 1.088258 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.130601 | 806/1512 | 53.31% | 1.088550 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130507 | 806/1512 | 53.31% | 1.088883 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131181 | 806/1512 | 53.31% | 1.088442 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131064 | 806/1512 | 53.31% | 1.088734 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130970 | 806/1512 | 53.31% | 1.089067 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130677 | 808/1512 | 53.44% | 1.088563 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.130512 | 808/1512 | 53.44% | 1.088816 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130364 | 808/1512 | 53.44% | 1.089106 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130760 | 808/1512 | 53.44% | 1.088466 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.130595 | 808/1512 | 53.44% | 1.088719 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130447 | 808/1512 | 53.44% | 1.089009 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130845 | 808/1512 | 53.44% | 1.088609 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.130679 | 808/1512 | 53.44% | 1.088862 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130531 | 808/1512 | 53.44% | 1.089152 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130896 | 802/1512 | 53.04% | 1.089082 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 637/1116 | 57.08% | 1.130741 | 802/1512 | 53.04% | 1.089278 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130599 | 802/1512 | 53.04% | 1.089518 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130934 | 802/1512 | 53.04% | 1.089008 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 637/1116 | 57.08% | 1.130779 | 802/1512 | 53.04% | 1.089204 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130638 | 802/1512 | 53.04% | 1.089444 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130997 | 802/1512 | 53.04% | 1.089013 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 637/1116 | 57.08% | 1.130842 | 802/1512 | 53.04% | 1.089209 |
| Residual q 0.5; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130701 | 802/1512 | 53.04% | 1.089449 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.129576 | 831/1512 | 54.96% | 1.086869 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 638/1116 | 57.17% | 1.129654 | 831/1512 | 54.96% | 1.087143 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.129761 | 831/1512 | 54.96% | 1.087480 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.129556 | 831/1512 | 54.96% | 1.086993 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 638/1116 | 57.17% | 1.129634 | 831/1512 | 54.96% | 1.087266 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129740 | 831/1512 | 54.96% | 1.087604 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.129642 | 831/1512 | 54.96% | 1.087360 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 638/1116 | 57.17% | 1.129720 | 831/1512 | 54.96% | 1.087633 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.129826 | 831/1512 | 54.96% | 1.087970 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130369 | 820/1512 | 54.23% | 1.087934 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.130405 | 820/1512 | 54.23% | 1.088194 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130470 | 820/1512 | 54.23% | 1.088492 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.129956 | 820/1512 | 54.23% | 1.087969 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.129991 | 820/1512 | 54.23% | 1.088229 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130056 | 820/1512 | 54.23% | 1.088527 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.129894 | 820/1512 | 54.23% | 1.088199 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.129929 | 820/1512 | 54.23% | 1.088459 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.129994 | 820/1512 | 54.23% | 1.088757 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131268 | 786/1512 | 51.98% | 1.089173 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.131294 | 786/1512 | 51.98% | 1.089435 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131333 | 786/1512 | 51.98% | 1.089738 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130861 | 786/1512 | 51.98% | 1.089283 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.130887 | 786/1512 | 51.98% | 1.089545 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130926 | 786/1512 | 51.98% | 1.089847 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130729 | 786/1512 | 51.98% | 1.089658 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.130755 | 786/1512 | 51.98% | 1.089920 |
| Residual q 0.5; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130794 | 786/1512 | 51.98% | 1.090223 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.129341 | 832/1512 | 55.03% | 1.086090 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.129444 | 832/1512 | 55.03% | 1.086286 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129577 | 832/1512 | 55.03% | 1.086518 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129301 | 832/1512 | 55.03% | 1.086307 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.129404 | 832/1512 | 55.03% | 1.086503 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129537 | 832/1512 | 55.03% | 1.086735 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.129276 | 832/1512 | 55.03% | 1.086730 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.129379 | 832/1512 | 55.03% | 1.086926 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129511 | 832/1512 | 55.03% | 1.087158 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.129730 | 829/1512 | 54.83% | 1.086871 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 640/1116 | 57.35% | 1.129780 | 829/1512 | 54.83% | 1.087070 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.129873 | 829/1512 | 54.83% | 1.087302 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.129643 | 829/1512 | 54.83% | 1.086858 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 640/1116 | 57.35% | 1.129693 | 829/1512 | 54.83% | 1.087057 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.129786 | 829/1512 | 54.83% | 1.087288 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.129590 | 829/1512 | 54.83% | 1.087120 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 640/1116 | 57.35% | 1.129640 | 829/1512 | 54.83% | 1.087320 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.129733 | 829/1512 | 54.83% | 1.087551 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130527 | 796/1512 | 52.65% | 1.088420 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 636/1116 | 56.99% | 1.130544 | 796/1512 | 52.65% | 1.088633 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130587 | 796/1512 | 52.65% | 1.088883 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130402 | 796/1512 | 52.65% | 1.088392 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 636/1116 | 56.99% | 1.130419 | 796/1512 | 52.65% | 1.088605 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130463 | 796/1512 | 52.65% | 1.088855 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.130366 | 796/1512 | 52.65% | 1.088694 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 636/1116 | 56.99% | 1.130383 | 796/1512 | 52.65% | 1.088906 |
| Residual q 0.5; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.130427 | 796/1512 | 52.65% | 1.089156 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.129258 | 832/1512 | 55.03% | 1.086080 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 624/1116 | 55.91% | 1.129432 | 832/1512 | 55.03% | 1.086225 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.129632 | 832/1512 | 55.03% | 1.086398 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.129182 | 832/1512 | 55.03% | 1.086294 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 624/1116 | 55.91% | 1.129356 | 832/1512 | 55.03% | 1.086438 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.129555 | 832/1512 | 55.03% | 1.086612 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.129541 | 832/1512 | 55.03% | 1.086917 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 624/1116 | 55.91% | 1.129715 | 832/1512 | 55.03% | 1.087062 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.129914 | 832/1512 | 55.03% | 1.087235 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 634/1116 | 56.81% | 1.129594 | 829/1512 | 54.83% | 1.086461 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 634/1116 | 56.81% | 1.129707 | 829/1512 | 54.83% | 1.086594 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 634/1116 | 56.81% | 1.129867 | 829/1512 | 54.83% | 1.086773 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 634/1116 | 56.81% | 1.129632 | 829/1512 | 54.83% | 1.086550 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 634/1116 | 56.81% | 1.129745 | 829/1512 | 54.83% | 1.086682 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 634/1116 | 56.81% | 1.129905 | 829/1512 | 54.83% | 1.086862 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 634/1116 | 56.81% | 1.129670 | 829/1512 | 54.83% | 1.086956 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 634/1116 | 56.81% | 1.129783 | 829/1512 | 54.83% | 1.087088 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 634/1116 | 56.81% | 1.129943 | 829/1512 | 54.83% | 1.087268 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 642/1116 | 57.53% | 1.129744 | 810/1512 | 53.57% | 1.087599 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 642/1116 | 57.53% | 1.129787 | 810/1512 | 53.57% | 1.087736 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 642/1116 | 57.53% | 1.129896 | 810/1512 | 53.57% | 1.087937 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 642/1116 | 57.53% | 1.129616 | 810/1512 | 53.57% | 1.087611 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 642/1116 | 57.53% | 1.129658 | 810/1512 | 53.57% | 1.087747 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 642/1116 | 57.53% | 1.129768 | 810/1512 | 53.57% | 1.087948 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 642/1116 | 57.53% | 1.129576 | 810/1512 | 53.57% | 1.087905 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 642/1116 | 57.53% | 1.129619 | 810/1512 | 53.57% | 1.088041 |
| Residual q 0.5; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 642/1116 | 57.53% | 1.129728 | 810/1512 | 53.57% | 1.088242 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130937 | 830/1512 | 54.89% | 1.087515 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 633/1116 | 56.72% | 1.131004 | 830/1512 | 54.89% | 1.087828 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.131104 | 830/1512 | 54.89% | 1.088226 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130887 | 830/1512 | 54.89% | 1.087666 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 633/1116 | 56.72% | 1.130954 | 830/1512 | 54.89% | 1.087979 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.131054 | 830/1512 | 54.89% | 1.088377 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.131146 | 830/1512 | 54.89% | 1.088032 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 633/1116 | 56.72% | 1.131213 | 830/1512 | 54.89% | 1.088345 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.131313 | 830/1512 | 54.89% | 1.088744 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.130940 | 817/1512 | 54.03% | 1.088478 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 627/1116 | 56.18% | 1.130975 | 817/1512 | 54.03% | 1.088769 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.131049 | 817/1512 | 54.03% | 1.089106 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130547 | 817/1512 | 54.03% | 1.088569 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 627/1116 | 56.18% | 1.130582 | 817/1512 | 54.03% | 1.088860 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.130656 | 817/1512 | 54.03% | 1.089197 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.130526 | 817/1512 | 54.03% | 1.088854 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 627/1116 | 56.18% | 1.130561 | 817/1512 | 54.03% | 1.089145 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.130635 | 817/1512 | 54.03% | 1.089482 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.131416 | 787/1512 | 52.05% | 1.089519 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.131433 | 787/1512 | 52.05% | 1.089816 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.131496 | 787/1512 | 52.05% | 1.090140 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.130999 | 787/1512 | 52.05% | 1.089659 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.131015 | 787/1512 | 52.05% | 1.089957 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.131078 | 787/1512 | 52.05% | 1.090281 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.130599 | 787/1512 | 52.05% | 1.090067 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.130615 | 787/1512 | 52.05% | 1.090364 |
| Residual q 0.5; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.130678 | 787/1512 | 52.05% | 1.090688 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130296 | 832/1512 | 55.03% | 1.086686 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.130375 | 832/1512 | 55.03% | 1.086944 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130513 | 832/1512 | 55.03% | 1.087245 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130537 | 832/1512 | 55.03% | 1.086880 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.130617 | 832/1512 | 55.03% | 1.087138 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130754 | 832/1512 | 55.03% | 1.087439 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130789 | 832/1512 | 55.03% | 1.087328 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.130869 | 832/1512 | 55.03% | 1.087585 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.131006 | 832/1512 | 55.03% | 1.087887 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130421 | 830/1512 | 54.89% | 1.087593 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.130473 | 830/1512 | 54.89% | 1.087846 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130552 | 830/1512 | 54.89% | 1.088124 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130290 | 830/1512 | 54.89% | 1.087601 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.130342 | 830/1512 | 54.89% | 1.087854 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130420 | 830/1512 | 54.89% | 1.088133 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.130395 | 830/1512 | 54.89% | 1.087919 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.130447 | 830/1512 | 54.89% | 1.088172 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.130526 | 830/1512 | 54.89% | 1.088451 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.131145 | 793/1512 | 52.45% | 1.089050 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.131184 | 793/1512 | 52.45% | 1.089314 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.131238 | 793/1512 | 52.45% | 1.089608 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130678 | 793/1512 | 52.45% | 1.089090 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.130718 | 793/1512 | 52.45% | 1.089354 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130772 | 793/1512 | 52.45% | 1.089649 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130607 | 793/1512 | 52.45% | 1.089460 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.130646 | 793/1512 | 52.45% | 1.089724 |
| Residual q 0.5; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130700 | 793/1512 | 52.45% | 1.090018 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130026 | 832/1512 | 55.03% | 1.086755 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 636/1116 | 56.99% | 1.130151 | 832/1512 | 55.03% | 1.086980 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130300 | 832/1512 | 55.03% | 1.087243 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130272 | 832/1512 | 55.03% | 1.086999 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 636/1116 | 56.99% | 1.130397 | 832/1512 | 55.03% | 1.087225 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130546 | 832/1512 | 55.03% | 1.087487 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.130519 | 832/1512 | 55.03% | 1.087540 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 636/1116 | 56.99% | 1.130644 | 832/1512 | 55.03% | 1.087766 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.130793 | 832/1512 | 55.03% | 1.088028 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.129989 | 829/1512 | 54.83% | 1.087026 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 635/1116 | 56.90% | 1.130054 | 829/1512 | 54.83% | 1.087235 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130163 | 829/1512 | 54.83% | 1.087483 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.129944 | 829/1512 | 54.83% | 1.087123 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 635/1116 | 56.90% | 1.130009 | 829/1512 | 54.83% | 1.087332 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130119 | 829/1512 | 54.83% | 1.087580 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.130013 | 829/1512 | 54.83% | 1.087553 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 635/1116 | 56.90% | 1.130078 | 829/1512 | 54.83% | 1.087762 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130187 | 829/1512 | 54.83% | 1.088011 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.130714 | 809/1512 | 53.51% | 1.088345 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 623/1116 | 55.82% | 1.130752 | 809/1512 | 53.51% | 1.088559 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130808 | 809/1512 | 53.51% | 1.088817 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130527 | 809/1512 | 53.51% | 1.088369 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 623/1116 | 55.82% | 1.130566 | 809/1512 | 53.51% | 1.088583 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.130621 | 809/1512 | 53.51% | 1.088841 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130456 | 809/1512 | 53.51% | 1.088728 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 623/1116 | 55.82% | 1.130495 | 809/1512 | 53.51% | 1.088942 |
| Residual q 0.5; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.130551 | 809/1512 | 53.51% | 1.089200 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130920 | 807/1512 | 53.37% | 1.089071 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 633/1116 | 56.72% | 1.130940 | 807/1512 | 53.37% | 1.089503 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130985 | 807/1512 | 53.37% | 1.089998 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130821 | 807/1512 | 53.37% | 1.089273 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 633/1116 | 56.72% | 1.130841 | 807/1512 | 53.37% | 1.089705 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130886 | 807/1512 | 53.37% | 1.090200 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.130742 | 807/1512 | 53.37% | 1.089755 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 633/1116 | 56.72% | 1.130763 | 807/1512 | 53.37% | 1.090187 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.130807 | 807/1512 | 53.37% | 1.090682 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.130969 | 804/1512 | 53.17% | 1.089466 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 627/1116 | 56.18% | 1.130945 | 804/1512 | 53.17% | 1.089840 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.130986 | 804/1512 | 53.17% | 1.090294 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130632 | 804/1512 | 53.17% | 1.089642 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 627/1116 | 56.18% | 1.130609 | 804/1512 | 53.17% | 1.090016 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.130649 | 804/1512 | 53.17% | 1.090470 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.130420 | 804/1512 | 53.17% | 1.090024 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 627/1116 | 56.18% | 1.130397 | 804/1512 | 53.17% | 1.090397 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.130437 | 804/1512 | 53.17% | 1.090851 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.131491 | 785/1512 | 51.92% | 1.090263 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 615/1116 | 55.11% | 1.131467 | 785/1512 | 51.92% | 1.090621 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.131493 | 785/1512 | 51.92% | 1.091017 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.131117 | 785/1512 | 51.92% | 1.090458 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 615/1116 | 55.11% | 1.131093 | 785/1512 | 51.92% | 1.090816 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.131118 | 785/1512 | 51.92% | 1.091213 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.130761 | 785/1512 | 51.92% | 1.090880 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 615/1116 | 55.11% | 1.130736 | 785/1512 | 51.92% | 1.091237 |
| Residual q 0.5; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.130762 | 785/1512 | 51.92% | 1.091634 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130256 | 807/1512 | 53.37% | 1.089046 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.130262 | 807/1512 | 53.37% | 1.089440 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130288 | 807/1512 | 53.37% | 1.089918 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130154 | 807/1512 | 53.37% | 1.089241 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.130160 | 807/1512 | 53.37% | 1.089635 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130187 | 807/1512 | 53.37% | 1.090114 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130064 | 807/1512 | 53.37% | 1.089630 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.130070 | 807/1512 | 53.37% | 1.090024 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130097 | 807/1512 | 53.37% | 1.090503 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130471 | 804/1512 | 53.17% | 1.089506 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.130446 | 804/1512 | 53.17% | 1.089869 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130472 | 804/1512 | 53.17% | 1.090283 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130129 | 804/1512 | 53.17% | 1.089624 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.130104 | 804/1512 | 53.17% | 1.089987 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130130 | 804/1512 | 53.17% | 1.090400 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.129907 | 804/1512 | 53.17% | 1.089940 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.129881 | 804/1512 | 53.17% | 1.090303 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.129907 | 804/1512 | 53.17% | 1.090717 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.131195 | 785/1512 | 51.92% | 1.090295 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.131165 | 785/1512 | 51.92% | 1.090654 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.131175 | 785/1512 | 51.92% | 1.091040 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130805 | 785/1512 | 51.92% | 1.090443 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.130775 | 785/1512 | 51.92% | 1.090801 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130785 | 785/1512 | 51.92% | 1.091188 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130427 | 785/1512 | 51.92% | 1.090860 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.130397 | 785/1512 | 51.92% | 1.091219 |
| Residual q 0.5; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130407 | 785/1512 | 51.92% | 1.091605 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.129784 | 807/1512 | 53.37% | 1.089088 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.129775 | 807/1512 | 53.37% | 1.089469 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129778 | 807/1512 | 53.37% | 1.089902 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129711 | 807/1512 | 53.37% | 1.089219 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.129701 | 807/1512 | 53.37% | 1.089600 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129704 | 807/1512 | 53.37% | 1.090033 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.129637 | 807/1512 | 53.37% | 1.089532 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.129628 | 807/1512 | 53.37% | 1.089912 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129631 | 807/1512 | 53.37% | 1.090345 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.129972 | 804/1512 | 53.17% | 1.089545 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 635/1116 | 56.90% | 1.129927 | 804/1512 | 53.17% | 1.089907 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.129927 | 804/1512 | 53.17% | 1.090306 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.129611 | 804/1512 | 53.17% | 1.089605 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 635/1116 | 56.90% | 1.129566 | 804/1512 | 53.17% | 1.089967 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.129566 | 804/1512 | 53.17% | 1.090366 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.129362 | 804/1512 | 53.17% | 1.089916 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 635/1116 | 56.90% | 1.129317 | 804/1512 | 53.17% | 1.090278 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.129317 | 804/1512 | 53.17% | 1.090677 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.130857 | 785/1512 | 51.92% | 1.090331 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 623/1116 | 55.82% | 1.130819 | 785/1512 | 51.92% | 1.090686 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130805 | 785/1512 | 51.92% | 1.091070 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130443 | 785/1512 | 51.92% | 1.090431 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 623/1116 | 55.82% | 1.130405 | 785/1512 | 51.92% | 1.090787 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.130391 | 785/1512 | 51.92% | 1.091170 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130065 | 785/1512 | 51.92% | 1.090844 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 623/1116 | 55.82% | 1.130027 | 785/1512 | 51.92% | 1.091200 |
| Residual q 0.5; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.130013 | 785/1512 | 51.92% | 1.091583 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130162 | 831/1512 | 54.96% | 1.086408 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 633/1116 | 56.72% | 1.130133 | 831/1512 | 54.96% | 1.086669 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130165 | 831/1512 | 54.96% | 1.086987 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130390 | 831/1512 | 54.96% | 1.086556 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 633/1116 | 56.72% | 1.130361 | 831/1512 | 54.96% | 1.086817 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130393 | 831/1512 | 54.96% | 1.087136 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.130646 | 831/1512 | 54.96% | 1.086866 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 633/1116 | 56.72% | 1.130617 | 831/1512 | 54.96% | 1.087127 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.130649 | 831/1512 | 54.96% | 1.087445 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.130485 | 830/1512 | 54.89% | 1.086657 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 640/1116 | 57.35% | 1.130402 | 830/1512 | 54.89% | 1.086834 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.130345 | 830/1512 | 54.89% | 1.087049 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.130440 | 830/1512 | 54.89% | 1.086547 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 640/1116 | 57.35% | 1.130357 | 830/1512 | 54.89% | 1.086723 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.130301 | 830/1512 | 54.89% | 1.086939 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.130692 | 830/1512 | 54.89% | 1.086737 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 640/1116 | 57.35% | 1.130609 | 830/1512 | 54.89% | 1.086913 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.130553 | 830/1512 | 54.89% | 1.087129 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 641/1116 | 57.44% | 1.131104 | 816/1512 | 53.97% | 1.087199 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 641/1116 | 57.44% | 1.130911 | 816/1512 | 53.97% | 1.087252 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 641/1116 | 57.44% | 1.130773 | 816/1512 | 53.97% | 1.087364 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 641/1116 | 57.44% | 1.130919 | 816/1512 | 53.97% | 1.086972 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 641/1116 | 57.44% | 1.130726 | 816/1512 | 53.97% | 1.087026 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 641/1116 | 57.44% | 1.130588 | 816/1512 | 53.97% | 1.087138 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 641/1116 | 57.44% | 1.130864 | 816/1512 | 53.97% | 1.086868 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 641/1116 | 57.44% | 1.130671 | 816/1512 | 53.97% | 1.086922 |
| Residual q 0.525; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 641/1116 | 57.44% | 1.130533 | 816/1512 | 53.97% | 1.087034 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.130286 | 830/1512 | 54.89% | 1.085870 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 624/1116 | 55.91% | 1.130310 | 830/1512 | 54.89% | 1.086049 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.130375 | 830/1512 | 54.89% | 1.086268 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.130286 | 830/1512 | 54.89% | 1.086015 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 624/1116 | 55.91% | 1.130310 | 830/1512 | 54.89% | 1.086194 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.130375 | 830/1512 | 54.89% | 1.086412 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.130416 | 830/1512 | 54.89% | 1.086426 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 624/1116 | 55.91% | 1.130439 | 830/1512 | 54.89% | 1.086606 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.130505 | 830/1512 | 54.89% | 1.086824 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130298 | 832/1512 | 55.03% | 1.085767 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.130259 | 832/1512 | 55.03% | 1.085861 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130261 | 832/1512 | 55.03% | 1.086007 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130309 | 832/1512 | 55.03% | 1.085752 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.130270 | 832/1512 | 55.03% | 1.085846 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130272 | 832/1512 | 55.03% | 1.085991 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.130414 | 832/1512 | 55.03% | 1.085967 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.130376 | 832/1512 | 55.03% | 1.086061 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.130377 | 832/1512 | 55.03% | 1.086206 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.130716 | 831/1512 | 54.96% | 1.086352 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 632/1116 | 56.63% | 1.130563 | 831/1512 | 54.96% | 1.086331 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.130433 | 831/1512 | 54.96% | 1.086370 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.130425 | 831/1512 | 54.96% | 1.086196 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 632/1116 | 56.63% | 1.130273 | 831/1512 | 54.96% | 1.086175 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130143 | 831/1512 | 54.96% | 1.086214 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.130527 | 831/1512 | 54.96% | 1.086052 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 632/1116 | 56.63% | 1.130374 | 831/1512 | 54.96% | 1.086030 |
| Residual q 0.525; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.130244 | 831/1512 | 54.96% | 1.086069 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.130625 | 832/1512 | 55.03% | 1.085995 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.130692 | 832/1512 | 55.03% | 1.086099 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.130849 | 832/1512 | 55.03% | 1.086289 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.131071 | 832/1512 | 55.03% | 1.086237 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.131138 | 832/1512 | 55.03% | 1.086340 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.131295 | 832/1512 | 55.03% | 1.086530 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.132281 | 832/1512 | 55.03% | 1.086867 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.132347 | 832/1512 | 55.03% | 1.086971 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.132505 | 832/1512 | 55.03% | 1.087160 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130521 | 831/1512 | 54.96% | 1.085845 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.130515 | 831/1512 | 54.96% | 1.085860 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130548 | 831/1512 | 54.96% | 1.085928 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130641 | 831/1512 | 54.96% | 1.085944 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.130636 | 831/1512 | 54.96% | 1.085959 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130669 | 831/1512 | 54.96% | 1.086026 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130960 | 831/1512 | 54.96% | 1.086072 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.130954 | 831/1512 | 54.96% | 1.086087 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130987 | 831/1512 | 54.96% | 1.086155 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.130611 | 832/1512 | 55.03% | 1.086063 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 624/1116 | 55.91% | 1.130480 | 832/1512 | 55.03% | 1.085999 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.130397 | 832/1512 | 55.03% | 1.085963 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.130704 | 832/1512 | 55.03% | 1.086082 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 624/1116 | 55.91% | 1.130573 | 832/1512 | 55.03% | 1.086018 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.130490 | 832/1512 | 55.03% | 1.085982 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.130989 | 832/1512 | 55.03% | 1.086132 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 624/1116 | 55.91% | 1.130858 | 832/1512 | 55.03% | 1.086068 |
| Residual q 0.525; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.130775 | 832/1512 | 55.03% | 1.086032 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.130473 | 807/1512 | 53.37% | 1.088344 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 623/1116 | 55.82% | 1.130436 | 807/1512 | 53.37% | 1.088693 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130442 | 807/1512 | 53.37% | 1.089108 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130250 | 807/1512 | 53.37% | 1.088497 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 623/1116 | 55.82% | 1.130214 | 807/1512 | 53.37% | 1.088845 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.130220 | 807/1512 | 53.37% | 1.089261 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130439 | 807/1512 | 53.37% | 1.088811 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 623/1116 | 55.82% | 1.130403 | 807/1512 | 53.37% | 1.089159 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.130408 | 807/1512 | 53.37% | 1.089575 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130922 | 808/1512 | 53.44% | 1.088198 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 633/1116 | 56.72% | 1.130791 | 808/1512 | 53.44% | 1.088454 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130715 | 808/1512 | 53.44% | 1.088755 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130802 | 808/1512 | 53.44% | 1.088130 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 633/1116 | 56.72% | 1.130671 | 808/1512 | 53.44% | 1.088386 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130595 | 808/1512 | 53.44% | 1.088687 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.130682 | 808/1512 | 53.44% | 1.088341 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 633/1116 | 56.72% | 1.130552 | 808/1512 | 53.44% | 1.088597 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.130475 | 808/1512 | 53.44% | 1.088898 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 641/1116 | 57.44% | 1.131452 | 805/1512 | 53.24% | 1.088282 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 641/1116 | 57.44% | 1.131261 | 805/1512 | 53.24% | 1.088414 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 641/1116 | 57.44% | 1.131094 | 805/1512 | 53.24% | 1.088605 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 641/1116 | 57.44% | 1.131398 | 805/1512 | 53.24% | 1.088124 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 641/1116 | 57.44% | 1.131207 | 805/1512 | 53.24% | 1.088256 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 641/1116 | 57.44% | 1.131039 | 805/1512 | 53.24% | 1.088446 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 641/1116 | 57.44% | 1.131424 | 805/1512 | 53.24% | 1.088088 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 641/1116 | 57.44% | 1.131233 | 805/1512 | 53.24% | 1.088220 |
| Residual q 0.525; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 641/1116 | 57.44% | 1.131066 | 805/1512 | 53.24% | 1.088411 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130043 | 808/1512 | 53.44% | 1.088183 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 628/1116 | 56.27% | 1.129993 | 808/1512 | 53.44% | 1.088489 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.129985 | 808/1512 | 53.44% | 1.088829 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130192 | 808/1512 | 53.44% | 1.088130 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 628/1116 | 56.27% | 1.130142 | 808/1512 | 53.44% | 1.088435 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130135 | 808/1512 | 53.44% | 1.088776 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130385 | 808/1512 | 53.44% | 1.088343 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 628/1116 | 56.27% | 1.130335 | 808/1512 | 53.44% | 1.088648 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130327 | 808/1512 | 53.44% | 1.088989 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130553 | 810/1512 | 53.57% | 1.088085 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.130451 | 810/1512 | 53.57% | 1.088301 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130376 | 810/1512 | 53.57% | 1.088569 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130404 | 810/1512 | 53.57% | 1.087940 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.130302 | 810/1512 | 53.57% | 1.088156 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130227 | 810/1512 | 53.57% | 1.088424 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130579 | 810/1512 | 53.57% | 1.088017 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.130478 | 810/1512 | 53.57% | 1.088232 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130403 | 810/1512 | 53.57% | 1.088501 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 642/1116 | 57.53% | 1.131176 | 807/1512 | 53.37% | 1.088248 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 642/1116 | 57.53% | 1.130982 | 807/1512 | 53.37% | 1.088339 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 642/1116 | 57.53% | 1.130813 | 807/1512 | 53.37% | 1.088497 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 642/1116 | 57.53% | 1.131050 | 807/1512 | 53.37% | 1.088100 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 642/1116 | 57.53% | 1.130856 | 807/1512 | 53.37% | 1.088191 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 642/1116 | 57.53% | 1.130687 | 807/1512 | 53.37% | 1.088349 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 642/1116 | 57.53% | 1.131034 | 807/1512 | 53.37% | 1.087952 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 642/1116 | 57.53% | 1.130839 | 807/1512 | 53.37% | 1.088043 |
| Residual q 0.525; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 642/1116 | 57.53% | 1.130671 | 807/1512 | 53.37% | 1.088200 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 634/1116 | 56.81% | 1.130039 | 812/1512 | 53.70% | 1.088114 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 634/1116 | 56.81% | 1.130023 | 812/1512 | 53.70% | 1.088369 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 634/1116 | 56.81% | 1.130039 | 812/1512 | 53.70% | 1.088677 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 634/1116 | 56.81% | 1.130210 | 812/1512 | 53.70% | 1.087952 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 634/1116 | 56.81% | 1.130194 | 812/1512 | 53.70% | 1.088207 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 634/1116 | 56.81% | 1.130210 | 812/1512 | 53.70% | 1.088515 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 634/1116 | 56.81% | 1.130463 | 812/1512 | 53.70% | 1.088048 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 634/1116 | 56.81% | 1.130447 | 812/1512 | 53.70% | 1.088303 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 634/1116 | 56.81% | 1.130463 | 812/1512 | 53.70% | 1.088611 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130384 | 809/1512 | 53.51% | 1.088059 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 637/1116 | 57.08% | 1.130291 | 809/1512 | 53.51% | 1.088234 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130229 | 809/1512 | 53.51% | 1.088450 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130379 | 809/1512 | 53.51% | 1.087915 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 637/1116 | 57.08% | 1.130286 | 809/1512 | 53.51% | 1.088091 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130224 | 809/1512 | 53.51% | 1.088307 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130637 | 809/1512 | 53.51% | 1.087789 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 637/1116 | 57.08% | 1.130544 | 809/1512 | 53.51% | 1.087964 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130482 | 809/1512 | 53.51% | 1.088181 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.131014 | 810/1512 | 53.57% | 1.088249 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 640/1116 | 57.35% | 1.130855 | 810/1512 | 53.57% | 1.088318 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.130718 | 810/1512 | 53.57% | 1.088439 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.130682 | 810/1512 | 53.57% | 1.088098 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 640/1116 | 57.35% | 1.130523 | 810/1512 | 53.57% | 1.088166 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.130386 | 810/1512 | 53.57% | 1.088287 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.130677 | 810/1512 | 53.57% | 1.087978 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 640/1116 | 57.35% | 1.130518 | 810/1512 | 53.57% | 1.088047 |
| Residual q 0.525; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.130382 | 810/1512 | 53.57% | 1.088167 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.131053 | 806/1512 | 53.31% | 1.088566 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.131039 | 806/1512 | 53.31% | 1.088994 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.131072 | 806/1512 | 53.31% | 1.089451 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.131051 | 806/1512 | 53.31% | 1.088784 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.131038 | 806/1512 | 53.31% | 1.089212 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.131071 | 806/1512 | 53.31% | 1.089669 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.131471 | 806/1512 | 53.31% | 1.089313 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.131457 | 806/1512 | 53.31% | 1.089741 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.131490 | 806/1512 | 53.31% | 1.090198 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 626/1116 | 56.09% | 1.131625 | 808/1512 | 53.44% | 1.088183 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 626/1116 | 56.09% | 1.131515 | 808/1512 | 53.44% | 1.088463 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 626/1116 | 56.09% | 1.131439 | 808/1512 | 53.44% | 1.088841 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 626/1116 | 56.09% | 1.131531 | 808/1512 | 53.44% | 1.088261 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 626/1116 | 56.09% | 1.131421 | 808/1512 | 53.44% | 1.088542 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 626/1116 | 56.09% | 1.131345 | 808/1512 | 53.44% | 1.088919 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 626/1116 | 56.09% | 1.131749 | 808/1512 | 53.44% | 1.088575 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 626/1116 | 56.09% | 1.131639 | 808/1512 | 53.44% | 1.088856 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 626/1116 | 56.09% | 1.131564 | 808/1512 | 53.44% | 1.089233 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.132136 | 805/1512 | 53.24% | 1.088203 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 633/1116 | 56.72% | 1.131955 | 805/1512 | 53.24% | 1.088373 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.131807 | 805/1512 | 53.24% | 1.088583 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.132071 | 805/1512 | 53.24% | 1.088093 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 633/1116 | 56.72% | 1.131891 | 805/1512 | 53.24% | 1.088263 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.131742 | 805/1512 | 53.24% | 1.088473 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.132150 | 805/1512 | 53.24% | 1.088154 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 633/1116 | 56.72% | 1.131970 | 805/1512 | 53.24% | 1.088325 |
| Residual q 0.525; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.131821 | 805/1512 | 53.24% | 1.088534 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.131150 | 805/1512 | 53.24% | 1.088338 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.131150 | 805/1512 | 53.24% | 1.088738 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.131181 | 805/1512 | 53.24% | 1.089175 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.131342 | 805/1512 | 53.24% | 1.088440 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.131341 | 805/1512 | 53.24% | 1.088840 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.131373 | 805/1512 | 53.24% | 1.089277 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.131950 | 805/1512 | 53.24% | 1.088939 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.131950 | 805/1512 | 53.24% | 1.089338 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.131982 | 805/1512 | 53.24% | 1.089775 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.131628 | 807/1512 | 53.37% | 1.088010 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 625/1116 | 56.00% | 1.131558 | 807/1512 | 53.37% | 1.088266 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.131509 | 807/1512 | 53.37% | 1.088602 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.131510 | 807/1512 | 53.37% | 1.088069 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 625/1116 | 56.00% | 1.131440 | 807/1512 | 53.37% | 1.088325 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.131391 | 807/1512 | 53.37% | 1.088661 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.131800 | 807/1512 | 53.37% | 1.088266 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 625/1116 | 56.00% | 1.131730 | 807/1512 | 53.37% | 1.088523 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.131681 | 807/1512 | 53.37% | 1.088859 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.132022 | 806/1512 | 53.31% | 1.088082 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 636/1116 | 56.99% | 1.131857 | 806/1512 | 53.31% | 1.088235 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.131713 | 806/1512 | 53.31% | 1.088438 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.131904 | 806/1512 | 53.31% | 1.087954 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 636/1116 | 56.99% | 1.131739 | 806/1512 | 53.31% | 1.088107 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.131595 | 806/1512 | 53.31% | 1.088311 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.131915 | 806/1512 | 53.31% | 1.087988 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 636/1116 | 56.99% | 1.131750 | 806/1512 | 53.31% | 1.088140 |
| Residual q 0.525; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.131606 | 806/1512 | 53.31% | 1.088344 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.131442 | 807/1512 | 53.37% | 1.088178 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.131446 | 807/1512 | 53.37% | 1.088548 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131507 | 807/1512 | 53.37% | 1.088954 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.131779 | 807/1512 | 53.37% | 1.088238 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.131784 | 807/1512 | 53.37% | 1.088608 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.131845 | 807/1512 | 53.37% | 1.089014 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.132420 | 807/1512 | 53.37% | 1.088647 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.132425 | 807/1512 | 53.37% | 1.089017 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.132486 | 807/1512 | 53.37% | 1.089423 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 624/1116 | 55.91% | 1.131628 | 806/1512 | 53.31% | 1.087890 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 624/1116 | 55.91% | 1.131569 | 806/1512 | 53.31% | 1.088130 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 624/1116 | 55.91% | 1.131534 | 806/1512 | 53.31% | 1.088430 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 624/1116 | 55.91% | 1.131624 | 806/1512 | 53.31% | 1.087918 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 624/1116 | 55.91% | 1.131565 | 806/1512 | 53.31% | 1.088158 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 624/1116 | 55.91% | 1.131531 | 806/1512 | 53.31% | 1.088458 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 624/1116 | 55.91% | 1.132077 | 806/1512 | 53.31% | 1.088004 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 624/1116 | 55.91% | 1.132017 | 806/1512 | 53.31% | 1.088244 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 624/1116 | 55.91% | 1.131983 | 806/1512 | 53.31% | 1.088544 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131861 | 807/1512 | 53.37% | 1.087964 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131725 | 807/1512 | 53.37% | 1.088106 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.131625 | 807/1512 | 53.37% | 1.088298 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131709 | 807/1512 | 53.37% | 1.087806 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131573 | 807/1512 | 53.37% | 1.087948 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.131473 | 807/1512 | 53.37% | 1.088140 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131627 | 807/1512 | 53.37% | 1.087859 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131490 | 807/1512 | 53.37% | 1.088001 |
| Residual q 0.525; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131391 | 807/1512 | 53.37% | 1.088193 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.129857 | 830/1512 | 54.89% | 1.087459 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.129924 | 830/1512 | 54.89% | 1.087823 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.130006 | 830/1512 | 54.89% | 1.088223 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.129750 | 830/1512 | 54.89% | 1.087735 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.129817 | 830/1512 | 54.89% | 1.088098 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.129899 | 830/1512 | 54.89% | 1.088499 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.129809 | 830/1512 | 54.89% | 1.088241 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.129876 | 830/1512 | 54.89% | 1.088605 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.129957 | 830/1512 | 54.89% | 1.089005 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.129928 | 821/1512 | 54.30% | 1.087906 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 633/1116 | 56.72% | 1.129894 | 821/1512 | 54.30% | 1.088192 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.129884 | 821/1512 | 54.30% | 1.088523 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.129726 | 821/1512 | 54.30% | 1.088035 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 633/1116 | 56.72% | 1.129692 | 821/1512 | 54.30% | 1.088321 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.129683 | 821/1512 | 54.30% | 1.088652 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.129638 | 821/1512 | 54.30% | 1.088310 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 633/1116 | 56.72% | 1.129604 | 821/1512 | 54.30% | 1.088597 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.129594 | 821/1512 | 54.30% | 1.088928 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130517 | 795/1512 | 52.58% | 1.088827 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 637/1116 | 57.08% | 1.130440 | 795/1512 | 52.58% | 1.089074 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130386 | 795/1512 | 52.58% | 1.089349 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129998 | 795/1512 | 52.58% | 1.088888 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 637/1116 | 57.08% | 1.129921 | 795/1512 | 52.58% | 1.089134 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129868 | 795/1512 | 52.58% | 1.089409 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.129777 | 795/1512 | 52.58% | 1.089225 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 637/1116 | 57.08% | 1.129701 | 795/1512 | 52.58% | 1.089471 |
| Residual q 0.525; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129647 | 795/1512 | 52.58% | 1.089746 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.130161 | 832/1512 | 55.03% | 1.086453 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 632/1116 | 56.63% | 1.130308 | 832/1512 | 55.03% | 1.086702 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.130516 | 832/1512 | 55.03% | 1.087000 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.130013 | 832/1512 | 55.03% | 1.086820 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 632/1116 | 56.63% | 1.130161 | 832/1512 | 55.03% | 1.087069 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130369 | 832/1512 | 55.03% | 1.087367 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.130029 | 832/1512 | 55.03% | 1.087311 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 632/1116 | 56.63% | 1.130177 | 832/1512 | 55.03% | 1.087560 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.130385 | 832/1512 | 55.03% | 1.087858 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130237 | 831/1512 | 54.96% | 1.086759 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.130255 | 831/1512 | 54.96% | 1.086976 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130320 | 831/1512 | 54.96% | 1.087221 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130116 | 831/1512 | 54.96% | 1.086778 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.130135 | 831/1512 | 54.96% | 1.086995 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130199 | 831/1512 | 54.96% | 1.087240 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.129999 | 831/1512 | 54.96% | 1.087103 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.130018 | 831/1512 | 54.96% | 1.087320 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130083 | 831/1512 | 54.96% | 1.087565 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.130418 | 816/1512 | 53.97% | 1.087877 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.130360 | 816/1512 | 53.97% | 1.088041 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130313 | 816/1512 | 53.97% | 1.088263 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.130340 | 816/1512 | 53.97% | 1.087802 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.130282 | 816/1512 | 53.97% | 1.087966 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130234 | 816/1512 | 53.97% | 1.088188 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.130262 | 816/1512 | 53.97% | 1.088058 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.130204 | 816/1512 | 53.97% | 1.088222 |
| Residual q 0.525; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130156 | 816/1512 | 53.97% | 1.088444 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130807 | 831/1512 | 54.96% | 1.086395 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 628/1116 | 56.27% | 1.131026 | 831/1512 | 54.96% | 1.086591 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131268 | 831/1512 | 54.96% | 1.086810 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131298 | 831/1512 | 54.96% | 1.086678 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 628/1116 | 56.27% | 1.131516 | 831/1512 | 54.96% | 1.086874 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131758 | 831/1512 | 54.96% | 1.087093 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.132571 | 831/1512 | 54.96% | 1.087391 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 628/1116 | 56.27% | 1.132789 | 831/1512 | 54.96% | 1.087587 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.133031 | 831/1512 | 54.96% | 1.087805 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130567 | 833/1512 | 55.09% | 1.086435 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.130678 | 833/1512 | 55.09% | 1.086577 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130816 | 833/1512 | 55.09% | 1.086782 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130524 | 833/1512 | 55.09% | 1.086536 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.130635 | 833/1512 | 55.09% | 1.086677 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130773 | 833/1512 | 55.09% | 1.086883 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130741 | 833/1512 | 55.09% | 1.086987 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.130852 | 833/1512 | 55.09% | 1.087129 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130990 | 833/1512 | 55.09% | 1.087335 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 626/1116 | 56.09% | 1.130608 | 822/1512 | 54.37% | 1.086985 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 626/1116 | 56.09% | 1.130601 | 822/1512 | 54.37% | 1.087072 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 626/1116 | 56.09% | 1.130649 | 822/1512 | 54.37% | 1.087213 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 626/1116 | 56.09% | 1.130573 | 822/1512 | 54.37% | 1.086960 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 626/1116 | 56.09% | 1.130566 | 822/1512 | 54.37% | 1.087047 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 626/1116 | 56.09% | 1.130614 | 822/1512 | 54.37% | 1.087188 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 626/1116 | 56.09% | 1.130549 | 822/1512 | 54.37% | 1.087171 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 626/1116 | 56.09% | 1.130542 | 822/1512 | 54.37% | 1.087258 |
| Residual q 0.525; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 626/1116 | 56.09% | 1.130590 | 822/1512 | 54.37% | 1.087399 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129375 | 807/1512 | 53.37% | 1.089239 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.129420 | 807/1512 | 53.37% | 1.089700 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129497 | 807/1512 | 53.37% | 1.090210 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129121 | 807/1512 | 53.37% | 1.089563 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.129165 | 807/1512 | 53.37% | 1.090025 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129243 | 807/1512 | 53.37% | 1.090534 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129158 | 807/1512 | 53.37% | 1.090083 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.129202 | 807/1512 | 53.37% | 1.090545 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129280 | 807/1512 | 53.37% | 1.091054 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 626/1116 | 56.09% | 1.129947 | 805/1512 | 53.24% | 1.089218 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 626/1116 | 56.09% | 1.129920 | 805/1512 | 53.24% | 1.089583 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 626/1116 | 56.09% | 1.129924 | 805/1512 | 53.24% | 1.090000 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 626/1116 | 56.09% | 1.129430 | 805/1512 | 53.24% | 1.089414 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 626/1116 | 56.09% | 1.129402 | 805/1512 | 53.24% | 1.089779 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 626/1116 | 56.09% | 1.129407 | 805/1512 | 53.24% | 1.090195 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 626/1116 | 56.09% | 1.129235 | 805/1512 | 53.24% | 1.089756 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 626/1116 | 56.09% | 1.129207 | 805/1512 | 53.24% | 1.090121 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 626/1116 | 56.09% | 1.129212 | 805/1512 | 53.24% | 1.090538 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130528 | 790/1512 | 52.25% | 1.089706 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.130408 | 790/1512 | 52.25% | 1.090024 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130323 | 790/1512 | 52.25% | 1.090373 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130046 | 790/1512 | 52.25% | 1.089789 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.129925 | 790/1512 | 52.25% | 1.090106 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.129841 | 790/1512 | 52.25% | 1.090456 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.129601 | 790/1512 | 52.25% | 1.090148 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.129481 | 790/1512 | 52.25% | 1.090466 |
| Residual q 0.525; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.129396 | 790/1512 | 52.25% | 1.090815 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.129420 | 807/1512 | 53.37% | 1.088979 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.129448 | 807/1512 | 53.37% | 1.089364 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.129521 | 807/1512 | 53.37% | 1.089814 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.129248 | 807/1512 | 53.37% | 1.089186 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.129277 | 807/1512 | 53.37% | 1.089571 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.129350 | 807/1512 | 53.37% | 1.090021 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.129278 | 807/1512 | 53.37% | 1.089517 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.129307 | 807/1512 | 53.37% | 1.089903 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.129380 | 807/1512 | 53.37% | 1.090352 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.129756 | 806/1512 | 53.31% | 1.089074 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.129720 | 806/1512 | 53.31% | 1.089407 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.129701 | 806/1512 | 53.31% | 1.089767 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.129379 | 806/1512 | 53.31% | 1.089111 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.129343 | 806/1512 | 53.31% | 1.089444 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.129323 | 806/1512 | 53.31% | 1.089804 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.129276 | 806/1512 | 53.31% | 1.089395 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.129239 | 806/1512 | 53.31% | 1.089728 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.129220 | 806/1512 | 53.31% | 1.090089 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130380 | 794/1512 | 52.51% | 1.089611 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 631/1116 | 56.54% | 1.130293 | 794/1512 | 52.51% | 1.089880 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130229 | 794/1512 | 52.51% | 1.090213 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.129858 | 794/1512 | 52.51% | 1.089588 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 631/1116 | 56.54% | 1.129771 | 794/1512 | 52.51% | 1.089857 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.129708 | 794/1512 | 52.51% | 1.090190 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.129446 | 794/1512 | 52.51% | 1.089884 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 631/1116 | 56.54% | 1.129360 | 794/1512 | 52.51% | 1.090153 |
| Residual q 0.525; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.129296 | 794/1512 | 52.51% | 1.090487 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.129525 | 807/1512 | 53.37% | 1.088786 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 637/1116 | 57.08% | 1.129599 | 807/1512 | 53.37% | 1.089144 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129739 | 807/1512 | 53.37% | 1.089536 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129363 | 807/1512 | 53.37% | 1.088782 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 637/1116 | 57.08% | 1.129436 | 807/1512 | 53.37% | 1.089140 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129576 | 807/1512 | 53.37% | 1.089532 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.129245 | 807/1512 | 53.37% | 1.089048 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 637/1116 | 57.08% | 1.129318 | 807/1512 | 53.37% | 1.089405 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129459 | 807/1512 | 53.37% | 1.089798 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.129759 | 808/1512 | 53.44% | 1.088952 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.129708 | 808/1512 | 53.44% | 1.089239 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.129697 | 808/1512 | 53.44% | 1.089580 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.129617 | 808/1512 | 53.44% | 1.088855 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.129566 | 808/1512 | 53.44% | 1.089142 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.129555 | 808/1512 | 53.44% | 1.089483 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.129500 | 808/1512 | 53.44% | 1.089108 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.129448 | 808/1512 | 53.44% | 1.089395 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.129437 | 808/1512 | 53.44% | 1.089736 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130420 | 797/1512 | 52.71% | 1.089457 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 633/1116 | 56.72% | 1.130338 | 797/1512 | 52.71% | 1.089680 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130269 | 797/1512 | 52.71% | 1.089962 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.129965 | 797/1512 | 52.71% | 1.089417 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 633/1116 | 56.72% | 1.129883 | 797/1512 | 52.71% | 1.089640 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.129815 | 797/1512 | 52.71% | 1.089922 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.129874 | 797/1512 | 52.71% | 1.089528 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 633/1116 | 56.72% | 1.129792 | 797/1512 | 52.71% | 1.089751 |
| Residual q 0.525; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.129724 | 797/1512 | 52.71% | 1.090033 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129917 | 807/1512 | 53.37% | 1.089529 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.129995 | 807/1512 | 53.37% | 1.090044 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130092 | 807/1512 | 53.37% | 1.090603 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129609 | 807/1512 | 53.37% | 1.090022 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.129687 | 807/1512 | 53.37% | 1.090536 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129784 | 807/1512 | 53.37% | 1.091096 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129759 | 807/1512 | 53.37% | 1.090654 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.129837 | 807/1512 | 53.37% | 1.091169 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129934 | 807/1512 | 53.37% | 1.091728 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130210 | 805/1512 | 53.24% | 1.089368 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.130214 | 805/1512 | 53.24% | 1.089814 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130244 | 805/1512 | 53.24% | 1.090278 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.129930 | 805/1512 | 53.24% | 1.089601 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.129934 | 805/1512 | 53.24% | 1.090047 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.129964 | 805/1512 | 53.24% | 1.090511 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.129695 | 805/1512 | 53.24% | 1.090165 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.129700 | 805/1512 | 53.24% | 1.090611 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.129730 | 805/1512 | 53.24% | 1.091075 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130846 | 790/1512 | 52.25% | 1.089694 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130738 | 790/1512 | 52.25% | 1.090025 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130668 | 790/1512 | 52.25% | 1.090435 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130429 | 790/1512 | 52.25% | 1.089910 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130321 | 790/1512 | 52.25% | 1.090242 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130251 | 790/1512 | 52.25% | 1.090651 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130197 | 790/1512 | 52.25% | 1.090333 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130089 | 790/1512 | 52.25% | 1.090665 |
| Residual q 0.525; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130019 | 790/1512 | 52.25% | 1.091074 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129992 | 807/1512 | 53.37% | 1.089299 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 620/1116 | 55.56% | 1.130056 | 807/1512 | 53.37% | 1.089792 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130152 | 807/1512 | 53.37% | 1.090333 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130073 | 807/1512 | 53.37% | 1.089679 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 620/1116 | 55.56% | 1.130137 | 807/1512 | 53.37% | 1.090172 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130233 | 807/1512 | 53.37% | 1.090712 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130178 | 807/1512 | 53.37% | 1.090285 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 620/1116 | 55.56% | 1.130241 | 807/1512 | 53.37% | 1.090777 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130337 | 807/1512 | 53.37% | 1.091318 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130314 | 806/1512 | 53.31% | 1.089165 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.130309 | 806/1512 | 53.31% | 1.089592 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130320 | 806/1512 | 53.31% | 1.090045 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.130083 | 806/1512 | 53.31% | 1.089342 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.130077 | 806/1512 | 53.31% | 1.089768 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130088 | 806/1512 | 53.31% | 1.090222 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.130187 | 806/1512 | 53.31% | 1.089860 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.130181 | 806/1512 | 53.31% | 1.090287 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.130192 | 806/1512 | 53.31% | 1.090740 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130798 | 794/1512 | 52.51% | 1.089571 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130730 | 794/1512 | 52.51% | 1.089874 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130698 | 794/1512 | 52.51% | 1.090254 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130343 | 794/1512 | 52.51% | 1.089729 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130276 | 794/1512 | 52.51% | 1.090033 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130244 | 794/1512 | 52.51% | 1.090413 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130067 | 794/1512 | 52.51% | 1.090089 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130000 | 794/1512 | 52.51% | 1.090392 |
| Residual q 0.525; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129967 | 794/1512 | 52.51% | 1.090773 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130385 | 806/1512 | 53.31% | 1.089038 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 620/1116 | 55.56% | 1.130484 | 806/1512 | 53.31% | 1.089501 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130608 | 806/1512 | 53.31% | 1.090019 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130504 | 806/1512 | 53.31% | 1.089298 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 620/1116 | 55.56% | 1.130603 | 806/1512 | 53.31% | 1.089761 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.130727 | 806/1512 | 53.31% | 1.090279 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130632 | 806/1512 | 53.31% | 1.089869 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 620/1116 | 55.56% | 1.130730 | 806/1512 | 53.31% | 1.090332 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.130855 | 806/1512 | 53.31% | 1.090850 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.130352 | 808/1512 | 53.44% | 1.088968 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 616/1116 | 55.20% | 1.130349 | 808/1512 | 53.44% | 1.089360 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.130363 | 808/1512 | 53.44% | 1.089802 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.130432 | 808/1512 | 53.44% | 1.089090 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 616/1116 | 55.20% | 1.130429 | 808/1512 | 53.44% | 1.089482 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.130443 | 808/1512 | 53.44% | 1.089924 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.130564 | 808/1512 | 53.44% | 1.089578 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 616/1116 | 55.20% | 1.130562 | 808/1512 | 53.44% | 1.089970 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.130576 | 808/1512 | 53.44% | 1.090412 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.130880 | 797/1512 | 52.71% | 1.089352 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 622/1116 | 55.73% | 1.130823 | 797/1512 | 52.71% | 1.089637 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130787 | 797/1512 | 52.71% | 1.089979 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.130408 | 797/1512 | 52.71% | 1.089466 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 622/1116 | 55.73% | 1.130351 | 797/1512 | 52.71% | 1.089751 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.130316 | 797/1512 | 52.71% | 1.090094 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.130390 | 797/1512 | 52.71% | 1.089716 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 622/1116 | 55.73% | 1.130333 | 797/1512 | 52.71% | 1.090001 |
| Residual q 0.525; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.130298 | 797/1512 | 52.71% | 1.090344 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.130238 | 823/1512 | 54.43% | 1.088655 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.130424 | 823/1512 | 54.43% | 1.089097 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.130697 | 823/1512 | 54.43% | 1.089586 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.130076 | 823/1512 | 54.43% | 1.088989 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.130261 | 823/1512 | 54.43% | 1.089432 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.130535 | 823/1512 | 54.43% | 1.089921 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.129931 | 823/1512 | 54.43% | 1.089593 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.130116 | 823/1512 | 54.43% | 1.090036 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.130390 | 823/1512 | 54.43% | 1.090525 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130381 | 800/1512 | 52.91% | 1.089618 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.130501 | 800/1512 | 52.91% | 1.090027 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130705 | 800/1512 | 52.91% | 1.090485 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.130303 | 800/1512 | 52.91% | 1.090042 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.130424 | 800/1512 | 52.91% | 1.090451 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130627 | 800/1512 | 52.91% | 1.090910 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.130225 | 800/1512 | 52.91% | 1.090647 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.130346 | 800/1512 | 52.91% | 1.091056 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.130550 | 800/1512 | 52.91% | 1.091515 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.130466 | 792/1512 | 52.38% | 1.089945 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.130528 | 792/1512 | 52.38% | 1.090311 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130617 | 792/1512 | 52.38% | 1.090737 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.130314 | 792/1512 | 52.38% | 1.090381 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.130376 | 792/1512 | 52.38% | 1.090747 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130465 | 792/1512 | 52.38% | 1.091174 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.130273 | 792/1512 | 52.38% | 1.090900 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.130335 | 792/1512 | 52.38% | 1.091266 |
| Residual q 0.525; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130424 | 792/1512 | 52.38% | 1.091692 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131298 | 833/1512 | 55.09% | 1.087141 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 629/1116 | 56.36% | 1.131589 | 833/1512 | 55.09% | 1.087480 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131921 | 833/1512 | 55.09% | 1.087885 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.131256 | 833/1512 | 55.09% | 1.087617 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 629/1116 | 56.36% | 1.131548 | 833/1512 | 55.09% | 1.087956 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.131880 | 833/1512 | 55.09% | 1.088362 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.131682 | 833/1512 | 55.09% | 1.088270 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 629/1116 | 56.36% | 1.131974 | 833/1512 | 55.09% | 1.088609 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.132306 | 833/1512 | 55.09% | 1.089015 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131103 | 829/1512 | 54.83% | 1.088110 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.131330 | 829/1512 | 54.83% | 1.088405 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131605 | 829/1512 | 54.83% | 1.088765 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131110 | 829/1512 | 54.83% | 1.088436 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.131337 | 829/1512 | 54.83% | 1.088732 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131612 | 829/1512 | 54.83% | 1.089091 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131117 | 829/1512 | 54.83% | 1.088879 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.131344 | 829/1512 | 54.83% | 1.089174 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131619 | 829/1512 | 54.83% | 1.089534 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.130741 | 801/1512 | 52.98% | 1.089237 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 623/1116 | 55.82% | 1.130861 | 801/1512 | 52.98% | 1.089544 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.131048 | 801/1512 | 52.98% | 1.089876 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130753 | 801/1512 | 52.98% | 1.089497 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 623/1116 | 55.82% | 1.130872 | 801/1512 | 52.98% | 1.089803 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.131059 | 801/1512 | 52.98% | 1.090135 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130764 | 801/1512 | 52.98% | 1.089897 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 623/1116 | 55.82% | 1.130883 | 801/1512 | 52.98% | 1.090204 |
| Residual q 0.525; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.131070 | 801/1512 | 52.98% | 1.090536 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131342 | 832/1512 | 55.03% | 1.086957 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 629/1116 | 56.36% | 1.131663 | 832/1512 | 55.03% | 1.087203 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.132022 | 832/1512 | 55.03% | 1.087492 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.132075 | 832/1512 | 55.03% | 1.087452 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 629/1116 | 56.36% | 1.132397 | 832/1512 | 55.03% | 1.087697 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.132756 | 832/1512 | 55.03% | 1.087986 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.133862 | 832/1512 | 55.03% | 1.088099 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 629/1116 | 56.36% | 1.134183 | 832/1512 | 55.03% | 1.088344 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.134543 | 832/1512 | 55.03% | 1.088633 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.130873 | 826/1512 | 54.63% | 1.087234 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 629/1116 | 56.36% | 1.131139 | 826/1512 | 54.63% | 1.087476 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131442 | 826/1512 | 54.63% | 1.087735 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130983 | 826/1512 | 54.63% | 1.087551 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 629/1116 | 56.36% | 1.131249 | 826/1512 | 54.63% | 1.087793 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.131552 | 826/1512 | 54.63% | 1.088053 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.131642 | 826/1512 | 54.63% | 1.088052 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 629/1116 | 56.36% | 1.131908 | 826/1512 | 54.63% | 1.088294 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.132211 | 826/1512 | 54.63% | 1.088554 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130674 | 812/1512 | 53.70% | 1.088227 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 633/1116 | 56.72% | 1.130868 | 812/1512 | 53.70% | 1.088485 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.131095 | 812/1512 | 53.70% | 1.088753 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130629 | 812/1512 | 53.70% | 1.088387 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 633/1116 | 56.72% | 1.130823 | 812/1512 | 53.70% | 1.088644 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.131050 | 812/1512 | 53.70% | 1.088913 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.130614 | 812/1512 | 53.70% | 1.088815 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 633/1116 | 56.72% | 1.130809 | 812/1512 | 53.70% | 1.089072 |
| Residual q 0.525; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.131036 | 812/1512 | 53.70% | 1.089340 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.128943 | 808/1512 | 53.44% | 1.090279 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.129096 | 808/1512 | 53.44% | 1.090832 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129269 | 808/1512 | 53.44% | 1.091418 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128717 | 808/1512 | 53.44% | 1.090698 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.128870 | 808/1512 | 53.44% | 1.091251 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129043 | 808/1512 | 53.44% | 1.091837 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128567 | 808/1512 | 53.44% | 1.091371 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.128720 | 808/1512 | 53.44% | 1.091924 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128893 | 808/1512 | 53.44% | 1.092510 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129491 | 796/1512 | 52.65% | 1.090744 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.129617 | 796/1512 | 52.65% | 1.091246 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129760 | 796/1512 | 52.65% | 1.091799 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129013 | 796/1512 | 52.65% | 1.091196 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.129139 | 796/1512 | 52.65% | 1.091698 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129282 | 796/1512 | 52.65% | 1.092251 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128809 | 796/1512 | 52.65% | 1.091829 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.128935 | 796/1512 | 52.65% | 1.092331 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129078 | 796/1512 | 52.65% | 1.092883 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.130171 | 788/1512 | 52.12% | 1.090852 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 622/1116 | 55.73% | 1.130240 | 788/1512 | 52.12% | 1.091292 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130332 | 788/1512 | 52.12% | 1.091811 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.129656 | 788/1512 | 52.12% | 1.091304 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 622/1116 | 55.73% | 1.129726 | 788/1512 | 52.12% | 1.091744 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.129818 | 788/1512 | 52.12% | 1.092263 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.129406 | 788/1512 | 52.12% | 1.091838 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 622/1116 | 55.73% | 1.129476 | 788/1512 | 52.12% | 1.092278 |
| Residual q 0.525; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.129568 | 788/1512 | 52.12% | 1.092797 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.129430 | 808/1512 | 53.44% | 1.089842 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 617/1116 | 55.29% | 1.129617 | 808/1512 | 53.44% | 1.090340 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.129883 | 808/1512 | 53.44% | 1.090888 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.129167 | 808/1512 | 53.44% | 1.090228 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 617/1116 | 55.29% | 1.129354 | 808/1512 | 53.44% | 1.090726 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.129620 | 808/1512 | 53.44% | 1.091275 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.128946 | 808/1512 | 53.44% | 1.090757 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 617/1116 | 55.29% | 1.129133 | 808/1512 | 53.44% | 1.091255 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.129399 | 808/1512 | 53.44% | 1.091804 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.129733 | 803/1512 | 53.11% | 1.090328 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.129840 | 803/1512 | 53.11% | 1.090759 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130026 | 803/1512 | 53.11% | 1.091261 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.129566 | 803/1512 | 53.11% | 1.090692 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.129674 | 803/1512 | 53.11% | 1.091123 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.129860 | 803/1512 | 53.11% | 1.091626 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.129400 | 803/1512 | 53.11% | 1.091140 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.129508 | 803/1512 | 53.11% | 1.091571 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.129693 | 803/1512 | 53.11% | 1.092074 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130111 | 788/1512 | 52.12% | 1.090745 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.130179 | 788/1512 | 52.12% | 1.091149 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130271 | 788/1512 | 52.12% | 1.091596 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129764 | 788/1512 | 52.12% | 1.091060 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.129832 | 788/1512 | 52.12% | 1.091464 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129923 | 788/1512 | 52.12% | 1.091911 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129658 | 788/1512 | 52.12% | 1.091516 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.129726 | 788/1512 | 52.12% | 1.091920 |
| Residual q 0.525; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129818 | 788/1512 | 52.12% | 1.092367 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130202 | 807/1512 | 53.37% | 1.089594 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.130424 | 807/1512 | 53.37% | 1.090026 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130700 | 807/1512 | 53.37% | 1.090493 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130058 | 807/1512 | 53.37% | 1.089843 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.130281 | 807/1512 | 53.37% | 1.090275 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130556 | 807/1512 | 53.37% | 1.090741 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129914 | 807/1512 | 53.37% | 1.090198 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.130137 | 807/1512 | 53.37% | 1.090630 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130412 | 807/1512 | 53.37% | 1.091096 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.130256 | 801/1512 | 52.98% | 1.090028 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 625/1116 | 56.00% | 1.130427 | 801/1512 | 52.98% | 1.090434 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.130658 | 801/1512 | 52.98% | 1.090874 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.130185 | 801/1512 | 52.98% | 1.090194 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 625/1116 | 56.00% | 1.130356 | 801/1512 | 52.98% | 1.090600 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.130588 | 801/1512 | 52.98% | 1.091040 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.130115 | 801/1512 | 52.98% | 1.090544 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 625/1116 | 56.00% | 1.130286 | 801/1512 | 52.98% | 1.090950 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.130517 | 801/1512 | 52.98% | 1.091390 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130090 | 786/1512 | 51.98% | 1.090643 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130141 | 786/1512 | 51.98% | 1.091032 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130261 | 786/1512 | 51.98% | 1.091444 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130031 | 786/1512 | 51.98% | 1.090820 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130082 | 786/1512 | 51.98% | 1.091210 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130202 | 786/1512 | 51.98% | 1.091622 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129972 | 786/1512 | 51.98% | 1.091259 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130023 | 786/1512 | 51.98% | 1.091648 |
| Residual q 0.525; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130143 | 786/1512 | 51.98% | 1.092060 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129289 | 808/1512 | 53.44% | 1.090611 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.129475 | 808/1512 | 53.44% | 1.091210 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129680 | 808/1512 | 53.44% | 1.091837 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129124 | 808/1512 | 53.44% | 1.091258 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.129311 | 808/1512 | 53.44% | 1.091857 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129516 | 808/1512 | 53.44% | 1.092484 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.129191 | 808/1512 | 53.44% | 1.092040 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.129377 | 808/1512 | 53.44% | 1.092639 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129583 | 808/1512 | 53.44% | 1.093265 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129435 | 796/1512 | 52.65% | 1.090998 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.129583 | 796/1512 | 52.65% | 1.091538 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129752 | 796/1512 | 52.65% | 1.092139 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128867 | 796/1512 | 52.65% | 1.091579 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.129014 | 796/1512 | 52.65% | 1.092119 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129183 | 796/1512 | 52.65% | 1.092719 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128715 | 796/1512 | 52.65% | 1.092320 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.128862 | 796/1512 | 52.65% | 1.092860 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129031 | 796/1512 | 52.65% | 1.093461 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130112 | 788/1512 | 52.12% | 1.090998 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.130206 | 788/1512 | 52.12% | 1.091520 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130309 | 788/1512 | 52.12% | 1.092070 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129592 | 788/1512 | 52.12% | 1.091465 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.129686 | 788/1512 | 52.12% | 1.091987 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129789 | 788/1512 | 52.12% | 1.092537 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129210 | 788/1512 | 52.12% | 1.092181 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.129305 | 788/1512 | 52.12% | 1.092703 |
| Residual q 0.525; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129407 | 788/1512 | 52.12% | 1.093253 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129442 | 808/1512 | 53.44% | 1.090291 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.129642 | 808/1512 | 53.44% | 1.090876 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129897 | 808/1512 | 53.44% | 1.091484 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129323 | 808/1512 | 53.44% | 1.090921 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.129522 | 808/1512 | 53.44% | 1.091506 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129778 | 808/1512 | 53.44% | 1.092114 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.129399 | 808/1512 | 53.44% | 1.091647 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.129598 | 808/1512 | 53.44% | 1.092232 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129853 | 808/1512 | 53.44% | 1.092840 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129448 | 803/1512 | 53.11% | 1.090630 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.129602 | 803/1512 | 53.11% | 1.091151 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129779 | 803/1512 | 53.11% | 1.091722 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129139 | 803/1512 | 53.11% | 1.091117 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.129293 | 803/1512 | 53.11% | 1.091638 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129470 | 803/1512 | 53.11% | 1.092209 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128940 | 803/1512 | 53.11% | 1.091811 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.129095 | 803/1512 | 53.11% | 1.092333 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129272 | 803/1512 | 53.11% | 1.092904 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130186 | 788/1512 | 52.12% | 1.090850 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.130281 | 788/1512 | 52.12% | 1.091350 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.130395 | 788/1512 | 52.12% | 1.091885 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129673 | 788/1512 | 52.12% | 1.091264 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.129768 | 788/1512 | 52.12% | 1.091765 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129883 | 788/1512 | 52.12% | 1.092299 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129484 | 788/1512 | 52.12% | 1.091944 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.129579 | 788/1512 | 52.12% | 1.092444 |
| Residual q 0.525; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129694 | 788/1512 | 52.12% | 1.092979 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129922 | 807/1512 | 53.37% | 1.090028 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.130149 | 807/1512 | 53.37% | 1.090594 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.130450 | 807/1512 | 53.37% | 1.091188 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129782 | 807/1512 | 53.37% | 1.090556 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.130008 | 807/1512 | 53.37% | 1.091122 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.130310 | 807/1512 | 53.37% | 1.091717 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.129824 | 807/1512 | 53.37% | 1.091233 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.130051 | 807/1512 | 53.37% | 1.091799 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.130352 | 807/1512 | 53.37% | 1.092394 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.129818 | 801/1512 | 52.98% | 1.090280 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 617/1116 | 55.29% | 1.129977 | 801/1512 | 52.98% | 1.090785 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130220 | 801/1512 | 52.98% | 1.091334 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.129597 | 801/1512 | 52.98% | 1.090646 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 617/1116 | 55.29% | 1.129756 | 801/1512 | 52.98% | 1.091151 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130000 | 801/1512 | 52.98% | 1.091700 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.129390 | 801/1512 | 52.98% | 1.091291 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 617/1116 | 55.29% | 1.129549 | 801/1512 | 52.98% | 1.091796 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.129792 | 801/1512 | 52.98% | 1.092346 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.130259 | 786/1512 | 51.98% | 1.090712 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 617/1116 | 55.29% | 1.130350 | 786/1512 | 51.98% | 1.091189 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.130476 | 786/1512 | 51.98% | 1.091706 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.130033 | 786/1512 | 51.98% | 1.091073 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 617/1116 | 55.29% | 1.130124 | 786/1512 | 51.98% | 1.091550 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.130250 | 786/1512 | 51.98% | 1.092067 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.129888 | 786/1512 | 51.98% | 1.091717 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 617/1116 | 55.29% | 1.129978 | 786/1512 | 51.98% | 1.092194 |
| Residual q 0.525; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.130105 | 786/1512 | 51.98% | 1.092711 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130225 | 801/1512 | 52.98% | 1.091186 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.130393 | 801/1512 | 52.98% | 1.091898 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130575 | 801/1512 | 52.98% | 1.092648 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130578 | 801/1512 | 52.98% | 1.091820 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.130745 | 801/1512 | 52.98% | 1.092532 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130927 | 801/1512 | 52.98% | 1.093282 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.131731 | 801/1512 | 52.98% | 1.092562 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.131898 | 801/1512 | 52.98% | 1.093274 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132080 | 801/1512 | 52.98% | 1.094024 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130631 | 797/1512 | 52.71% | 1.090426 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.130612 | 797/1512 | 52.71% | 1.090985 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130638 | 797/1512 | 52.71% | 1.091581 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130510 | 797/1512 | 52.71% | 1.090851 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.130491 | 797/1512 | 52.71% | 1.091409 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130517 | 797/1512 | 52.71% | 1.092006 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130594 | 797/1512 | 52.71% | 1.091503 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.130574 | 797/1512 | 52.71% | 1.092061 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130600 | 797/1512 | 52.71% | 1.092658 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.131074 | 783/1512 | 51.79% | 1.089637 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 633/1116 | 56.72% | 1.130985 | 783/1512 | 51.79% | 1.089985 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130924 | 783/1512 | 51.79% | 1.090421 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.131043 | 783/1512 | 51.79% | 1.089969 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 633/1116 | 56.72% | 1.130954 | 783/1512 | 51.79% | 1.090316 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130893 | 783/1512 | 51.79% | 1.090752 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.131013 | 783/1512 | 51.79% | 1.090356 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 633/1116 | 56.72% | 1.130924 | 783/1512 | 51.79% | 1.090704 |
| Residual q 0.55; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.130863 | 783/1512 | 51.79% | 1.091140 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131833 | 802/1512 | 53.04% | 1.090466 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 635/1116 | 56.90% | 1.131999 | 802/1512 | 53.04% | 1.091084 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.132210 | 802/1512 | 53.04% | 1.091758 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.133731 | 802/1512 | 53.04% | 1.090870 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 635/1116 | 56.90% | 1.133897 | 802/1512 | 53.04% | 1.091488 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.134108 | 802/1512 | 53.04% | 1.092161 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.136272 | 802/1512 | 53.04% | 1.091478 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 635/1116 | 56.90% | 1.136439 | 802/1512 | 53.04% | 1.092096 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.136649 | 802/1512 | 53.04% | 1.092769 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131240 | 797/1512 | 52.71% | 1.089896 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.131279 | 797/1512 | 52.71% | 1.090360 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131353 | 797/1512 | 52.71% | 1.090899 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131832 | 797/1512 | 52.71% | 1.090258 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.131871 | 797/1512 | 52.71% | 1.090723 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131945 | 797/1512 | 52.71% | 1.091262 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.133305 | 797/1512 | 52.71% | 1.090722 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.133345 | 797/1512 | 52.71% | 1.091187 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.133418 | 797/1512 | 52.71% | 1.091726 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 641/1116 | 57.44% | 1.131626 | 783/1512 | 51.79% | 1.089399 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 641/1116 | 57.44% | 1.131550 | 783/1512 | 51.79% | 1.089710 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 641/1116 | 57.44% | 1.131499 | 783/1512 | 51.79% | 1.090062 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 641/1116 | 57.44% | 1.131749 | 783/1512 | 51.79% | 1.089594 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 641/1116 | 57.44% | 1.131673 | 783/1512 | 51.79% | 1.089905 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 641/1116 | 57.44% | 1.131622 | 783/1512 | 51.79% | 1.090256 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 641/1116 | 57.44% | 1.131927 | 783/1512 | 51.79% | 1.089924 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 641/1116 | 57.44% | 1.131851 | 783/1512 | 51.79% | 1.090235 |
| Residual q 0.55; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 641/1116 | 57.44% | 1.131800 | 783/1512 | 51.79% | 1.090587 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.133906 | 806/1512 | 53.31% | 1.089822 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.134163 | 806/1512 | 53.31% | 1.090335 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.134513 | 806/1512 | 53.31% | 1.090934 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.137001 | 806/1512 | 53.31% | 1.090131 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.137258 | 806/1512 | 53.31% | 1.090643 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.137608 | 806/1512 | 53.31% | 1.091243 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.140156 | 806/1512 | 53.31% | 1.090538 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.140412 | 806/1512 | 53.31% | 1.091050 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.140763 | 806/1512 | 53.31% | 1.091650 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.132152 | 800/1512 | 52.91% | 1.089553 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 633/1116 | 56.72% | 1.132227 | 800/1512 | 52.91% | 1.089957 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.132316 | 800/1512 | 52.91% | 1.090401 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.133945 | 800/1512 | 52.91% | 1.089775 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 633/1116 | 56.72% | 1.134020 | 800/1512 | 52.91% | 1.090179 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.134109 | 800/1512 | 52.91% | 1.090622 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.136577 | 800/1512 | 52.91% | 1.090109 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 633/1116 | 56.72% | 1.136652 | 800/1512 | 52.91% | 1.090513 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.136740 | 800/1512 | 52.91% | 1.090957 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131742 | 786/1512 | 51.98% | 1.089206 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 639/1116 | 57.26% | 1.131676 | 786/1512 | 51.98% | 1.089456 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131681 | 786/1512 | 51.98% | 1.089774 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.132181 | 786/1512 | 51.98% | 1.089331 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 639/1116 | 57.26% | 1.132116 | 786/1512 | 51.98% | 1.089581 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.132120 | 786/1512 | 51.98% | 1.089899 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.133211 | 786/1512 | 51.98% | 1.089571 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 639/1116 | 57.26% | 1.133146 | 786/1512 | 51.98% | 1.089822 |
| Residual q 0.55; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.133150 | 786/1512 | 51.98% | 1.090140 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.128860 | 801/1512 | 52.98% | 1.091930 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.128985 | 801/1512 | 52.98% | 1.092720 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129158 | 801/1512 | 52.98% | 1.093556 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128665 | 801/1512 | 52.98% | 1.092678 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.128791 | 801/1512 | 52.98% | 1.093468 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.128963 | 801/1512 | 52.98% | 1.094304 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128593 | 801/1512 | 52.98% | 1.093724 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.128719 | 801/1512 | 52.98% | 1.094515 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128891 | 801/1512 | 52.98% | 1.095350 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129606 | 797/1512 | 52.71% | 1.090888 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.129568 | 797/1512 | 52.71% | 1.091499 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.129541 | 797/1512 | 52.71% | 1.092156 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129437 | 797/1512 | 52.71% | 1.091515 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.129399 | 797/1512 | 52.71% | 1.092125 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129372 | 797/1512 | 52.71% | 1.092783 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129401 | 797/1512 | 52.71% | 1.092231 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.129362 | 797/1512 | 52.71% | 1.092841 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129335 | 797/1512 | 52.71% | 1.093499 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.130912 | 783/1512 | 51.79% | 1.089870 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.130794 | 783/1512 | 51.79% | 1.090310 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130699 | 783/1512 | 51.79% | 1.090812 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.130522 | 783/1512 | 51.79% | 1.090252 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.130404 | 783/1512 | 51.79% | 1.090692 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130309 | 783/1512 | 51.79% | 1.091194 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.130379 | 783/1512 | 51.79% | 1.090827 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.130260 | 783/1512 | 51.79% | 1.091267 |
| Residual q 0.55; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.130166 | 783/1512 | 51.79% | 1.091769 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129167 | 801/1512 | 52.98% | 1.091368 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.129329 | 801/1512 | 52.98% | 1.092096 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129520 | 801/1512 | 52.98% | 1.092870 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.128983 | 801/1512 | 52.98% | 1.092087 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.129146 | 801/1512 | 52.98% | 1.092815 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129337 | 801/1512 | 52.98% | 1.093589 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.128820 | 801/1512 | 52.98% | 1.092990 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.128983 | 801/1512 | 52.98% | 1.093718 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129174 | 801/1512 | 52.98% | 1.094492 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129745 | 797/1512 | 52.71% | 1.090508 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.129706 | 797/1512 | 52.71% | 1.091072 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.129747 | 797/1512 | 52.71% | 1.091692 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129629 | 797/1512 | 52.71% | 1.091040 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.129590 | 797/1512 | 52.71% | 1.091605 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129631 | 797/1512 | 52.71% | 1.092224 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129534 | 797/1512 | 52.71% | 1.091730 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.129495 | 797/1512 | 52.71% | 1.092295 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129536 | 797/1512 | 52.71% | 1.092915 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130905 | 783/1512 | 51.79% | 1.089611 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 631/1116 | 56.54% | 1.130792 | 783/1512 | 51.79% | 1.089987 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.130696 | 783/1512 | 51.79% | 1.090455 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.130486 | 783/1512 | 51.79% | 1.089985 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 631/1116 | 56.54% | 1.130373 | 783/1512 | 51.79% | 1.090360 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.130277 | 783/1512 | 51.79% | 1.090829 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.130463 | 783/1512 | 51.79% | 1.090472 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 631/1116 | 56.54% | 1.130350 | 783/1512 | 51.79% | 1.090847 |
| Residual q 0.55; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.130254 | 783/1512 | 51.79% | 1.091316 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129610 | 801/1512 | 52.98% | 1.090865 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.129792 | 801/1512 | 52.98% | 1.091555 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130010 | 801/1512 | 52.98% | 1.092273 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129394 | 801/1512 | 52.98% | 1.091515 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.129576 | 801/1512 | 52.98% | 1.092205 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129794 | 801/1512 | 52.98% | 1.092924 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129245 | 801/1512 | 52.98% | 1.092274 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.129428 | 801/1512 | 52.98% | 1.092964 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129645 | 801/1512 | 52.98% | 1.093683 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.129993 | 797/1512 | 52.71% | 1.090142 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 623/1116 | 55.82% | 1.130038 | 797/1512 | 52.71% | 1.090674 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130120 | 797/1512 | 52.71% | 1.091255 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.129844 | 797/1512 | 52.71% | 1.090580 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 623/1116 | 55.82% | 1.129888 | 797/1512 | 52.71% | 1.091113 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.129970 | 797/1512 | 52.71% | 1.091694 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.129769 | 797/1512 | 52.71% | 1.091246 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 623/1116 | 55.82% | 1.129813 | 797/1512 | 52.71% | 1.091779 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.129895 | 797/1512 | 52.71% | 1.092360 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130924 | 783/1512 | 51.79% | 1.089387 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 633/1116 | 56.72% | 1.130809 | 783/1512 | 51.79% | 1.089727 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130707 | 783/1512 | 51.79% | 1.090143 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130601 | 783/1512 | 51.79% | 1.089730 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 633/1116 | 56.72% | 1.130485 | 783/1512 | 51.79% | 1.090070 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130384 | 783/1512 | 51.79% | 1.090486 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.130648 | 783/1512 | 51.79% | 1.090129 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 633/1116 | 56.72% | 1.130532 | 783/1512 | 51.79% | 1.090469 |
| Residual q 0.55; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.130431 | 783/1512 | 51.79% | 1.090885 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.128672 | 801/1512 | 52.98% | 1.092612 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.128733 | 801/1512 | 52.98% | 1.093444 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.128848 | 801/1512 | 52.98% | 1.094354 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128437 | 801/1512 | 52.98% | 1.093373 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.128498 | 801/1512 | 52.98% | 1.094205 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.128613 | 801/1512 | 52.98% | 1.095115 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128326 | 801/1512 | 52.98% | 1.094432 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.128386 | 801/1512 | 52.98% | 1.095264 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128501 | 801/1512 | 52.98% | 1.096174 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129590 | 797/1512 | 52.71% | 1.091443 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.129560 | 797/1512 | 52.71% | 1.092094 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129537 | 797/1512 | 52.71% | 1.092804 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.129178 | 797/1512 | 52.71% | 1.092080 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.129148 | 797/1512 | 52.71% | 1.092731 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.129125 | 797/1512 | 52.71% | 1.093441 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.129120 | 797/1512 | 52.71% | 1.092807 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.129090 | 797/1512 | 52.71% | 1.093458 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.129067 | 797/1512 | 52.71% | 1.094167 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.131033 | 783/1512 | 51.79% | 1.090306 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 623/1116 | 55.82% | 1.130904 | 783/1512 | 51.79% | 1.090788 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130818 | 783/1512 | 51.79% | 1.091321 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130664 | 783/1512 | 51.79% | 1.090696 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 623/1116 | 55.82% | 1.130535 | 783/1512 | 51.79% | 1.091179 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.130449 | 783/1512 | 51.79% | 1.091712 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130352 | 783/1512 | 51.79% | 1.091280 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 623/1116 | 55.82% | 1.130224 | 783/1512 | 51.79% | 1.091762 |
| Residual q 0.55; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.130138 | 783/1512 | 51.79% | 1.092296 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.128732 | 801/1512 | 52.98% | 1.092368 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.128802 | 801/1512 | 52.98% | 1.093178 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.128917 | 801/1512 | 52.98% | 1.094055 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128489 | 801/1512 | 52.98% | 1.093106 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.128559 | 801/1512 | 52.98% | 1.093916 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.128674 | 801/1512 | 52.98% | 1.094793 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128265 | 801/1512 | 52.98% | 1.094027 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.128335 | 801/1512 | 52.98% | 1.094837 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128450 | 801/1512 | 52.98% | 1.095714 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129634 | 797/1512 | 52.71% | 1.091325 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.129605 | 797/1512 | 52.71% | 1.091958 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.129584 | 797/1512 | 52.71% | 1.092652 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129275 | 797/1512 | 52.71% | 1.091874 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.129246 | 797/1512 | 52.71% | 1.092507 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129225 | 797/1512 | 52.71% | 1.093200 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129127 | 797/1512 | 52.71% | 1.092580 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.129098 | 797/1512 | 52.71% | 1.093213 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129077 | 797/1512 | 52.71% | 1.093906 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131074 | 783/1512 | 51.79% | 1.090251 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.130961 | 783/1512 | 51.79% | 1.090691 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.130874 | 783/1512 | 51.79% | 1.091219 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130687 | 783/1512 | 51.79% | 1.090638 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.130575 | 783/1512 | 51.79% | 1.091077 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.130487 | 783/1512 | 51.79% | 1.091605 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.130351 | 783/1512 | 51.79% | 1.091138 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130239 | 783/1512 | 51.79% | 1.091578 |
| Residual q 0.55; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130151 | 783/1512 | 51.79% | 1.092105 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.128912 | 801/1512 | 52.98% | 1.092168 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 618/1116 | 55.38% | 1.129006 | 801/1512 | 52.98% | 1.092965 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129160 | 801/1512 | 52.98% | 1.093821 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128616 | 801/1512 | 52.98% | 1.092843 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 618/1116 | 55.38% | 1.128710 | 801/1512 | 52.98% | 1.093641 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.128864 | 801/1512 | 52.98% | 1.094496 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128387 | 801/1512 | 52.98% | 1.093627 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 618/1116 | 55.38% | 1.128481 | 801/1512 | 52.98% | 1.094425 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128635 | 801/1512 | 52.98% | 1.095280 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.129743 | 797/1512 | 52.71% | 1.091211 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 620/1116 | 55.56% | 1.129715 | 797/1512 | 52.71% | 1.091832 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.129696 | 797/1512 | 52.71% | 1.092508 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.129398 | 797/1512 | 52.71% | 1.091671 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 620/1116 | 55.56% | 1.129371 | 797/1512 | 52.71% | 1.092292 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.129351 | 797/1512 | 52.71% | 1.092968 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.129254 | 797/1512 | 52.71% | 1.092358 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 620/1116 | 55.56% | 1.129226 | 797/1512 | 52.71% | 1.092979 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.129206 | 797/1512 | 52.71% | 1.093655 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131171 | 783/1512 | 51.79% | 1.090227 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.131065 | 783/1512 | 51.79% | 1.090644 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.130975 | 783/1512 | 51.79% | 1.091138 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.130739 | 783/1512 | 51.79% | 1.090588 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.130633 | 783/1512 | 51.79% | 1.091004 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.130544 | 783/1512 | 51.79% | 1.091498 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.130479 | 783/1512 | 51.79% | 1.091004 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.130374 | 783/1512 | 51.79% | 1.091420 |
| Residual q 0.55; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.130284 | 783/1512 | 51.79% | 1.091914 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130188 | 793/1512 | 52.45% | 1.092847 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.130448 | 793/1512 | 52.45% | 1.093664 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130750 | 793/1512 | 52.45% | 1.094532 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130596 | 793/1512 | 52.45% | 1.093678 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.130856 | 793/1512 | 52.45% | 1.094495 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131158 | 793/1512 | 52.45% | 1.095364 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132154 | 793/1512 | 52.45% | 1.094754 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.132415 | 793/1512 | 52.45% | 1.095571 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132717 | 793/1512 | 52.45% | 1.096440 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130131 | 788/1512 | 52.12% | 1.091917 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.130288 | 788/1512 | 52.12% | 1.092611 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130471 | 788/1512 | 52.12% | 1.093367 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129935 | 788/1512 | 52.12% | 1.092571 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.130092 | 788/1512 | 52.12% | 1.093264 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130275 | 788/1512 | 52.12% | 1.094020 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130230 | 788/1512 | 52.12% | 1.093341 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.130387 | 788/1512 | 52.12% | 1.094035 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130570 | 788/1512 | 52.12% | 1.094791 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.130439 | 787/1512 | 52.05% | 1.091071 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 627/1116 | 56.18% | 1.130505 | 787/1512 | 52.05% | 1.091676 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.130601 | 787/1512 | 52.05% | 1.092294 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130325 | 787/1512 | 52.05% | 1.091519 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 627/1116 | 56.18% | 1.130391 | 787/1512 | 52.05% | 1.092124 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.130487 | 787/1512 | 52.05% | 1.092742 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.130211 | 787/1512 | 52.05% | 1.092188 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 627/1116 | 56.18% | 1.130277 | 787/1512 | 52.05% | 1.092793 |
| Residual q 0.55; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.130373 | 787/1512 | 52.05% | 1.093412 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.131710 | 793/1512 | 52.45% | 1.092008 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 630/1116 | 56.45% | 1.132033 | 793/1512 | 52.45% | 1.092745 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.132366 | 793/1512 | 52.45% | 1.093539 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.133750 | 793/1512 | 52.45% | 1.092654 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 630/1116 | 56.45% | 1.134073 | 793/1512 | 52.45% | 1.093391 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.134406 | 793/1512 | 52.45% | 1.094185 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.136340 | 793/1512 | 52.45% | 1.093474 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 630/1116 | 56.45% | 1.136663 | 793/1512 | 52.45% | 1.094212 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.136996 | 793/1512 | 52.45% | 1.095006 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.130733 | 788/1512 | 52.12% | 1.091293 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 631/1116 | 56.54% | 1.130887 | 788/1512 | 52.12% | 1.091923 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.131103 | 788/1512 | 52.12% | 1.092602 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.131377 | 788/1512 | 52.12% | 1.091752 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 631/1116 | 56.54% | 1.131531 | 788/1512 | 52.12% | 1.092382 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.131747 | 788/1512 | 52.12% | 1.093061 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.133106 | 788/1512 | 52.12% | 1.092466 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 631/1116 | 56.54% | 1.133260 | 788/1512 | 52.12% | 1.093097 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.133476 | 788/1512 | 52.12% | 1.093775 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.130599 | 787/1512 | 52.05% | 1.090640 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 632/1116 | 56.63% | 1.130669 | 787/1512 | 52.05% | 1.091155 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.130761 | 787/1512 | 52.05% | 1.091726 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.130528 | 787/1512 | 52.05% | 1.091063 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 632/1116 | 56.63% | 1.130598 | 787/1512 | 52.05% | 1.091578 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130690 | 787/1512 | 52.05% | 1.092149 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.130888 | 787/1512 | 52.05% | 1.091550 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 632/1116 | 56.63% | 1.130959 | 787/1512 | 52.05% | 1.092065 |
| Residual q 0.55; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.131051 | 787/1512 | 52.05% | 1.092636 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.133798 | 794/1512 | 52.51% | 1.091297 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 638/1116 | 57.17% | 1.134198 | 794/1512 | 52.51% | 1.091956 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.134619 | 794/1512 | 52.51% | 1.092672 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.136749 | 794/1512 | 52.51% | 1.091745 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 638/1116 | 57.17% | 1.137148 | 794/1512 | 52.51% | 1.092405 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.137570 | 794/1512 | 52.51% | 1.093121 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.140015 | 794/1512 | 52.51% | 1.092465 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 638/1116 | 57.17% | 1.140415 | 794/1512 | 52.51% | 1.093124 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.140836 | 794/1512 | 52.51% | 1.093841 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131508 | 788/1512 | 52.12% | 1.090780 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.131727 | 788/1512 | 52.12% | 1.091302 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131977 | 788/1512 | 52.12% | 1.091897 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.133569 | 788/1512 | 52.12% | 1.091208 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.133787 | 788/1512 | 52.12% | 1.091730 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.134037 | 788/1512 | 52.12% | 1.092325 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.136120 | 788/1512 | 52.12% | 1.091700 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.136338 | 788/1512 | 52.12% | 1.092221 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.136588 | 788/1512 | 52.12% | 1.092817 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130659 | 787/1512 | 52.05% | 1.090372 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 638/1116 | 57.17% | 1.130741 | 787/1512 | 52.05% | 1.090831 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130863 | 787/1512 | 52.05% | 1.091320 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131205 | 787/1512 | 52.05% | 1.090659 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 638/1116 | 57.17% | 1.131287 | 787/1512 | 52.05% | 1.091118 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131409 | 787/1512 | 52.05% | 1.091606 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.132721 | 787/1512 | 52.05% | 1.091060 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 638/1116 | 57.17% | 1.132803 | 787/1512 | 52.05% | 1.091520 |
| Residual q 0.55; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.132925 | 787/1512 | 52.05% | 1.092008 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.128856 | 793/1512 | 52.45% | 1.093675 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 617/1116 | 55.29% | 1.129092 | 793/1512 | 52.45% | 1.094569 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.129356 | 793/1512 | 52.45% | 1.095518 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.128480 | 793/1512 | 52.45% | 1.094634 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 617/1116 | 55.29% | 1.128716 | 793/1512 | 52.45% | 1.095527 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.128980 | 793/1512 | 52.45% | 1.096477 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.128223 | 793/1512 | 52.45% | 1.095961 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 617/1116 | 55.29% | 1.128459 | 793/1512 | 52.45% | 1.096854 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.128723 | 793/1512 | 52.45% | 1.097804 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.129076 | 788/1512 | 52.12% | 1.092447 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 616/1116 | 55.20% | 1.129194 | 788/1512 | 52.12% | 1.093204 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.129360 | 788/1512 | 52.12% | 1.094021 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.128764 | 788/1512 | 52.12% | 1.093280 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 616/1116 | 55.20% | 1.128883 | 788/1512 | 52.12% | 1.094038 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.129049 | 788/1512 | 52.12% | 1.094855 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.128455 | 788/1512 | 52.12% | 1.094268 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 616/1116 | 55.20% | 1.128574 | 788/1512 | 52.12% | 1.095026 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.128740 | 788/1512 | 52.12% | 1.095843 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129977 | 787/1512 | 52.05% | 1.091447 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129995 | 787/1512 | 52.05% | 1.092082 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130048 | 787/1512 | 52.05% | 1.092762 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129474 | 787/1512 | 52.05% | 1.092030 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129493 | 787/1512 | 52.05% | 1.092666 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129546 | 787/1512 | 52.05% | 1.093345 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129234 | 787/1512 | 52.05% | 1.092780 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129252 | 787/1512 | 52.05% | 1.093416 |
| Residual q 0.55; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129306 | 787/1512 | 52.05% | 1.094095 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.129340 | 793/1512 | 52.45% | 1.093081 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.129594 | 793/1512 | 52.45% | 1.093921 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.129888 | 793/1512 | 52.45% | 1.094815 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.128981 | 793/1512 | 52.45% | 1.093957 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.129235 | 793/1512 | 52.45% | 1.094797 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.129530 | 793/1512 | 52.45% | 1.095691 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.128738 | 793/1512 | 52.45% | 1.095191 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.128992 | 793/1512 | 52.45% | 1.096032 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.129286 | 793/1512 | 52.45% | 1.096926 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129449 | 788/1512 | 52.12% | 1.092014 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.129593 | 788/1512 | 52.12% | 1.092737 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129787 | 788/1512 | 52.12% | 1.093504 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129196 | 788/1512 | 52.12% | 1.092775 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.129341 | 788/1512 | 52.12% | 1.093497 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129535 | 788/1512 | 52.12% | 1.094265 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.128944 | 788/1512 | 52.12% | 1.093641 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.129088 | 788/1512 | 52.12% | 1.094364 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129282 | 788/1512 | 52.12% | 1.095131 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130136 | 787/1512 | 52.05% | 1.091126 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130187 | 787/1512 | 52.05% | 1.091737 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130251 | 787/1512 | 52.05% | 1.092376 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129815 | 787/1512 | 52.05% | 1.091633 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129866 | 787/1512 | 52.05% | 1.092244 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129930 | 787/1512 | 52.05% | 1.092883 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129624 | 787/1512 | 52.05% | 1.092363 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129676 | 787/1512 | 52.05% | 1.092973 |
| Residual q 0.55; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129740 | 787/1512 | 52.05% | 1.093613 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129898 | 793/1512 | 52.45% | 1.092510 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.130192 | 793/1512 | 52.45% | 1.093292 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130489 | 793/1512 | 52.45% | 1.094126 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129607 | 793/1512 | 52.45% | 1.093357 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.129902 | 793/1512 | 52.45% | 1.094140 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130198 | 793/1512 | 52.45% | 1.094973 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129531 | 793/1512 | 52.45% | 1.094446 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.129825 | 793/1512 | 52.45% | 1.095229 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130122 | 793/1512 | 52.45% | 1.096062 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.129912 | 788/1512 | 52.12% | 1.091611 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 622/1116 | 55.73% | 1.130078 | 788/1512 | 52.12% | 1.092298 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.130287 | 788/1512 | 52.12% | 1.093028 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.129718 | 788/1512 | 52.12% | 1.092278 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 622/1116 | 55.73% | 1.129884 | 788/1512 | 52.12% | 1.092965 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.130092 | 788/1512 | 52.12% | 1.093695 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.129523 | 788/1512 | 52.12% | 1.093062 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 622/1116 | 55.73% | 1.129689 | 788/1512 | 52.12% | 1.093749 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.129898 | 788/1512 | 52.12% | 1.094479 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130325 | 787/1512 | 52.05% | 1.090818 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130394 | 787/1512 | 52.05% | 1.091398 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130481 | 787/1512 | 52.05% | 1.092008 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130180 | 787/1512 | 52.05% | 1.091277 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130248 | 787/1512 | 52.05% | 1.091857 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130336 | 787/1512 | 52.05% | 1.092467 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130034 | 787/1512 | 52.05% | 1.091958 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130103 | 787/1512 | 52.05% | 1.092538 |
| Residual q 0.55; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130190 | 787/1512 | 52.05% | 1.093148 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.128516 | 793/1512 | 52.45% | 1.094361 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 617/1116 | 55.29% | 1.128736 | 793/1512 | 52.45% | 1.095336 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.129001 | 793/1512 | 52.45% | 1.096399 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.128100 | 793/1512 | 52.45% | 1.095333 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 617/1116 | 55.29% | 1.128320 | 793/1512 | 52.45% | 1.096308 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.128585 | 793/1512 | 52.45% | 1.097371 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.127848 | 793/1512 | 52.45% | 1.096676 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 617/1116 | 55.29% | 1.128068 | 793/1512 | 52.45% | 1.097651 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.128333 | 793/1512 | 52.45% | 1.098715 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.128910 | 788/1512 | 52.12% | 1.093016 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 616/1116 | 55.20% | 1.128960 | 788/1512 | 52.12% | 1.093835 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.129071 | 788/1512 | 52.12% | 1.094698 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.128541 | 788/1512 | 52.12% | 1.093860 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 616/1116 | 55.20% | 1.128591 | 788/1512 | 52.12% | 1.094679 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.128702 | 788/1512 | 52.12% | 1.095542 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.128198 | 788/1512 | 52.12% | 1.094859 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 616/1116 | 55.20% | 1.128248 | 788/1512 | 52.12% | 1.095678 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.128358 | 788/1512 | 52.12% | 1.096540 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129994 | 787/1512 | 52.05% | 1.091907 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.129988 | 787/1512 | 52.05% | 1.092584 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129984 | 787/1512 | 52.05% | 1.093306 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129337 | 787/1512 | 52.05% | 1.092499 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.129331 | 787/1512 | 52.05% | 1.093176 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129327 | 787/1512 | 52.05% | 1.093898 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129064 | 787/1512 | 52.05% | 1.093257 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.129057 | 787/1512 | 52.05% | 1.093935 |
| Residual q 0.55; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129054 | 787/1512 | 52.05% | 1.094656 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 616/1116 | 55.20% | 1.128796 | 793/1512 | 52.45% | 1.094105 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 616/1116 | 55.20% | 1.129048 | 793/1512 | 52.45% | 1.095042 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 616/1116 | 55.20% | 1.129311 | 793/1512 | 52.45% | 1.096075 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 616/1116 | 55.20% | 1.128377 | 793/1512 | 52.45% | 1.095000 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 616/1116 | 55.20% | 1.128629 | 793/1512 | 52.45% | 1.095937 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 616/1116 | 55.20% | 1.128892 | 793/1512 | 52.45% | 1.096970 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 616/1116 | 55.20% | 1.128100 | 793/1512 | 52.45% | 1.096260 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 616/1116 | 55.20% | 1.128352 | 793/1512 | 52.45% | 1.097197 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 616/1116 | 55.20% | 1.128615 | 793/1512 | 52.45% | 1.098230 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.129076 | 788/1512 | 52.12% | 1.092859 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 618/1116 | 55.38% | 1.129154 | 788/1512 | 52.12% | 1.093658 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.129302 | 788/1512 | 52.12% | 1.094498 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.128772 | 788/1512 | 52.12% | 1.093636 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 618/1116 | 55.38% | 1.128851 | 788/1512 | 52.12% | 1.094434 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.128998 | 788/1512 | 52.12% | 1.095274 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.128469 | 788/1512 | 52.12% | 1.094518 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 618/1116 | 55.38% | 1.128547 | 788/1512 | 52.12% | 1.095317 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.128695 | 788/1512 | 52.12% | 1.096157 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130117 | 787/1512 | 52.05% | 1.091810 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130111 | 787/1512 | 52.05% | 1.092471 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130114 | 787/1512 | 52.05% | 1.093177 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129500 | 787/1512 | 52.05% | 1.092329 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129494 | 787/1512 | 52.05% | 1.092990 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129497 | 787/1512 | 52.05% | 1.093696 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129294 | 787/1512 | 52.05% | 1.093072 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129288 | 787/1512 | 52.05% | 1.093733 |
| Residual q 0.55; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129292 | 787/1512 | 52.05% | 1.094439 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129108 | 793/1512 | 52.45% | 1.093861 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.129360 | 793/1512 | 52.45% | 1.094774 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129624 | 793/1512 | 52.45% | 1.095759 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.128738 | 793/1512 | 52.45% | 1.094734 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.128989 | 793/1512 | 52.45% | 1.095647 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129253 | 793/1512 | 52.45% | 1.096632 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.128470 | 793/1512 | 52.45% | 1.095857 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.128722 | 793/1512 | 52.45% | 1.096770 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.128986 | 793/1512 | 52.45% | 1.097755 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129294 | 788/1512 | 52.12% | 1.092735 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.129408 | 788/1512 | 52.12% | 1.093509 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.129578 | 788/1512 | 52.12% | 1.094334 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129032 | 788/1512 | 52.12% | 1.093423 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.129145 | 788/1512 | 52.12% | 1.094197 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129316 | 788/1512 | 52.12% | 1.095022 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.128769 | 788/1512 | 52.12% | 1.094229 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.128882 | 788/1512 | 52.12% | 1.095002 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129053 | 788/1512 | 52.12% | 1.095828 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.130222 | 787/1512 | 52.05% | 1.091723 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.130224 | 787/1512 | 52.05% | 1.092364 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130269 | 787/1512 | 52.05% | 1.093055 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129686 | 787/1512 | 52.05% | 1.092199 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.129688 | 787/1512 | 52.05% | 1.092840 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.129734 | 787/1512 | 52.05% | 1.093531 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129500 | 787/1512 | 52.05% | 1.092897 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.129502 | 787/1512 | 52.05% | 1.093539 |
| Residual q 0.55; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.129548 | 787/1512 | 52.05% | 1.094229 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130398 | 784/1512 | 51.85% | 1.094141 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.130814 | 784/1512 | 51.85% | 1.095063 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131276 | 784/1512 | 51.85% | 1.096085 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131305 | 784/1512 | 51.85% | 1.095055 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.131721 | 784/1512 | 51.85% | 1.095977 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132183 | 784/1512 | 51.85% | 1.096999 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133567 | 784/1512 | 51.85% | 1.096442 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.133983 | 784/1512 | 51.85% | 1.097364 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134445 | 784/1512 | 51.85% | 1.098387 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129550 | 786/1512 | 51.98% | 1.093322 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.129900 | 786/1512 | 51.98% | 1.094195 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130278 | 786/1512 | 51.98% | 1.095084 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129732 | 786/1512 | 51.98% | 1.094172 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.130082 | 786/1512 | 51.98% | 1.095045 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130460 | 786/1512 | 51.98% | 1.095934 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130620 | 786/1512 | 51.98% | 1.095280 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.130971 | 786/1512 | 51.98% | 1.096153 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131348 | 786/1512 | 51.98% | 1.097042 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129105 | 785/1512 | 51.92% | 1.092803 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129352 | 785/1512 | 51.92% | 1.093564 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129663 | 785/1512 | 51.92% | 1.094398 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.128882 | 785/1512 | 51.92% | 1.093475 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129129 | 785/1512 | 51.92% | 1.094236 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129440 | 785/1512 | 51.92% | 1.095070 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.128874 | 785/1512 | 51.92% | 1.094444 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129121 | 785/1512 | 51.92% | 1.095205 |
| Residual q 0.55; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129432 | 785/1512 | 51.92% | 1.096039 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131746 | 784/1512 | 51.85% | 1.093184 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.132177 | 784/1512 | 51.85% | 1.094042 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132652 | 784/1512 | 51.85% | 1.094923 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134183 | 784/1512 | 51.85% | 1.093994 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.134614 | 784/1512 | 51.85% | 1.094852 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135089 | 784/1512 | 51.85% | 1.095733 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.137174 | 784/1512 | 51.85% | 1.095084 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.137604 | 784/1512 | 51.85% | 1.095942 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.138079 | 784/1512 | 51.85% | 1.096823 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130149 | 786/1512 | 51.98% | 1.092655 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.130528 | 786/1512 | 51.98% | 1.093442 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130927 | 786/1512 | 51.98% | 1.094263 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131085 | 786/1512 | 51.98% | 1.093310 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.131464 | 786/1512 | 51.98% | 1.094098 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131864 | 786/1512 | 51.98% | 1.094919 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133468 | 786/1512 | 51.98% | 1.094254 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.133846 | 786/1512 | 51.98% | 1.095042 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134246 | 786/1512 | 51.98% | 1.095863 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129197 | 785/1512 | 51.92% | 1.092274 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129469 | 785/1512 | 51.92% | 1.092976 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129801 | 785/1512 | 51.92% | 1.093736 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129292 | 785/1512 | 51.92% | 1.092799 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129564 | 785/1512 | 51.92% | 1.093501 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129896 | 785/1512 | 51.92% | 1.094260 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130012 | 785/1512 | 51.92% | 1.093669 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130284 | 785/1512 | 51.92% | 1.094371 |
| Residual q 0.55; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130616 | 785/1512 | 51.92% | 1.095131 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.134430 | 784/1512 | 51.85% | 1.092419 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 623/1116 | 55.82% | 1.134959 | 784/1512 | 51.85% | 1.093192 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.135516 | 784/1512 | 51.85% | 1.093986 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.137744 | 784/1512 | 51.85% | 1.092999 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 623/1116 | 55.82% | 1.138273 | 784/1512 | 51.85% | 1.093772 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.138831 | 784/1512 | 51.85% | 1.094567 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.141168 | 784/1512 | 51.85% | 1.093949 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 623/1116 | 55.82% | 1.141697 | 784/1512 | 51.85% | 1.094722 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.142255 | 784/1512 | 51.85% | 1.095516 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.131530 | 786/1512 | 51.98% | 1.092028 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 623/1116 | 55.82% | 1.131923 | 786/1512 | 51.98% | 1.092746 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.132349 | 786/1512 | 51.98% | 1.093506 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.133958 | 786/1512 | 51.98% | 1.092530 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 623/1116 | 55.82% | 1.134352 | 786/1512 | 51.98% | 1.093249 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.134778 | 786/1512 | 51.98% | 1.094009 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.136833 | 786/1512 | 51.98% | 1.093374 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 623/1116 | 55.82% | 1.137227 | 786/1512 | 51.98% | 1.094093 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.137653 | 786/1512 | 51.98% | 1.094853 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129806 | 785/1512 | 51.92% | 1.091826 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130102 | 785/1512 | 51.92% | 1.092431 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130454 | 785/1512 | 51.92% | 1.093123 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130582 | 785/1512 | 51.92% | 1.092328 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130878 | 785/1512 | 51.92% | 1.092932 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131230 | 785/1512 | 51.92% | 1.093625 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132623 | 785/1512 | 51.92% | 1.093015 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.132918 | 785/1512 | 51.92% | 1.093619 |
| Residual q 0.55; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.133270 | 785/1512 | 51.92% | 1.094311 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129896 | 784/1512 | 51.85% | 1.095003 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.130304 | 784/1512 | 51.85% | 1.096023 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130769 | 784/1512 | 51.85% | 1.097116 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129835 | 784/1512 | 51.85% | 1.096143 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.130243 | 784/1512 | 51.85% | 1.097162 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130708 | 784/1512 | 51.85% | 1.098256 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129977 | 784/1512 | 51.85% | 1.097683 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.130385 | 784/1512 | 51.85% | 1.098702 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130850 | 784/1512 | 51.85% | 1.099796 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129637 | 786/1512 | 51.98% | 1.094017 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.129962 | 786/1512 | 51.98% | 1.094943 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130348 | 786/1512 | 51.98% | 1.095907 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129487 | 786/1512 | 51.98% | 1.094942 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.129813 | 786/1512 | 51.98% | 1.095869 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130199 | 786/1512 | 51.98% | 1.096833 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129554 | 786/1512 | 51.98% | 1.096351 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.129879 | 786/1512 | 51.98% | 1.097278 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130265 | 786/1512 | 51.98% | 1.098242 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129319 | 785/1512 | 51.92% | 1.093224 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129509 | 785/1512 | 51.92% | 1.094049 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129786 | 785/1512 | 51.92% | 1.094924 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129156 | 785/1512 | 51.92% | 1.094061 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129346 | 785/1512 | 51.92% | 1.094886 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129623 | 785/1512 | 51.92% | 1.095761 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129075 | 785/1512 | 51.92% | 1.095206 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129265 | 785/1512 | 51.92% | 1.096030 |
| Residual q 0.55; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129542 | 785/1512 | 51.92% | 1.096905 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.130281 | 784/1512 | 51.85% | 1.094391 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 623/1116 | 55.82% | 1.130717 | 784/1512 | 51.85% | 1.095337 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.131193 | 784/1512 | 51.85% | 1.096349 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.130145 | 784/1512 | 51.85% | 1.095404 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 623/1116 | 55.82% | 1.130581 | 784/1512 | 51.85% | 1.096350 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.131057 | 784/1512 | 51.85% | 1.097361 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130488 | 784/1512 | 51.85% | 1.096896 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 623/1116 | 55.82% | 1.130923 | 784/1512 | 51.85% | 1.097842 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.131400 | 784/1512 | 51.85% | 1.098854 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129866 | 786/1512 | 51.98% | 1.093503 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.130207 | 786/1512 | 51.98% | 1.094382 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130601 | 786/1512 | 51.98% | 1.095287 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129716 | 786/1512 | 51.98% | 1.094405 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.130057 | 786/1512 | 51.98% | 1.095284 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130452 | 786/1512 | 51.98% | 1.096188 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129713 | 786/1512 | 51.98% | 1.095647 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.130053 | 786/1512 | 51.98% | 1.096525 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130448 | 786/1512 | 51.98% | 1.097430 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129429 | 785/1512 | 51.92% | 1.092873 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129651 | 785/1512 | 51.92% | 1.093657 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129951 | 785/1512 | 51.92% | 1.094502 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129282 | 785/1512 | 51.92% | 1.093633 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129504 | 785/1512 | 51.92% | 1.094418 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129804 | 785/1512 | 51.92% | 1.095263 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129150 | 785/1512 | 51.92% | 1.094617 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129373 | 785/1512 | 51.92% | 1.095401 |
| Residual q 0.55; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129672 | 785/1512 | 51.92% | 1.096246 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.130622 | 784/1512 | 51.85% | 1.093796 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.131057 | 784/1512 | 51.85% | 1.094690 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131522 | 784/1512 | 51.85% | 1.095629 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.130482 | 784/1512 | 51.85% | 1.094727 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.130917 | 784/1512 | 51.85% | 1.095620 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.131382 | 784/1512 | 51.85% | 1.096560 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.131006 | 784/1512 | 51.85% | 1.096127 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.131441 | 784/1512 | 51.85% | 1.097020 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.131907 | 784/1512 | 51.85% | 1.097960 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130075 | 786/1512 | 51.98% | 1.093030 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.130441 | 786/1512 | 51.98% | 1.093862 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130844 | 786/1512 | 51.98% | 1.094713 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129944 | 786/1512 | 51.98% | 1.093894 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.130311 | 786/1512 | 51.98% | 1.094726 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130714 | 786/1512 | 51.98% | 1.095577 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129842 | 786/1512 | 51.98% | 1.095013 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.130208 | 786/1512 | 51.98% | 1.095845 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130612 | 786/1512 | 51.98% | 1.096695 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129561 | 785/1512 | 51.92% | 1.092536 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129810 | 785/1512 | 51.92% | 1.093286 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130135 | 785/1512 | 51.92% | 1.094085 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129430 | 785/1512 | 51.92% | 1.093219 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129679 | 785/1512 | 51.92% | 1.093969 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130003 | 785/1512 | 51.92% | 1.094768 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129299 | 785/1512 | 51.92% | 1.094157 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129548 | 785/1512 | 51.92% | 1.094907 |
| Residual q 0.55; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129872 | 785/1512 | 51.92% | 1.095706 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129700 | 784/1512 | 51.85% | 1.095724 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.130119 | 784/1512 | 51.85% | 1.096861 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130597 | 784/1512 | 51.85% | 1.098013 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129734 | 784/1512 | 51.85% | 1.096876 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.130154 | 784/1512 | 51.85% | 1.098013 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130632 | 784/1512 | 51.85% | 1.099165 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129876 | 784/1512 | 51.85% | 1.098530 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.130295 | 784/1512 | 51.85% | 1.099667 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130773 | 784/1512 | 51.85% | 1.100819 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.129397 | 786/1512 | 51.98% | 1.094625 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 619/1116 | 55.47% | 1.129734 | 786/1512 | 51.98% | 1.095594 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130130 | 786/1512 | 51.98% | 1.096642 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.129339 | 786/1512 | 51.98% | 1.095566 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 619/1116 | 55.47% | 1.129677 | 786/1512 | 51.98% | 1.096535 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130072 | 786/1512 | 51.98% | 1.097583 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.129453 | 786/1512 | 51.98% | 1.097071 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 619/1116 | 55.47% | 1.129791 | 786/1512 | 51.98% | 1.098040 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.130186 | 786/1512 | 51.98% | 1.099088 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129207 | 785/1512 | 51.92% | 1.093709 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129372 | 785/1512 | 51.92% | 1.094582 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129657 | 785/1512 | 51.92% | 1.095493 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129040 | 785/1512 | 51.92% | 1.094588 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129205 | 785/1512 | 51.92% | 1.095460 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129489 | 785/1512 | 51.92% | 1.096372 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.128987 | 785/1512 | 51.92% | 1.095781 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129152 | 785/1512 | 51.92% | 1.096654 |
| Residual q 0.55; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129437 | 785/1512 | 51.92% | 1.097566 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.129917 | 784/1512 | 51.85% | 1.095449 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 623/1116 | 55.82% | 1.130343 | 784/1512 | 51.85% | 1.096543 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.130799 | 784/1512 | 51.85% | 1.097683 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.129968 | 784/1512 | 51.85% | 1.096480 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 623/1116 | 55.82% | 1.130393 | 784/1512 | 51.85% | 1.097574 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.130849 | 784/1512 | 51.85% | 1.098714 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.130139 | 784/1512 | 51.85% | 1.098047 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 623/1116 | 55.82% | 1.130565 | 784/1512 | 51.85% | 1.099141 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.131021 | 784/1512 | 51.85% | 1.100281 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129475 | 786/1512 | 51.98% | 1.094403 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.129827 | 786/1512 | 51.98% | 1.095350 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130229 | 786/1512 | 51.98% | 1.096366 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129429 | 786/1512 | 51.98% | 1.095320 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.129781 | 786/1512 | 51.98% | 1.096267 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130184 | 786/1512 | 51.98% | 1.097283 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129539 | 786/1512 | 51.98% | 1.096673 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.129891 | 786/1512 | 51.98% | 1.097620 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130294 | 786/1512 | 51.98% | 1.098636 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129150 | 785/1512 | 51.92% | 1.093593 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129349 | 785/1512 | 51.92% | 1.094449 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129634 | 785/1512 | 51.92% | 1.095348 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129039 | 785/1512 | 51.92% | 1.094371 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129238 | 785/1512 | 51.92% | 1.095227 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129523 | 785/1512 | 51.92% | 1.096126 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.128990 | 785/1512 | 51.92% | 1.095474 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129189 | 785/1512 | 51.92% | 1.096329 |
| Residual q 0.55; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129473 | 785/1512 | 51.92% | 1.097229 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.130020 | 784/1512 | 51.85% | 1.095187 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 619/1116 | 55.47% | 1.130453 | 784/1512 | 51.85% | 1.096245 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.130904 | 784/1512 | 51.85% | 1.097353 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.130067 | 784/1512 | 51.85% | 1.096143 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 619/1116 | 55.47% | 1.130500 | 784/1512 | 51.85% | 1.097201 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.130951 | 784/1512 | 51.85% | 1.098309 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.130248 | 784/1512 | 51.85% | 1.097578 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 619/1116 | 55.47% | 1.130681 | 784/1512 | 51.85% | 1.098636 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.131132 | 784/1512 | 51.85% | 1.099743 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129527 | 786/1512 | 51.98% | 1.094197 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.129878 | 786/1512 | 51.98% | 1.095131 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130283 | 786/1512 | 51.98% | 1.096127 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129485 | 786/1512 | 51.98% | 1.095083 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.129836 | 786/1512 | 51.98% | 1.096016 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130241 | 786/1512 | 51.98% | 1.097012 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129582 | 786/1512 | 51.98% | 1.096279 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.129933 | 786/1512 | 51.98% | 1.097212 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130338 | 786/1512 | 51.98% | 1.098209 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129139 | 785/1512 | 51.92% | 1.093486 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.129356 | 785/1512 | 51.92% | 1.094326 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.129646 | 785/1512 | 51.92% | 1.095208 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129057 | 785/1512 | 51.92% | 1.094187 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.129273 | 785/1512 | 51.92% | 1.095026 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.129564 | 785/1512 | 51.92% | 1.095909 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129010 | 785/1512 | 51.92% | 1.095245 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.129227 | 785/1512 | 51.92% | 1.096085 |
| Residual q 0.55; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.129517 | 785/1512 | 51.92% | 1.096968 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132927 | 787/1512 | 52.05% | 1.100108 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.133944 | 787/1512 | 52.05% | 1.101622 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135014 | 787/1512 | 52.05% | 1.103256 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135001 | 787/1512 | 52.05% | 1.102096 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.136018 | 787/1512 | 52.05% | 1.103610 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.137088 | 787/1512 | 52.05% | 1.105244 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.137893 | 787/1512 | 52.05% | 1.104084 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.138910 | 787/1512 | 52.05% | 1.105598 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.139980 | 787/1512 | 52.05% | 1.107232 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130814 | 786/1512 | 51.98% | 1.096787 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.131339 | 786/1512 | 51.98% | 1.098024 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132010 | 786/1512 | 51.98% | 1.099274 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130972 | 786/1512 | 51.98% | 1.098150 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.131497 | 786/1512 | 51.98% | 1.099386 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132167 | 786/1512 | 51.98% | 1.100637 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132136 | 786/1512 | 51.98% | 1.099885 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.132661 | 786/1512 | 51.98% | 1.101121 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.133332 | 786/1512 | 51.98% | 1.102372 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130853 | 785/1512 | 51.92% | 1.093906 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.131105 | 785/1512 | 51.92% | 1.094794 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.131381 | 785/1512 | 51.92% | 1.095740 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130644 | 785/1512 | 51.92% | 1.094897 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.130896 | 785/1512 | 51.92% | 1.095785 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.131172 | 785/1512 | 51.92% | 1.096731 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.130476 | 785/1512 | 51.92% | 1.096090 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.130728 | 785/1512 | 51.92% | 1.096977 |
| Residual q 0.6; global q 0.45; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.131004 | 785/1512 | 51.92% | 1.097923 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133442 | 787/1512 | 52.05% | 1.098964 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.134419 | 787/1512 | 52.05% | 1.100352 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135551 | 787/1512 | 52.05% | 1.101889 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.136249 | 787/1512 | 52.05% | 1.100700 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.137227 | 787/1512 | 52.05% | 1.102088 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138359 | 787/1512 | 52.05% | 1.103625 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.139527 | 787/1512 | 52.05% | 1.102593 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.140505 | 787/1512 | 52.05% | 1.103981 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.141637 | 787/1512 | 52.05% | 1.105517 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130993 | 787/1512 | 52.05% | 1.095905 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.131517 | 787/1512 | 52.05% | 1.097039 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132173 | 787/1512 | 52.05% | 1.098220 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131764 | 787/1512 | 52.05% | 1.097038 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.132288 | 787/1512 | 52.05% | 1.098172 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132943 | 787/1512 | 52.05% | 1.099352 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133988 | 787/1512 | 52.05% | 1.098680 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.134512 | 787/1512 | 52.05% | 1.099814 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135168 | 787/1512 | 52.05% | 1.100995 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.130937 | 785/1512 | 51.92% | 1.093388 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.131187 | 785/1512 | 51.92% | 1.094205 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.131446 | 785/1512 | 51.92% | 1.095070 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.130772 | 785/1512 | 51.92% | 1.094206 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.131021 | 785/1512 | 51.92% | 1.095023 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.131281 | 785/1512 | 51.92% | 1.095888 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.131127 | 785/1512 | 51.92% | 1.095176 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.131376 | 785/1512 | 51.92% | 1.095992 |
| Residual q 0.6; global q 0.45; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.131636 | 785/1512 | 51.92% | 1.096858 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134972 | 786/1512 | 51.98% | 1.098064 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.136043 | 786/1512 | 51.98% | 1.099388 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137260 | 786/1512 | 51.98% | 1.100786 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.138065 | 786/1512 | 51.98% | 1.099423 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.139136 | 786/1512 | 51.98% | 1.100748 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140353 | 786/1512 | 51.98% | 1.102145 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141920 | 786/1512 | 51.98% | 1.101221 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.142991 | 786/1512 | 51.98% | 1.102545 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144208 | 786/1512 | 51.98% | 1.103943 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131459 | 786/1512 | 51.98% | 1.095289 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.131960 | 786/1512 | 51.98% | 1.096337 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132586 | 786/1512 | 51.98% | 1.097428 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.133507 | 786/1512 | 51.98% | 1.096240 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134008 | 786/1512 | 51.98% | 1.097288 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134634 | 786/1512 | 51.98% | 1.098379 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.135998 | 786/1512 | 51.98% | 1.097591 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.136499 | 786/1512 | 51.98% | 1.098639 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.137125 | 786/1512 | 51.98% | 1.099730 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 619/1116 | 55.47% | 1.131098 | 786/1512 | 51.98% | 1.093019 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1 | 619/1116 | 55.47% | 1.131340 | 786/1512 | 51.98% | 1.093782 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 619/1116 | 55.47% | 1.131585 | 786/1512 | 51.98% | 1.094594 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 619/1116 | 55.47% | 1.131414 | 786/1512 | 51.98% | 1.093667 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1 | 619/1116 | 55.47% | 1.131655 | 786/1512 | 51.98% | 1.094429 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 619/1116 | 55.47% | 1.131900 | 786/1512 | 51.98% | 1.095241 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 619/1116 | 55.47% | 1.132670 | 786/1512 | 51.98% | 1.094484 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1 | 619/1116 | 55.47% | 1.132911 | 786/1512 | 51.98% | 1.095247 |
| Residual q 0.6; global q 0.45; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 619/1116 | 55.47% | 1.133156 | 786/1512 | 51.98% | 1.096059 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134247 | 786/1512 | 51.98% | 1.100960 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.135349 | 786/1512 | 51.98% | 1.102549 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.136526 | 786/1512 | 51.98% | 1.104283 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135879 | 786/1512 | 51.98% | 1.103045 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.136981 | 786/1512 | 51.98% | 1.104633 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138158 | 786/1512 | 51.98% | 1.106368 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.138697 | 786/1512 | 51.98% | 1.105130 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.139799 | 786/1512 | 51.98% | 1.106718 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.140976 | 786/1512 | 51.98% | 1.108453 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131758 | 785/1512 | 51.92% | 1.097361 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132378 | 785/1512 | 51.92% | 1.098596 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133143 | 785/1512 | 51.92% | 1.099902 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131849 | 785/1512 | 51.92% | 1.098939 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.132469 | 785/1512 | 51.92% | 1.100174 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133234 | 785/1512 | 51.92% | 1.101480 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132871 | 785/1512 | 51.92% | 1.100758 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.133491 | 785/1512 | 51.92% | 1.101993 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134256 | 785/1512 | 51.92% | 1.103298 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131337 | 785/1512 | 51.92% | 1.094299 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131615 | 785/1512 | 51.92% | 1.095217 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131951 | 785/1512 | 51.92% | 1.096206 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131165 | 785/1512 | 51.92% | 1.095347 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131443 | 785/1512 | 51.92% | 1.096265 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131779 | 785/1512 | 51.92% | 1.097255 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130992 | 785/1512 | 51.92% | 1.096737 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131271 | 785/1512 | 51.92% | 1.097655 |
| Residual q 0.6; global q 0.45; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131607 | 785/1512 | 51.92% | 1.098645 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134830 | 786/1512 | 51.98% | 1.100080 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.135930 | 786/1512 | 51.98% | 1.101577 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137090 | 786/1512 | 51.98% | 1.103228 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137321 | 786/1512 | 51.98% | 1.102046 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.138421 | 786/1512 | 51.98% | 1.103542 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139581 | 786/1512 | 51.98% | 1.105193 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.140375 | 786/1512 | 51.98% | 1.104082 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.141475 | 786/1512 | 51.98% | 1.105579 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.142635 | 786/1512 | 51.98% | 1.107230 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132121 | 785/1512 | 51.92% | 1.096674 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132762 | 785/1512 | 51.92% | 1.097869 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133510 | 785/1512 | 51.92% | 1.099108 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132673 | 785/1512 | 51.92% | 1.098130 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.133315 | 785/1512 | 51.92% | 1.099324 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134062 | 785/1512 | 51.92% | 1.100563 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134360 | 785/1512 | 51.92% | 1.099897 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.135002 | 785/1512 | 51.92% | 1.101092 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135750 | 785/1512 | 51.92% | 1.102331 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.131505 | 785/1512 | 51.92% | 1.093812 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.131797 | 785/1512 | 51.92% | 1.094666 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.132147 | 785/1512 | 51.92% | 1.095584 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.131307 | 785/1512 | 51.92% | 1.094842 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.131599 | 785/1512 | 51.92% | 1.095696 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.131949 | 785/1512 | 51.92% | 1.096614 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.131530 | 785/1512 | 51.92% | 1.096109 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.131822 | 785/1512 | 51.92% | 1.096962 |
| Residual q 0.6; global q 0.45; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.132172 | 785/1512 | 51.92% | 1.097881 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.136089 | 786/1512 | 51.98% | 1.099260 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137230 | 786/1512 | 51.98% | 1.100686 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138471 | 786/1512 | 51.98% | 1.102242 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.138906 | 786/1512 | 51.98% | 1.101100 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.140047 | 786/1512 | 51.98% | 1.102526 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.141288 | 786/1512 | 51.98% | 1.104082 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.142306 | 786/1512 | 51.98% | 1.103088 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.143447 | 786/1512 | 51.98% | 1.104514 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144688 | 786/1512 | 51.98% | 1.106070 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132635 | 785/1512 | 51.92% | 1.096099 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133295 | 785/1512 | 51.92% | 1.097226 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134053 | 785/1512 | 51.92% | 1.098392 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134044 | 785/1512 | 51.92% | 1.097472 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134704 | 785/1512 | 51.92% | 1.098599 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135462 | 785/1512 | 51.92% | 1.099765 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.136232 | 785/1512 | 51.92% | 1.099121 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.136892 | 785/1512 | 51.92% | 1.100248 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.137650 | 785/1512 | 51.92% | 1.101414 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.131773 | 785/1512 | 51.92% | 1.093463 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.132085 | 785/1512 | 51.92% | 1.094279 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.132442 | 785/1512 | 51.92% | 1.095145 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.131913 | 785/1512 | 51.92% | 1.094368 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.132226 | 785/1512 | 51.92% | 1.095184 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.132582 | 785/1512 | 51.92% | 1.096049 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.132654 | 785/1512 | 51.92% | 1.095580 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.132966 | 785/1512 | 51.92% | 1.096396 |
| Residual q 0.6; global q 0.45; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.133323 | 785/1512 | 51.92% | 1.097261 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134387 | 786/1512 | 51.98% | 1.101143 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.135496 | 786/1512 | 51.98% | 1.102787 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.136680 | 786/1512 | 51.98% | 1.104592 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135900 | 786/1512 | 51.98% | 1.103227 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.137009 | 786/1512 | 51.98% | 1.104872 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138193 | 786/1512 | 51.98% | 1.106677 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.138956 | 786/1512 | 51.98% | 1.105312 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.140065 | 786/1512 | 51.98% | 1.106956 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.141248 | 786/1512 | 51.98% | 1.108762 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131841 | 785/1512 | 51.92% | 1.097342 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132452 | 785/1512 | 51.92% | 1.098615 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133209 | 785/1512 | 51.92% | 1.099963 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131992 | 785/1512 | 51.92% | 1.099039 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.132602 | 785/1512 | 51.92% | 1.100312 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133360 | 785/1512 | 51.92% | 1.101660 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132981 | 785/1512 | 51.92% | 1.100858 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.133591 | 785/1512 | 51.92% | 1.102130 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134349 | 785/1512 | 51.92% | 1.103478 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131396 | 785/1512 | 51.92% | 1.094226 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131670 | 785/1512 | 51.92% | 1.095163 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132001 | 785/1512 | 51.92% | 1.096163 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131250 | 785/1512 | 51.92% | 1.095326 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131524 | 785/1512 | 51.92% | 1.096263 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131855 | 785/1512 | 51.92% | 1.097263 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.131104 | 785/1512 | 51.92% | 1.096798 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131378 | 785/1512 | 51.92% | 1.097735 |
| Residual q 0.6; global q 0.45; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131709 | 785/1512 | 51.92% | 1.098735 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134857 | 786/1512 | 51.98% | 1.100259 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.135956 | 786/1512 | 51.98% | 1.101846 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137141 | 786/1512 | 51.98% | 1.103585 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137335 | 786/1512 | 51.98% | 1.102295 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.138434 | 786/1512 | 51.98% | 1.103882 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139619 | 786/1512 | 51.98% | 1.105621 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.140256 | 786/1512 | 51.98% | 1.104332 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.141355 | 786/1512 | 51.98% | 1.105919 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.142540 | 786/1512 | 51.98% | 1.107657 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132138 | 785/1512 | 51.92% | 1.096642 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132765 | 785/1512 | 51.92% | 1.097878 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133521 | 785/1512 | 51.92% | 1.099171 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132617 | 785/1512 | 51.92% | 1.098272 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.133244 | 785/1512 | 51.92% | 1.099507 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134000 | 785/1512 | 51.92% | 1.100801 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134361 | 785/1512 | 51.92% | 1.100049 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.134989 | 785/1512 | 51.92% | 1.101285 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135744 | 785/1512 | 51.92% | 1.102578 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.131558 | 785/1512 | 51.92% | 1.093691 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.131854 | 785/1512 | 51.92% | 1.094573 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.132196 | 785/1512 | 51.92% | 1.095522 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.131425 | 785/1512 | 51.92% | 1.094775 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.131720 | 785/1512 | 51.92% | 1.095657 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.132063 | 785/1512 | 51.92% | 1.096606 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.131588 | 785/1512 | 51.92% | 1.096187 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.131883 | 785/1512 | 51.92% | 1.097070 |
| Residual q 0.6; global q 0.45; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.132226 | 785/1512 | 51.92% | 1.098019 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.135851 | 786/1512 | 51.98% | 1.099430 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.136963 | 786/1512 | 51.98% | 1.100955 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138197 | 786/1512 | 51.98% | 1.102630 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.138778 | 786/1512 | 51.98% | 1.101418 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.139889 | 786/1512 | 51.98% | 1.102943 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.141123 | 786/1512 | 51.98% | 1.104618 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141906 | 786/1512 | 51.98% | 1.103406 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.143018 | 786/1512 | 51.98% | 1.104931 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144252 | 786/1512 | 51.98% | 1.106606 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132646 | 785/1512 | 51.92% | 1.096038 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133287 | 785/1512 | 51.92% | 1.097225 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134034 | 785/1512 | 51.92% | 1.098456 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.133819 | 785/1512 | 51.92% | 1.097572 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134460 | 785/1512 | 51.92% | 1.098759 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135206 | 785/1512 | 51.92% | 1.099991 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.136004 | 785/1512 | 51.92% | 1.099309 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.136646 | 785/1512 | 51.92% | 1.100496 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.137392 | 785/1512 | 51.92% | 1.101727 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.131727 | 785/1512 | 51.92% | 1.093293 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1 | 620/1116 | 55.56% | 1.132039 | 785/1512 | 51.92% | 1.094138 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.132396 | 785/1512 | 51.92% | 1.095050 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.131831 | 785/1512 | 51.92% | 1.094254 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1 | 620/1116 | 55.56% | 1.132143 | 785/1512 | 51.92% | 1.095100 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.132500 | 785/1512 | 51.92% | 1.096012 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.132508 | 785/1512 | 51.92% | 1.095607 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1 | 620/1116 | 55.56% | 1.132821 | 785/1512 | 51.92% | 1.096452 |
| Residual q 0.6; global q 0.45; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.133177 | 785/1512 | 51.92% | 1.097364 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134230 | 785/1512 | 51.92% | 1.102011 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.135480 | 785/1512 | 51.92% | 1.103706 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.136962 | 785/1512 | 51.92% | 1.105554 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.136730 | 785/1512 | 51.92% | 1.104134 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.137980 | 785/1512 | 51.92% | 1.105828 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139462 | 785/1512 | 51.92% | 1.107677 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.140145 | 785/1512 | 51.92% | 1.106256 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.141395 | 785/1512 | 51.92% | 1.107950 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.142877 | 785/1512 | 51.92% | 1.109799 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131216 | 785/1512 | 51.92% | 1.098935 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132166 | 785/1512 | 51.92% | 1.100309 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133154 | 785/1512 | 51.92% | 1.101741 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131727 | 785/1512 | 51.92% | 1.100692 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.132677 | 785/1512 | 51.92% | 1.102066 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133665 | 785/1512 | 51.92% | 1.103498 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133789 | 785/1512 | 51.92% | 1.102603 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.134739 | 785/1512 | 51.92% | 1.103976 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135727 | 785/1512 | 51.92% | 1.105408 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130179 | 785/1512 | 51.92% | 1.096275 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130627 | 785/1512 | 51.92% | 1.097363 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131256 | 785/1512 | 51.92% | 1.098546 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129715 | 785/1512 | 51.92% | 1.097517 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130163 | 785/1512 | 51.92% | 1.098604 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130792 | 785/1512 | 51.92% | 1.099788 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.129669 | 785/1512 | 51.92% | 1.099166 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130117 | 785/1512 | 51.92% | 1.100253 |
| Residual q 0.6; global q 0.5; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.130746 | 785/1512 | 51.92% | 1.101437 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134791 | 785/1512 | 51.92% | 1.100646 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.136089 | 785/1512 | 51.92% | 1.102223 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137670 | 785/1512 | 51.92% | 1.103934 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137872 | 785/1512 | 51.92% | 1.102670 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.139171 | 785/1512 | 51.92% | 1.104247 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140751 | 785/1512 | 51.92% | 1.105958 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141740 | 785/1512 | 51.92% | 1.104695 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.143038 | 785/1512 | 51.92% | 1.106271 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144619 | 785/1512 | 51.92% | 1.107982 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131152 | 785/1512 | 51.92% | 1.097979 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132053 | 785/1512 | 51.92% | 1.099269 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133018 | 785/1512 | 51.92% | 1.100626 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132572 | 785/1512 | 51.92% | 1.099496 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.133473 | 785/1512 | 51.92% | 1.100786 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134438 | 785/1512 | 51.92% | 1.102143 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.135006 | 785/1512 | 51.92% | 1.101323 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.135907 | 785/1512 | 51.92% | 1.102614 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136872 | 785/1512 | 51.92% | 1.103970 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129823 | 785/1512 | 51.92% | 1.095538 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130277 | 785/1512 | 51.92% | 1.096561 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.130892 | 785/1512 | 51.92% | 1.097680 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.129733 | 785/1512 | 51.92% | 1.096674 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130186 | 785/1512 | 51.92% | 1.097696 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.130801 | 785/1512 | 51.92% | 1.098815 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130461 | 785/1512 | 51.92% | 1.098164 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.130915 | 785/1512 | 51.92% | 1.099187 |
| Residual q 0.6; global q 0.5; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131530 | 785/1512 | 51.92% | 1.100306 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.136240 | 785/1512 | 51.92% | 1.099587 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137675 | 785/1512 | 51.92% | 1.101048 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.139269 | 785/1512 | 51.92% | 1.102643 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.139813 | 785/1512 | 51.92% | 1.101332 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.141248 | 785/1512 | 51.92% | 1.102793 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.142842 | 785/1512 | 51.92% | 1.104388 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.144187 | 785/1512 | 51.92% | 1.103259 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.145622 | 785/1512 | 51.92% | 1.104720 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.147216 | 785/1512 | 51.92% | 1.106314 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131856 | 785/1512 | 51.92% | 1.097176 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132746 | 785/1512 | 51.92% | 1.098369 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133707 | 785/1512 | 51.92% | 1.099639 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134143 | 785/1512 | 51.92% | 1.098410 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.135034 | 785/1512 | 51.92% | 1.099603 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135995 | 785/1512 | 51.92% | 1.100874 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.136906 | 785/1512 | 51.92% | 1.100155 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.137796 | 785/1512 | 51.92% | 1.101348 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.138757 | 785/1512 | 51.92% | 1.102619 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.129980 | 785/1512 | 51.92% | 1.094973 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.130437 | 785/1512 | 51.92% | 1.095957 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131053 | 785/1512 | 51.92% | 1.097005 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130380 | 785/1512 | 51.92% | 1.095949 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.130837 | 785/1512 | 51.92% | 1.096933 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131453 | 785/1512 | 51.92% | 1.097981 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132093 | 785/1512 | 51.92% | 1.097232 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.132550 | 785/1512 | 51.92% | 1.098216 |
| Residual q 0.6; global q 0.5; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.133166 | 785/1512 | 51.92% | 1.099264 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.135655 | 785/1512 | 51.92% | 1.102910 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137056 | 785/1512 | 51.92% | 1.104678 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138607 | 785/1512 | 51.92% | 1.106637 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137695 | 785/1512 | 51.92% | 1.105131 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.139096 | 785/1512 | 51.92% | 1.106899 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140647 | 785/1512 | 51.92% | 1.108859 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141363 | 785/1512 | 51.92% | 1.107352 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.142765 | 785/1512 | 51.92% | 1.109121 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144315 | 785/1512 | 51.92% | 1.111080 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132267 | 785/1512 | 51.92% | 1.099495 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133314 | 785/1512 | 51.92% | 1.100910 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134422 | 785/1512 | 51.92% | 1.102416 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132855 | 785/1512 | 51.92% | 1.101468 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.133903 | 785/1512 | 51.92% | 1.102883 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135010 | 785/1512 | 51.92% | 1.104389 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134504 | 785/1512 | 51.92% | 1.103462 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.135551 | 785/1512 | 51.92% | 1.104877 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136659 | 785/1512 | 51.92% | 1.106383 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131004 | 785/1512 | 51.92% | 1.096703 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131509 | 785/1512 | 51.92% | 1.097836 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132186 | 785/1512 | 51.92% | 1.099039 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130606 | 785/1512 | 51.92% | 1.098072 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131112 | 785/1512 | 51.92% | 1.099204 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131788 | 785/1512 | 51.92% | 1.100407 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130581 | 785/1512 | 51.92% | 1.099838 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131087 | 785/1512 | 51.92% | 1.100971 |
| Residual q 0.6; global q 0.5; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131764 | 785/1512 | 51.92% | 1.102174 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.136219 | 785/1512 | 51.92% | 1.101920 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137597 | 785/1512 | 51.92% | 1.103609 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.139229 | 785/1512 | 51.92% | 1.105478 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.139140 | 785/1512 | 51.92% | 1.104093 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.140518 | 785/1512 | 51.92% | 1.105782 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.142149 | 785/1512 | 51.92% | 1.107650 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.142631 | 785/1512 | 51.92% | 1.106266 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.144010 | 785/1512 | 51.92% | 1.107955 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.145641 | 785/1512 | 51.92% | 1.109823 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132613 | 785/1512 | 51.92% | 1.098800 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133643 | 785/1512 | 51.92% | 1.100134 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134752 | 785/1512 | 51.92% | 1.101576 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.133485 | 785/1512 | 51.92% | 1.100641 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134515 | 785/1512 | 51.92% | 1.101974 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135624 | 785/1512 | 51.92% | 1.103416 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.135946 | 785/1512 | 51.92% | 1.102594 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.136975 | 785/1512 | 51.92% | 1.103927 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.138084 | 785/1512 | 51.92% | 1.105369 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131057 | 785/1512 | 51.92% | 1.096144 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131554 | 785/1512 | 51.92% | 1.097234 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132257 | 785/1512 | 51.92% | 1.098395 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130885 | 785/1512 | 51.92% | 1.097404 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131383 | 785/1512 | 51.92% | 1.098493 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132086 | 785/1512 | 51.92% | 1.099655 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.131278 | 785/1512 | 51.92% | 1.099137 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131776 | 785/1512 | 51.92% | 1.100226 |
| Residual q 0.6; global q 0.5; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132478 | 785/1512 | 51.92% | 1.101388 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.137368 | 785/1512 | 51.92% | 1.101052 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.138839 | 785/1512 | 51.92% | 1.102642 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.140506 | 785/1512 | 51.92% | 1.104428 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.140630 | 785/1512 | 51.92% | 1.103114 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.142101 | 785/1512 | 51.92% | 1.104704 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.143768 | 785/1512 | 51.92% | 1.106490 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.144366 | 785/1512 | 51.92% | 1.105239 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.145837 | 785/1512 | 51.92% | 1.106828 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.147504 | 785/1512 | 51.92% | 1.108614 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133182 | 785/1512 | 51.92% | 1.098138 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.134190 | 785/1512 | 51.92% | 1.099408 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135288 | 785/1512 | 51.92% | 1.100775 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134836 | 785/1512 | 51.92% | 1.099846 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.135843 | 785/1512 | 51.92% | 1.101115 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.136942 | 785/1512 | 51.92% | 1.102482 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.137455 | 785/1512 | 51.92% | 1.101758 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.138462 | 785/1512 | 51.92% | 1.103027 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.139561 | 785/1512 | 51.92% | 1.104394 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131141 | 785/1512 | 51.92% | 1.095637 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131651 | 785/1512 | 51.92% | 1.096659 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132370 | 785/1512 | 51.92% | 1.097776 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131309 | 785/1512 | 51.92% | 1.096837 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131819 | 785/1512 | 51.92% | 1.097859 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132539 | 785/1512 | 51.92% | 1.098976 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132490 | 785/1512 | 51.92% | 1.098487 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.133001 | 785/1512 | 51.92% | 1.099509 |
| Residual q 0.6; global q 0.5; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.133720 | 785/1512 | 51.92% | 1.100626 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.135817 | 785/1512 | 51.92% | 1.103134 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137231 | 785/1512 | 51.92% | 1.104974 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138813 | 785/1512 | 51.92% | 1.106992 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137852 | 785/1512 | 51.92% | 1.105356 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.139267 | 785/1512 | 51.92% | 1.107195 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140849 | 785/1512 | 51.92% | 1.109213 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141454 | 785/1512 | 51.92% | 1.107577 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.142869 | 785/1512 | 51.92% | 1.109417 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144451 | 785/1512 | 51.92% | 1.111434 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132385 | 785/1512 | 51.92% | 1.099627 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133436 | 785/1512 | 51.92% | 1.101085 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134560 | 785/1512 | 51.92% | 1.102646 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132993 | 785/1512 | 51.92% | 1.101609 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134043 | 785/1512 | 51.92% | 1.103067 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135168 | 785/1512 | 51.92% | 1.104628 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134609 | 785/1512 | 51.92% | 1.103603 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.135660 | 785/1512 | 51.92% | 1.105061 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136784 | 785/1512 | 51.92% | 1.106622 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131063 | 785/1512 | 51.92% | 1.096670 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131577 | 785/1512 | 51.92% | 1.097837 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132254 | 785/1512 | 51.92% | 1.099073 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130691 | 785/1512 | 51.92% | 1.098148 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131205 | 785/1512 | 51.92% | 1.099315 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131882 | 785/1512 | 51.92% | 1.100552 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.130729 | 785/1512 | 51.92% | 1.099915 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131243 | 785/1512 | 51.92% | 1.101082 |
| Residual q 0.6; global q 0.5; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.131920 | 785/1512 | 51.92% | 1.102319 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.136348 | 785/1512 | 51.92% | 1.102243 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.137745 | 785/1512 | 51.92% | 1.104020 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.139336 | 785/1512 | 51.92% | 1.105978 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.139039 | 785/1512 | 51.92% | 1.104416 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.140436 | 785/1512 | 51.92% | 1.106192 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.142027 | 785/1512 | 51.92% | 1.108151 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.142757 | 785/1512 | 51.92% | 1.106589 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.144154 | 785/1512 | 51.92% | 1.108365 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.145745 | 785/1512 | 51.92% | 1.110324 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132647 | 785/1512 | 51.92% | 1.098921 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133683 | 785/1512 | 51.92% | 1.100324 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134792 | 785/1512 | 51.92% | 1.101840 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.133605 | 785/1512 | 51.92% | 1.100836 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134642 | 785/1512 | 51.92% | 1.102239 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135751 | 785/1512 | 51.92% | 1.103755 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.135876 | 785/1512 | 51.92% | 1.102789 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.136913 | 785/1512 | 51.92% | 1.104192 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.138022 | 785/1512 | 51.92% | 1.105708 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131146 | 785/1512 | 51.92% | 1.096098 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131636 | 785/1512 | 51.92% | 1.097227 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132339 | 785/1512 | 51.92% | 1.098433 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.130929 | 785/1512 | 51.92% | 1.097522 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131419 | 785/1512 | 51.92% | 1.098650 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132122 | 785/1512 | 51.92% | 1.099856 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.131309 | 785/1512 | 51.92% | 1.099255 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.131800 | 785/1512 | 51.92% | 1.100383 |
| Residual q 0.6; global q 0.5; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132503 | 785/1512 | 51.92% | 1.101589 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.137298 | 785/1512 | 51.92% | 1.101385 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.138741 | 785/1512 | 51.92% | 1.103098 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.140408 | 785/1512 | 51.92% | 1.104990 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.140382 | 785/1512 | 51.92% | 1.103510 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.141825 | 785/1512 | 51.92% | 1.105223 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.143491 | 785/1512 | 51.92% | 1.107115 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.144078 | 785/1512 | 51.92% | 1.105634 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.145522 | 785/1512 | 51.92% | 1.107347 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.147188 | 785/1512 | 51.92% | 1.109239 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133082 | 785/1512 | 51.92% | 1.098249 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.134116 | 785/1512 | 51.92% | 1.099598 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135216 | 785/1512 | 51.92% | 1.101067 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134699 | 785/1512 | 51.92% | 1.100096 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.135732 | 785/1512 | 51.92% | 1.101445 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.136832 | 785/1512 | 51.92% | 1.102914 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.137230 | 785/1512 | 51.92% | 1.102008 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.138264 | 785/1512 | 51.92% | 1.103358 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.139364 | 785/1512 | 51.92% | 1.104827 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131190 | 785/1512 | 51.92% | 1.095577 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131677 | 785/1512 | 51.92% | 1.096644 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132384 | 785/1512 | 51.92% | 1.097811 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131366 | 785/1512 | 51.92% | 1.096945 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131854 | 785/1512 | 51.92% | 1.098012 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.132561 | 785/1512 | 51.92% | 1.099179 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132317 | 785/1512 | 51.92% | 1.098644 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.132804 | 785/1512 | 51.92% | 1.099711 |
| Residual q 0.6; global q 0.5; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.133511 | 785/1512 | 51.92% | 1.100878 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.136747 | 785/1512 | 51.92% | 1.103901 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.138438 | 785/1512 | 51.92% | 1.105779 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.140357 | 785/1512 | 51.92% | 1.107852 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.139894 | 785/1512 | 51.92% | 1.106154 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.141586 | 785/1512 | 51.92% | 1.108032 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.143504 | 785/1512 | 51.92% | 1.110104 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.144626 | 785/1512 | 51.92% | 1.108406 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.146318 | 785/1512 | 51.92% | 1.110284 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.148236 | 785/1512 | 51.92% | 1.112357 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133245 | 785/1512 | 51.92% | 1.101109 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.134528 | 785/1512 | 51.92% | 1.102637 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135953 | 785/1512 | 51.92% | 1.104311 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134683 | 785/1512 | 51.92% | 1.103144 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.135966 | 785/1512 | 51.92% | 1.104672 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.137391 | 785/1512 | 51.92% | 1.106347 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.137772 | 785/1512 | 51.92% | 1.105218 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.139055 | 785/1512 | 51.92% | 1.106747 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.140481 | 785/1512 | 51.92% | 1.108421 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130826 | 785/1512 | 51.92% | 1.098618 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131789 | 785/1512 | 51.92% | 1.099974 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132841 | 785/1512 | 51.92% | 1.101355 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131127 | 785/1512 | 51.92% | 1.100242 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.132090 | 785/1512 | 51.92% | 1.101597 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133142 | 785/1512 | 51.92% | 1.102979 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132284 | 785/1512 | 51.92% | 1.102134 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.133247 | 785/1512 | 51.92% | 1.103489 |
| Residual q 0.6; global q 0.55; half 20; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134299 | 785/1512 | 51.92% | 1.104871 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.137335 | 785/1512 | 51.92% | 1.102488 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.139098 | 785/1512 | 51.92% | 1.104249 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.141077 | 785/1512 | 51.92% | 1.106172 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.141153 | 785/1512 | 51.92% | 1.104643 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.142916 | 785/1512 | 51.92% | 1.106404 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.144895 | 785/1512 | 51.92% | 1.108326 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.145921 | 785/1512 | 51.92% | 1.106797 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.147684 | 785/1512 | 51.92% | 1.108558 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.149663 | 785/1512 | 51.92% | 1.110481 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133126 | 785/1512 | 51.92% | 1.100046 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.134392 | 785/1512 | 51.92% | 1.101509 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.135804 | 785/1512 | 51.92% | 1.103063 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135519 | 785/1512 | 51.92% | 1.101907 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.136785 | 785/1512 | 51.92% | 1.103370 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138197 | 785/1512 | 51.92% | 1.104924 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.138922 | 785/1512 | 51.92% | 1.103899 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.140188 | 785/1512 | 51.92% | 1.105363 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.141599 | 785/1512 | 51.92% | 1.106917 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130358 | 785/1512 | 51.92% | 1.097841 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131297 | 785/1512 | 51.92% | 1.099098 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132354 | 785/1512 | 51.92% | 1.100423 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131035 | 785/1512 | 51.92% | 1.099286 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.131974 | 785/1512 | 51.92% | 1.100544 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133030 | 785/1512 | 51.92% | 1.101868 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133020 | 785/1512 | 51.92% | 1.101111 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.133959 | 785/1512 | 51.92% | 1.102369 |
| Residual q 0.6; global q 0.55; half 20; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135015 | 785/1512 | 51.92% | 1.103693 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.138667 | 785/1512 | 51.92% | 1.101216 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.140461 | 785/1512 | 51.92% | 1.102852 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.142470 | 785/1512 | 51.92% | 1.104628 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.143181 | 785/1512 | 51.92% | 1.103244 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.144975 | 785/1512 | 51.92% | 1.104880 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.146985 | 785/1512 | 51.92% | 1.106656 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.148746 | 785/1512 | 51.92% | 1.105301 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.150540 | 785/1512 | 51.92% | 1.106937 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.152549 | 785/1512 | 51.92% | 1.108712 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133731 | 785/1512 | 51.92% | 1.099092 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.135002 | 785/1512 | 51.92% | 1.100471 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.136534 | 785/1512 | 51.92% | 1.101949 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.136777 | 785/1512 | 51.92% | 1.100743 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.138048 | 785/1512 | 51.92% | 1.102122 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139580 | 785/1512 | 51.92% | 1.103600 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.140685 | 785/1512 | 51.92% | 1.102654 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.141956 | 785/1512 | 51.92% | 1.104033 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.143488 | 785/1512 | 51.92% | 1.105511 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.130298 | 785/1512 | 51.92% | 1.097134 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.131238 | 785/1512 | 51.92% | 1.098308 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.132303 | 785/1512 | 51.92% | 1.099543 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.131638 | 785/1512 | 51.92% | 1.098461 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.132578 | 785/1512 | 51.92% | 1.099634 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.133643 | 785/1512 | 51.92% | 1.100869 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134130 | 785/1512 | 51.92% | 1.100142 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.135071 | 785/1512 | 51.92% | 1.101315 |
| Residual q 0.6; global q 0.55; half 20; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136136 | 785/1512 | 51.92% | 1.102550 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.138002 | 785/1512 | 51.92% | 1.104815 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.139794 | 785/1512 | 51.92% | 1.106799 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.141919 | 785/1512 | 51.92% | 1.108995 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.141138 | 785/1512 | 51.92% | 1.107167 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.142930 | 785/1512 | 51.92% | 1.109151 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.145055 | 785/1512 | 51.92% | 1.111347 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.145675 | 785/1512 | 51.92% | 1.109518 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.147467 | 785/1512 | 51.92% | 1.111502 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.149593 | 785/1512 | 51.92% | 1.113698 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134551 | 785/1512 | 51.92% | 1.101757 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.135978 | 785/1512 | 51.92% | 1.103367 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137503 | 785/1512 | 51.92% | 1.105102 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135640 | 785/1512 | 51.92% | 1.103912 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.137067 | 785/1512 | 51.92% | 1.105523 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138592 | 785/1512 | 51.92% | 1.107258 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.138792 | 785/1512 | 51.92% | 1.106067 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.140219 | 785/1512 | 51.92% | 1.107678 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.141744 | 785/1512 | 51.92% | 1.109413 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131925 | 785/1512 | 51.92% | 1.099080 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.132950 | 785/1512 | 51.92% | 1.100444 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134144 | 785/1512 | 51.92% | 1.101847 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132136 | 785/1512 | 51.92% | 1.100878 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133160 | 785/1512 | 51.92% | 1.102242 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134354 | 785/1512 | 51.92% | 1.103645 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133059 | 785/1512 | 51.92% | 1.102836 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.134083 | 785/1512 | 51.92% | 1.104200 |
| Residual q 0.6; global q 0.55; half 40; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135277 | 785/1512 | 51.92% | 1.105604 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.138771 | 785/1512 | 51.92% | 1.103802 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.140566 | 785/1512 | 51.92% | 1.105691 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.142670 | 785/1512 | 51.92% | 1.107800 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.142290 | 785/1512 | 51.92% | 1.106105 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.144086 | 785/1512 | 51.92% | 1.107994 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.146190 | 785/1512 | 51.92% | 1.110103 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.146789 | 785/1512 | 51.92% | 1.108408 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.148584 | 785/1512 | 51.92% | 1.110297 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.150688 | 785/1512 | 51.92% | 1.112406 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134619 | 785/1512 | 51.92% | 1.100922 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.136011 | 785/1512 | 51.92% | 1.102474 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137544 | 785/1512 | 51.92% | 1.104131 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.136694 | 785/1512 | 51.92% | 1.103036 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.138085 | 785/1512 | 51.92% | 1.104588 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139618 | 785/1512 | 51.92% | 1.106245 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.139877 | 785/1512 | 51.92% | 1.105150 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.141269 | 785/1512 | 51.92% | 1.106702 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.142802 | 785/1512 | 51.92% | 1.108359 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131758 | 785/1512 | 51.92% | 1.098484 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.132809 | 785/1512 | 51.92% | 1.099786 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133967 | 785/1512 | 51.92% | 1.101147 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132187 | 785/1512 | 51.92% | 1.100190 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133238 | 785/1512 | 51.92% | 1.101493 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134396 | 785/1512 | 51.92% | 1.102854 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133930 | 785/1512 | 51.92% | 1.102115 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.134981 | 785/1512 | 51.92% | 1.103417 |
| Residual q 0.6; global q 0.55; half 40; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136138 | 785/1512 | 51.92% | 1.104778 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.140058 | 785/1512 | 51.92% | 1.102828 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.141933 | 785/1512 | 51.92% | 1.104634 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.144026 | 785/1512 | 51.92% | 1.106636 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.143849 | 785/1512 | 51.92% | 1.105083 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.145724 | 785/1512 | 51.92% | 1.106888 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.147816 | 785/1512 | 51.92% | 1.108891 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.148304 | 785/1512 | 51.92% | 1.107338 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.150179 | 785/1512 | 51.92% | 1.109143 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.152271 | 785/1512 | 51.92% | 1.111145 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.135153 | 785/1512 | 51.92% | 1.100173 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.136540 | 785/1512 | 51.92% | 1.101640 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138068 | 785/1512 | 51.92% | 1.103226 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137963 | 785/1512 | 51.92% | 1.102210 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.139350 | 785/1512 | 51.92% | 1.103678 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140878 | 785/1512 | 51.92% | 1.105264 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141275 | 785/1512 | 51.92% | 1.104283 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.142662 | 785/1512 | 51.92% | 1.105751 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144190 | 785/1512 | 51.92% | 1.107337 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131958 | 785/1512 | 51.92% | 1.097917 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.133021 | 785/1512 | 51.92% | 1.099183 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134183 | 785/1512 | 51.92% | 1.100485 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132724 | 785/1512 | 51.92% | 1.099515 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133786 | 785/1512 | 51.92% | 1.100780 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134948 | 785/1512 | 51.92% | 1.102083 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.135119 | 785/1512 | 51.92% | 1.101406 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.136182 | 785/1512 | 51.92% | 1.102671 |
| Residual q 0.6; global q 0.55; half 40; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.137344 | 785/1512 | 51.92% | 1.103974 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.138123 | 785/1512 | 51.92% | 1.105089 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.139950 | 785/1512 | 51.92% | 1.107133 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.142101 | 785/1512 | 51.92% | 1.109379 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.141286 | 785/1512 | 51.92% | 1.107441 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.143114 | 785/1512 | 51.92% | 1.109485 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.145265 | 785/1512 | 51.92% | 1.111730 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.145794 | 785/1512 | 51.92% | 1.109792 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.147621 | 785/1512 | 51.92% | 1.111836 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.149773 | 785/1512 | 51.92% | 1.114082 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134688 | 785/1512 | 51.92% | 1.101939 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.136121 | 785/1512 | 51.92% | 1.103612 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137681 | 785/1512 | 51.92% | 1.105401 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.135786 | 785/1512 | 51.92% | 1.104094 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.137218 | 785/1512 | 51.92% | 1.105767 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.138778 | 785/1512 | 51.92% | 1.107557 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.138877 | 785/1512 | 51.92% | 1.106249 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.140309 | 785/1512 | 51.92% | 1.107923 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.141869 | 785/1512 | 51.92% | 1.109712 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132071 | 785/1512 | 51.92% | 1.099203 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.133106 | 785/1512 | 51.92% | 1.100597 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134308 | 785/1512 | 51.92% | 1.102052 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132266 | 785/1512 | 51.92% | 1.101001 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133301 | 785/1512 | 51.92% | 1.102395 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134502 | 785/1512 | 51.92% | 1.103850 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133167 | 785/1512 | 51.92% | 1.102959 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.134202 | 785/1512 | 51.92% | 1.104354 |
| Residual q 0.6; global q 0.55; half 80; mix 0.5; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.135403 | 785/1512 | 51.92% | 1.105808 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.138762 | 785/1512 | 51.92% | 1.104183 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.140541 | 785/1512 | 51.92% | 1.106164 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.142700 | 785/1512 | 51.92% | 1.108359 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.142323 | 785/1512 | 51.92% | 1.106486 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.144102 | 785/1512 | 51.92% | 1.108466 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.146261 | 785/1512 | 51.92% | 1.110662 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.146924 | 785/1512 | 51.92% | 1.108789 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.148703 | 785/1512 | 51.92% | 1.110769 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.150862 | 785/1512 | 51.92% | 1.112965 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.134816 | 785/1512 | 51.92% | 1.101189 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.136224 | 785/1512 | 51.92% | 1.102816 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.137748 | 785/1512 | 51.92% | 1.104555 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.136554 | 785/1512 | 51.92% | 1.103303 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.137962 | 785/1512 | 51.92% | 1.104930 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.139486 | 785/1512 | 51.92% | 1.106669 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.139985 | 785/1512 | 51.92% | 1.105418 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.141392 | 785/1512 | 51.92% | 1.107045 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.142917 | 785/1512 | 51.92% | 1.108783 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131837 | 785/1512 | 51.92% | 1.098615 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.132881 | 785/1512 | 51.92% | 1.099976 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134068 | 785/1512 | 51.92% | 1.101398 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132382 | 785/1512 | 51.92% | 1.100357 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133426 | 785/1512 | 51.92% | 1.101718 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134613 | 785/1512 | 51.92% | 1.103141 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.133794 | 785/1512 | 51.92% | 1.102282 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.134839 | 785/1512 | 51.92% | 1.103643 |
| Residual q 0.6; global q 0.55; half 80; mix 0.75; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.136025 | 785/1512 | 51.92% | 1.105065 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.139888 | 785/1512 | 51.92% | 1.103313 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1 | 621/1116 | 55.65% | 1.141727 | 785/1512 | 51.92% | 1.105224 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.143826 | 785/1512 | 51.92% | 1.107345 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.143516 | 785/1512 | 51.92% | 1.105567 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1 | 621/1116 | 55.65% | 1.145355 | 785/1512 | 51.92% | 1.107479 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.147454 | 785/1512 | 51.92% | 1.109600 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.148194 | 785/1512 | 51.92% | 1.107822 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1 | 621/1116 | 55.65% | 1.150033 | 785/1512 | 51.92% | 1.109733 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.35; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.152132 | 785/1512 | 51.92% | 1.111854 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.135245 | 785/1512 | 51.92% | 1.100469 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.136648 | 785/1512 | 51.92% | 1.102042 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.138151 | 785/1512 | 51.92% | 1.103720 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.137750 | 785/1512 | 51.92% | 1.102542 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.139152 | 785/1512 | 51.92% | 1.104115 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.140656 | 785/1512 | 51.92% | 1.105793 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.141107 | 785/1512 | 51.92% | 1.104615 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.142509 | 785/1512 | 51.92% | 1.106188 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.144013 | 785/1512 | 51.92% | 1.107866 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.131998 | 785/1512 | 51.92% | 1.098040 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1 | 621/1116 | 55.65% | 1.133065 | 785/1512 | 51.92% | 1.099379 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.134225 | 785/1512 | 51.92% | 1.100765 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132814 | 785/1512 | 51.92% | 1.099727 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1 | 621/1116 | 55.65% | 1.133881 | 785/1512 | 51.92% | 1.101066 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.135041 | 785/1512 | 51.92% | 1.102452 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134926 | 785/1512 | 51.92% | 1.101618 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1 | 621/1116 | 55.65% | 1.135993 | 785/1512 | 51.92% | 1.102957 |
| Residual q 0.6; global q 0.55; half 80; mix 1; global share 0.55; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.137153 | 785/1512 | 51.92% | 1.104343 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131096 | 831/1512 | 54.96% | 1.085749 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.130989 | 831/1512 | 54.96% | 1.085876 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130939 | 831/1512 | 54.96% | 1.086043 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131455 | 831/1512 | 54.96% | 1.085608 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.131347 | 831/1512 | 54.96% | 1.085735 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131297 | 831/1512 | 54.96% | 1.085901 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131901 | 831/1512 | 54.96% | 1.085683 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131794 | 831/1512 | 54.96% | 1.085810 |
| Trim 0; estimator mix 0.25; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131744 | 831/1512 | 54.96% | 1.085976 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131190 | 833/1512 | 55.09% | 1.086369 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.131076 | 833/1512 | 55.09% | 1.086459 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130969 | 833/1512 | 55.09% | 1.086587 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131233 | 833/1512 | 55.09% | 1.086233 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.131119 | 833/1512 | 55.09% | 1.086323 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131012 | 833/1512 | 55.09% | 1.086451 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131474 | 833/1512 | 55.09% | 1.086166 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.131360 | 833/1512 | 55.09% | 1.086256 |
| Trim 0; estimator mix 0.25; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131253 | 833/1512 | 55.09% | 1.086384 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131311 | 819/1512 | 54.17% | 1.087325 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 5; keep 1 | 638/1116 | 57.17% | 1.131186 | 819/1512 | 54.17% | 1.087354 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131080 | 819/1512 | 54.17% | 1.087445 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131353 | 819/1512 | 54.17% | 1.087134 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 6; keep 1 | 638/1116 | 57.17% | 1.131227 | 819/1512 | 54.17% | 1.087162 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131122 | 819/1512 | 54.17% | 1.087254 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131394 | 819/1512 | 54.17% | 1.086955 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 7; keep 1 | 638/1116 | 57.17% | 1.131269 | 819/1512 | 54.17% | 1.086983 |
| Trim 0; estimator mix 0.25; global share 0.55; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131164 | 819/1512 | 54.17% | 1.087074 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.131920 | 832/1512 | 55.03% | 1.085772 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 5; keep 1 | 640/1116 | 57.35% | 1.131798 | 832/1512 | 55.03% | 1.085838 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.131702 | 832/1512 | 55.03% | 1.085952 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.132456 | 832/1512 | 55.03% | 1.085588 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 6; keep 1 | 640/1116 | 57.35% | 1.132334 | 832/1512 | 55.03% | 1.085655 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.132238 | 832/1512 | 55.03% | 1.085769 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.133020 | 832/1512 | 55.03% | 1.085461 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 7; keep 1 | 640/1116 | 57.35% | 1.132898 | 832/1512 | 55.03% | 1.085528 |
| Trim 0; estimator mix 0.5; global share 0.35; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.132801 | 832/1512 | 55.03% | 1.085642 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131747 | 826/1512 | 54.63% | 1.086429 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.131619 | 826/1512 | 54.63% | 1.086451 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131519 | 826/1512 | 54.63% | 1.086520 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131860 | 826/1512 | 54.63% | 1.086226 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.131732 | 826/1512 | 54.63% | 1.086249 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131631 | 826/1512 | 54.63% | 1.086318 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.132316 | 826/1512 | 54.63% | 1.086052 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.132187 | 826/1512 | 54.63% | 1.086075 |
| Trim 0; estimator mix 0.5; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.132087 | 826/1512 | 54.63% | 1.086144 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131695 | 815/1512 | 53.90% | 1.087311 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 5; keep 1 | 638/1116 | 57.17% | 1.131564 | 815/1512 | 53.90% | 1.087270 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131450 | 815/1512 | 53.90% | 1.087286 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131773 | 815/1512 | 53.90% | 1.087138 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 6; keep 1 | 638/1116 | 57.17% | 1.131641 | 815/1512 | 53.90% | 1.087097 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131528 | 815/1512 | 53.90% | 1.087112 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131852 | 815/1512 | 53.90% | 1.086970 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 7; keep 1 | 638/1116 | 57.17% | 1.131721 | 815/1512 | 53.90% | 1.086929 |
| Trim 0; estimator mix 0.5; global share 0.55; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131607 | 815/1512 | 53.90% | 1.086945 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.133299 | 823/1512 | 54.43% | 1.085945 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 5; keep 1 | 628/1116 | 56.27% | 1.133225 | 823/1512 | 54.43% | 1.085962 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.133172 | 823/1512 | 54.43% | 1.086021 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.133919 | 823/1512 | 54.43% | 1.085677 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 6; keep 1 | 628/1116 | 56.27% | 1.133845 | 823/1512 | 54.43% | 1.085693 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.133793 | 823/1512 | 54.43% | 1.085752 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.134542 | 823/1512 | 54.43% | 1.085461 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 7; keep 1 | 628/1116 | 56.27% | 1.134468 | 823/1512 | 54.43% | 1.085478 |
| Trim 0; estimator mix 0.75; global share 0.35; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.134416 | 823/1512 | 54.43% | 1.085537 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 5; keep 0.9375 | 626/1116 | 56.09% | 1.132695 | 819/1512 | 54.17% | 1.086532 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 5; keep 1 | 626/1116 | 56.09% | 1.132607 | 819/1512 | 54.17% | 1.086498 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 5; keep 1.0625 | 626/1116 | 56.09% | 1.132539 | 819/1512 | 54.17% | 1.086512 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 6; keep 0.9375 | 626/1116 | 56.09% | 1.132976 | 819/1512 | 54.17% | 1.086311 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 6; keep 1 | 626/1116 | 56.09% | 1.132889 | 819/1512 | 54.17% | 1.086278 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 6; keep 1.0625 | 626/1116 | 56.09% | 1.132821 | 819/1512 | 54.17% | 1.086292 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 7; keep 0.9375 | 626/1116 | 56.09% | 1.133455 | 819/1512 | 54.17% | 1.086091 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 7; keep 1 | 626/1116 | 56.09% | 1.133368 | 819/1512 | 54.17% | 1.086058 |
| Trim 0; estimator mix 0.75; global share 0.45; flip 7; keep 1.0625 | 626/1116 | 56.09% | 1.133300 | 819/1512 | 54.17% | 1.086071 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.132294 | 813/1512 | 53.77% | 1.087283 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 5; keep 1 | 628/1116 | 56.27% | 1.132189 | 813/1512 | 53.77% | 1.087220 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.132112 | 813/1512 | 53.77% | 1.087175 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.132329 | 813/1512 | 53.77% | 1.087121 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 6; keep 1 | 628/1116 | 56.27% | 1.132224 | 813/1512 | 53.77% | 1.087059 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.132146 | 813/1512 | 53.77% | 1.087014 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.132364 | 813/1512 | 53.77% | 1.086967 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 7; keep 1 | 628/1116 | 56.27% | 1.132258 | 813/1512 | 53.77% | 1.086904 |
| Trim 0; estimator mix 0.75; global share 0.55; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.132181 | 813/1512 | 53.77% | 1.086859 |
| Trim 0; estimator mix 1; global share 0.35; flip 5; keep 0.9375 | 623/1116 | 55.82% | 1.134692 | 816/1512 | 53.97% | 1.086170 |
| Trim 0; estimator mix 1; global share 0.35; flip 5; keep 1 | 623/1116 | 55.82% | 1.134693 | 816/1512 | 53.97% | 1.086161 |
| Trim 0; estimator mix 1; global share 0.35; flip 5; keep 1.0625 | 623/1116 | 55.82% | 1.134720 | 816/1512 | 53.97% | 1.086182 |
| Trim 0; estimator mix 1; global share 0.35; flip 6; keep 0.9375 | 623/1116 | 55.82% | 1.135518 | 816/1512 | 53.97% | 1.085915 |
| Trim 0; estimator mix 1; global share 0.35; flip 6; keep 1 | 623/1116 | 55.82% | 1.135519 | 816/1512 | 53.97% | 1.085906 |
| Trim 0; estimator mix 1; global share 0.35; flip 6; keep 1.0625 | 623/1116 | 55.82% | 1.135546 | 816/1512 | 53.97% | 1.085927 |
| Trim 0; estimator mix 1; global share 0.35; flip 7; keep 0.9375 | 623/1116 | 55.82% | 1.136393 | 816/1512 | 53.97% | 1.085815 |
| Trim 0; estimator mix 1; global share 0.35; flip 7; keep 1 | 623/1116 | 55.82% | 1.136394 | 816/1512 | 53.97% | 1.085807 |
| Trim 0; estimator mix 1; global share 0.35; flip 7; keep 1.0625 | 623/1116 | 55.82% | 1.136422 | 816/1512 | 53.97% | 1.085827 |
| Trim 0; estimator mix 1; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.133661 | 810/1512 | 53.57% | 1.086639 |
| Trim 0; estimator mix 1; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.133636 | 810/1512 | 53.57% | 1.086567 |
| Trim 0; estimator mix 1; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.133629 | 810/1512 | 53.57% | 1.086539 |
| Trim 0; estimator mix 1; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.134175 | 810/1512 | 53.57% | 1.086417 |
| Trim 0; estimator mix 1; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.134150 | 810/1512 | 53.57% | 1.086345 |
| Trim 0; estimator mix 1; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.134143 | 810/1512 | 53.57% | 1.086316 |
| Trim 0; estimator mix 1; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.134755 | 810/1512 | 53.57% | 1.086194 |
| Trim 0; estimator mix 1; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.134730 | 810/1512 | 53.57% | 1.086122 |
| Trim 0; estimator mix 1; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.134723 | 810/1512 | 53.57% | 1.086094 |
| Trim 0; estimator mix 1; global share 0.55; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.133278 | 808/1512 | 53.44% | 1.087199 |
| Trim 0; estimator mix 1; global share 0.55; flip 5; keep 1 | 617/1116 | 55.29% | 1.133227 | 808/1512 | 53.44% | 1.087134 |
| Trim 0; estimator mix 1; global share 0.55; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.133191 | 808/1512 | 53.44% | 1.087076 |
| Trim 0; estimator mix 1; global share 0.55; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.133378 | 808/1512 | 53.44% | 1.086986 |
| Trim 0; estimator mix 1; global share 0.55; flip 6; keep 1 | 617/1116 | 55.29% | 1.133327 | 808/1512 | 53.44% | 1.086920 |
| Trim 0; estimator mix 1; global share 0.55; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.133291 | 808/1512 | 53.44% | 1.086862 |
| Trim 0; estimator mix 1; global share 0.55; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.133477 | 808/1512 | 53.44% | 1.086795 |
| Trim 0; estimator mix 1; global share 0.55; flip 7; keep 1 | 617/1116 | 55.29% | 1.133426 | 808/1512 | 53.44% | 1.086730 |
| Trim 0; estimator mix 1; global share 0.55; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.133390 | 808/1512 | 53.44% | 1.086672 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130919 | 831/1512 | 54.96% | 1.085746 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.130784 | 831/1512 | 54.96% | 1.085877 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130733 | 831/1512 | 54.96% | 1.086048 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131209 | 831/1512 | 54.96% | 1.085589 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.131073 | 831/1512 | 54.96% | 1.085720 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131023 | 831/1512 | 54.96% | 1.085892 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131615 | 831/1512 | 54.96% | 1.085683 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131479 | 831/1512 | 54.96% | 1.085813 |
| Trim 0.05; estimator mix 0.25; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131429 | 831/1512 | 54.96% | 1.085985 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131035 | 834/1512 | 55.16% | 1.086420 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.130890 | 834/1512 | 55.16% | 1.086514 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130750 | 834/1512 | 55.16% | 1.086653 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131048 | 834/1512 | 55.16% | 1.086272 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.130902 | 834/1512 | 55.16% | 1.086367 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130762 | 834/1512 | 55.16% | 1.086506 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131194 | 834/1512 | 55.16% | 1.086231 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.131048 | 834/1512 | 55.16% | 1.086326 |
| Trim 0.05; estimator mix 0.25; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130909 | 834/1512 | 55.16% | 1.086465 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131199 | 811/1512 | 53.64% | 1.087428 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131054 | 811/1512 | 53.64% | 1.087468 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130915 | 811/1512 | 53.64% | 1.087569 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131213 | 811/1512 | 53.64% | 1.087241 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131069 | 811/1512 | 53.64% | 1.087281 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130930 | 811/1512 | 53.64% | 1.087382 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131235 | 811/1512 | 53.64% | 1.087053 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131090 | 811/1512 | 53.64% | 1.087093 |
| Trim 0.05; estimator mix 0.25; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130952 | 811/1512 | 53.64% | 1.087194 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.131821 | 832/1512 | 55.03% | 1.085739 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 5; keep 1 | 627/1116 | 56.18% | 1.131682 | 832/1512 | 55.03% | 1.085826 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.131558 | 832/1512 | 55.03% | 1.085951 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.132279 | 832/1512 | 55.03% | 1.085527 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 6; keep 1 | 627/1116 | 56.18% | 1.132140 | 832/1512 | 55.03% | 1.085614 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.132016 | 832/1512 | 55.03% | 1.085739 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.132737 | 832/1512 | 55.03% | 1.085437 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 7; keep 1 | 627/1116 | 56.18% | 1.132598 | 832/1512 | 55.03% | 1.085524 |
| Trim 0.05; estimator mix 0.5; global share 0.35; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.132474 | 832/1512 | 55.03% | 1.085649 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.131607 | 824/1512 | 54.50% | 1.086493 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 5; keep 1 | 632/1116 | 56.63% | 1.131467 | 824/1512 | 54.50% | 1.086533 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.131339 | 824/1512 | 54.50% | 1.086627 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.131604 | 824/1512 | 54.50% | 1.086275 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 6; keep 1 | 632/1116 | 56.63% | 1.131463 | 824/1512 | 54.50% | 1.086314 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.131336 | 824/1512 | 54.50% | 1.086409 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.131854 | 824/1512 | 54.50% | 1.086071 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 7; keep 1 | 632/1116 | 56.63% | 1.131713 | 824/1512 | 54.50% | 1.086111 |
| Trim 0.05; estimator mix 0.5; global share 0.45; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.131586 | 824/1512 | 54.50% | 1.086205 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131410 | 818/1512 | 54.10% | 1.087463 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131260 | 818/1512 | 54.10% | 1.087438 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.131121 | 818/1512 | 54.10% | 1.087480 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131365 | 818/1512 | 54.10% | 1.087285 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131216 | 818/1512 | 54.10% | 1.087261 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.131076 | 818/1512 | 54.10% | 1.087302 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131334 | 818/1512 | 54.10% | 1.087122 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131184 | 818/1512 | 54.10% | 1.087097 |
| Trim 0.05; estimator mix 0.5; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131044 | 818/1512 | 54.10% | 1.087139 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 5; keep 0.9375 | 617/1116 | 55.29% | 1.132960 | 820/1512 | 54.23% | 1.085904 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 5; keep 1 | 617/1116 | 55.29% | 1.132876 | 820/1512 | 54.23% | 1.085933 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 5; keep 1.0625 | 617/1116 | 55.29% | 1.132793 | 820/1512 | 54.23% | 1.086008 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 6; keep 0.9375 | 617/1116 | 55.29% | 1.133476 | 820/1512 | 54.23% | 1.085614 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 6; keep 1 | 617/1116 | 55.29% | 1.133392 | 820/1512 | 54.23% | 1.085643 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 6; keep 1.0625 | 617/1116 | 55.29% | 1.133309 | 820/1512 | 54.23% | 1.085718 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 7; keep 0.9375 | 617/1116 | 55.29% | 1.133991 | 820/1512 | 54.23% | 1.085347 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 7; keep 1 | 617/1116 | 55.29% | 1.133908 | 820/1512 | 54.23% | 1.085376 |
| Trim 0.05; estimator mix 0.75; global share 0.35; flip 7; keep 1.0625 | 617/1116 | 55.29% | 1.133825 | 820/1512 | 54.23% | 1.085451 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 5; keep 0.9375 | 615/1116 | 55.11% | 1.132442 | 822/1512 | 54.37% | 1.086643 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 5; keep 1 | 615/1116 | 55.11% | 1.132349 | 822/1512 | 54.37% | 1.086611 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 5; keep 1.0625 | 615/1116 | 55.11% | 1.132255 | 822/1512 | 54.37% | 1.086642 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 6; keep 0.9375 | 615/1116 | 55.11% | 1.132480 | 822/1512 | 54.37% | 1.086429 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 6; keep 1 | 615/1116 | 55.11% | 1.132386 | 822/1512 | 54.37% | 1.086397 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 6; keep 1.0625 | 615/1116 | 55.11% | 1.132292 | 822/1512 | 54.37% | 1.086428 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 7; keep 0.9375 | 615/1116 | 55.11% | 1.132852 | 822/1512 | 54.37% | 1.086215 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 7; keep 1 | 615/1116 | 55.11% | 1.132759 | 822/1512 | 54.37% | 1.086183 |
| Trim 0.05; estimator mix 0.75; global share 0.45; flip 7; keep 1.0625 | 615/1116 | 55.11% | 1.132665 | 822/1512 | 54.37% | 1.086214 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.131927 | 810/1512 | 53.57% | 1.087423 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 5; keep 1 | 630/1116 | 56.45% | 1.131810 | 810/1512 | 53.57% | 1.087378 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.131705 | 810/1512 | 53.57% | 1.087356 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.131874 | 810/1512 | 53.57% | 1.087242 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 6; keep 1 | 630/1116 | 56.45% | 1.131757 | 810/1512 | 53.57% | 1.087198 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.131651 | 810/1512 | 53.57% | 1.087175 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.131821 | 810/1512 | 53.57% | 1.087061 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 7; keep 1 | 630/1116 | 56.45% | 1.131704 | 810/1512 | 53.57% | 1.087017 |
| Trim 0.05; estimator mix 0.75; global share 0.55; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.131598 | 810/1512 | 53.57% | 1.086994 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 5; keep 0.9375 | 598/1116 | 53.58% | 1.134115 | 812/1512 | 53.70% | 1.086110 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 5; keep 1 | 598/1116 | 53.58% | 1.134070 | 812/1512 | 53.70% | 1.086060 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 5; keep 1.0625 | 598/1116 | 53.58% | 1.134038 | 812/1512 | 53.70% | 1.086080 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 6; keep 0.9375 | 598/1116 | 53.58% | 1.134687 | 812/1512 | 53.70% | 1.085833 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 6; keep 1 | 598/1116 | 53.58% | 1.134641 | 812/1512 | 53.70% | 1.085784 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 6; keep 1.0625 | 598/1116 | 53.58% | 1.134610 | 812/1512 | 53.70% | 1.085804 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 7; keep 0.9375 | 598/1116 | 53.58% | 1.135543 | 812/1512 | 53.70% | 1.085582 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 7; keep 1 | 598/1116 | 53.58% | 1.135498 | 812/1512 | 53.70% | 1.085533 |
| Trim 0.05; estimator mix 1; global share 0.35; flip 7; keep 1.0625 | 598/1116 | 53.58% | 1.135467 | 812/1512 | 53.70% | 1.085553 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 5; keep 0.9375 | 607/1116 | 54.39% | 1.133364 | 807/1512 | 53.37% | 1.086654 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 5; keep 1 | 607/1116 | 54.39% | 1.133283 | 807/1512 | 53.37% | 1.086593 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 5; keep 1.0625 | 607/1116 | 54.39% | 1.133214 | 807/1512 | 53.37% | 1.086553 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 6; keep 0.9375 | 607/1116 | 54.39% | 1.133539 | 807/1512 | 53.37% | 1.086420 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 6; keep 1 | 607/1116 | 54.39% | 1.133458 | 807/1512 | 53.37% | 1.086359 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 6; keep 1.0625 | 607/1116 | 54.39% | 1.133388 | 807/1512 | 53.37% | 1.086319 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 7; keep 0.9375 | 607/1116 | 54.39% | 1.133964 | 807/1512 | 53.37% | 1.086186 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 7; keep 1 | 607/1116 | 54.39% | 1.133883 | 807/1512 | 53.37% | 1.086125 |
| Trim 0.05; estimator mix 1; global share 0.45; flip 7; keep 1.0625 | 607/1116 | 54.39% | 1.133813 | 807/1512 | 53.37% | 1.086085 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.132392 | 812/1512 | 53.70% | 1.087399 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 5; keep 1 | 611/1116 | 54.75% | 1.132286 | 812/1512 | 53.70% | 1.087338 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.132194 | 812/1512 | 53.70% | 1.087296 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.132309 | 812/1512 | 53.70% | 1.087147 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 6; keep 1 | 611/1116 | 54.75% | 1.132204 | 812/1512 | 53.70% | 1.087087 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.132112 | 812/1512 | 53.70% | 1.087045 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.132227 | 812/1512 | 53.70% | 1.086970 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 7; keep 1 | 611/1116 | 54.75% | 1.132122 | 812/1512 | 53.70% | 1.086909 |
| Trim 0.05; estimator mix 1; global share 0.55; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.132030 | 812/1512 | 53.70% | 1.086868 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131081 | 831/1512 | 54.96% | 1.085859 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.130986 | 831/1512 | 54.96% | 1.086007 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130960 | 831/1512 | 54.96% | 1.086183 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131301 | 831/1512 | 54.96% | 1.085759 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.131206 | 831/1512 | 54.96% | 1.085908 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131181 | 831/1512 | 54.96% | 1.086083 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131692 | 831/1512 | 54.96% | 1.085960 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131598 | 831/1512 | 54.96% | 1.086108 |
| Trim 0.1; estimator mix 0.25; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131572 | 831/1512 | 54.96% | 1.086284 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131159 | 834/1512 | 55.16% | 1.086524 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 5; keep 1 | 638/1116 | 57.17% | 1.131020 | 834/1512 | 55.16% | 1.086633 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130900 | 834/1512 | 55.16% | 1.086787 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131152 | 834/1512 | 55.16% | 1.086408 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 6; keep 1 | 638/1116 | 57.17% | 1.131014 | 834/1512 | 55.16% | 1.086517 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130893 | 834/1512 | 55.16% | 1.086672 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131243 | 834/1512 | 55.16% | 1.086411 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 7; keep 1 | 638/1116 | 57.17% | 1.131104 | 834/1512 | 55.16% | 1.086520 |
| Trim 0.1; estimator mix 0.25; global share 0.45; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130983 | 834/1512 | 55.16% | 1.086674 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.131328 | 815/1512 | 53.90% | 1.087645 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 5; keep 1 | 635/1116 | 56.90% | 1.131189 | 815/1512 | 53.90% | 1.087708 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.131056 | 815/1512 | 53.90% | 1.087825 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.131300 | 815/1512 | 53.90% | 1.087499 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 6; keep 1 | 635/1116 | 56.90% | 1.131160 | 815/1512 | 53.90% | 1.087562 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.131027 | 815/1512 | 53.90% | 1.087679 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131313 | 815/1512 | 53.90% | 1.087355 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 7; keep 1 | 635/1116 | 56.90% | 1.131174 | 815/1512 | 53.90% | 1.087418 |
| Trim 0.1; estimator mix 0.25; global share 0.55; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131041 | 815/1512 | 53.90% | 1.087535 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 5; keep 0.9375 | 620/1116 | 55.56% | 1.132373 | 831/1512 | 54.96% | 1.085889 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 5; keep 1 | 620/1116 | 55.56% | 1.132258 | 831/1512 | 54.96% | 1.085997 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 5; keep 1.0625 | 620/1116 | 55.56% | 1.132179 | 831/1512 | 54.96% | 1.086153 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 6; keep 0.9375 | 620/1116 | 55.56% | 1.132780 | 831/1512 | 54.96% | 1.085748 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 6; keep 1 | 620/1116 | 55.56% | 1.132666 | 831/1512 | 54.96% | 1.085855 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 6; keep 1.0625 | 620/1116 | 55.56% | 1.132586 | 831/1512 | 54.96% | 1.086012 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 7; keep 0.9375 | 620/1116 | 55.56% | 1.133220 | 831/1512 | 54.96% | 1.085740 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 7; keep 1 | 620/1116 | 55.56% | 1.133105 | 831/1512 | 54.96% | 1.085847 |
| Trim 0.1; estimator mix 0.5; global share 0.35; flip 7; keep 1.0625 | 620/1116 | 55.56% | 1.133026 | 831/1512 | 54.96% | 1.086004 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 5; keep 0.9375 | 621/1116 | 55.65% | 1.132131 | 831/1512 | 54.96% | 1.086633 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 5; keep 1 | 621/1116 | 55.65% | 1.132000 | 831/1512 | 54.96% | 1.086715 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 5; keep 1.0625 | 621/1116 | 55.65% | 1.131882 | 831/1512 | 54.96% | 1.086833 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 6; keep 0.9375 | 621/1116 | 55.65% | 1.132117 | 831/1512 | 54.96% | 1.086465 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 6; keep 1 | 621/1116 | 55.65% | 1.131986 | 831/1512 | 54.96% | 1.086547 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 6; keep 1.0625 | 621/1116 | 55.65% | 1.131868 | 831/1512 | 54.96% | 1.086665 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 7; keep 0.9375 | 621/1116 | 55.65% | 1.132261 | 831/1512 | 54.96% | 1.086373 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 7; keep 1 | 621/1116 | 55.65% | 1.132130 | 831/1512 | 54.96% | 1.086455 |
| Trim 0.1; estimator mix 0.5; global share 0.45; flip 7; keep 1.0625 | 621/1116 | 55.65% | 1.132011 | 831/1512 | 54.96% | 1.086573 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 5; keep 0.9375 | 629/1116 | 56.36% | 1.131986 | 814/1512 | 53.84% | 1.087776 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 5; keep 1 | 629/1116 | 56.36% | 1.131851 | 814/1512 | 53.84% | 1.087792 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 5; keep 1.0625 | 629/1116 | 56.36% | 1.131720 | 814/1512 | 53.84% | 1.087878 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 6; keep 0.9375 | 629/1116 | 56.36% | 1.131880 | 814/1512 | 53.84% | 1.087652 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 6; keep 1 | 629/1116 | 56.36% | 1.131745 | 814/1512 | 53.84% | 1.087668 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 6; keep 1.0625 | 629/1116 | 56.36% | 1.131613 | 814/1512 | 53.84% | 1.087754 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 7; keep 0.9375 | 629/1116 | 56.36% | 1.131832 | 814/1512 | 53.84% | 1.087529 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 7; keep 1 | 629/1116 | 56.36% | 1.131697 | 814/1512 | 53.84% | 1.087544 |
| Trim 0.1; estimator mix 0.5; global share 0.55; flip 7; keep 1.0625 | 629/1116 | 56.36% | 1.131566 | 814/1512 | 53.84% | 1.087630 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.133469 | 829/1512 | 54.83% | 1.086007 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 5; keep 1 | 611/1116 | 54.75% | 1.133423 | 829/1512 | 54.83% | 1.086075 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.133380 | 829/1512 | 54.83% | 1.086194 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.133986 | 829/1512 | 54.83% | 1.085819 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 6; keep 1 | 611/1116 | 54.75% | 1.133940 | 829/1512 | 54.83% | 1.085887 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.133897 | 829/1512 | 54.83% | 1.086006 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.134503 | 829/1512 | 54.83% | 1.085747 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 7; keep 1 | 611/1116 | 54.75% | 1.134457 | 829/1512 | 54.83% | 1.085815 |
| Trim 0.1; estimator mix 0.75; global share 0.35; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.134414 | 829/1512 | 54.83% | 1.085934 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 5; keep 0.9375 | 612/1116 | 54.84% | 1.132893 | 819/1512 | 54.17% | 1.086785 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 5; keep 1 | 612/1116 | 54.84% | 1.132824 | 819/1512 | 54.17% | 1.086811 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 5; keep 1.0625 | 612/1116 | 54.84% | 1.132762 | 819/1512 | 54.17% | 1.086899 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 6; keep 0.9375 | 612/1116 | 54.84% | 1.132920 | 819/1512 | 54.17% | 1.086582 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 6; keep 1 | 612/1116 | 54.84% | 1.132850 | 819/1512 | 54.17% | 1.086608 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 6; keep 1.0625 | 612/1116 | 54.84% | 1.132788 | 819/1512 | 54.17% | 1.086695 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 7; keep 0.9375 | 612/1116 | 54.84% | 1.133174 | 819/1512 | 54.17% | 1.086411 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 7; keep 1 | 612/1116 | 54.84% | 1.133104 | 819/1512 | 54.17% | 1.086436 |
| Trim 0.1; estimator mix 0.75; global share 0.45; flip 7; keep 1.0625 | 612/1116 | 54.84% | 1.133042 | 819/1512 | 54.17% | 1.086524 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 5; keep 0.9375 | 612/1116 | 54.84% | 1.132598 | 810/1512 | 53.57% | 1.087897 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 5; keep 1 | 612/1116 | 54.84% | 1.132484 | 810/1512 | 53.57% | 1.087873 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 5; keep 1.0625 | 612/1116 | 54.84% | 1.132385 | 810/1512 | 53.57% | 1.087905 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 6; keep 0.9375 | 612/1116 | 54.84% | 1.132490 | 810/1512 | 53.57% | 1.087789 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 6; keep 1 | 612/1116 | 54.84% | 1.132376 | 810/1512 | 53.57% | 1.087765 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 6; keep 1.0625 | 612/1116 | 54.84% | 1.132278 | 810/1512 | 53.57% | 1.087796 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 7; keep 0.9375 | 612/1116 | 54.84% | 1.132464 | 810/1512 | 53.57% | 1.087680 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 7; keep 1 | 612/1116 | 54.84% | 1.132350 | 810/1512 | 53.57% | 1.087656 |
| Trim 0.1; estimator mix 0.75; global share 0.55; flip 7; keep 1.0625 | 612/1116 | 54.84% | 1.132251 | 810/1512 | 53.57% | 1.087688 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 5; keep 0.9375 | 597/1116 | 53.49% | 1.135124 | 818/1512 | 54.10% | 1.086186 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 5; keep 1 | 597/1116 | 53.49% | 1.135164 | 818/1512 | 54.10% | 1.086225 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 5; keep 1.0625 | 597/1116 | 53.49% | 1.135213 | 818/1512 | 54.10% | 1.086302 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 6; keep 0.9375 | 597/1116 | 53.49% | 1.135767 | 818/1512 | 54.10% | 1.085964 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 6; keep 1 | 597/1116 | 53.49% | 1.135807 | 818/1512 | 54.10% | 1.086002 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 6; keep 1.0625 | 597/1116 | 53.49% | 1.135856 | 818/1512 | 54.10% | 1.086079 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 7; keep 0.9375 | 597/1116 | 53.49% | 1.136415 | 818/1512 | 54.10% | 1.085774 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 7; keep 1 | 597/1116 | 53.49% | 1.136455 | 818/1512 | 54.10% | 1.085812 |
| Trim 0.1; estimator mix 1; global share 0.35; flip 7; keep 1.0625 | 597/1116 | 53.49% | 1.136504 | 818/1512 | 54.10% | 1.085890 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 5; keep 0.9375 | 597/1116 | 53.49% | 1.134401 | 819/1512 | 54.17% | 1.086956 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 5; keep 1 | 597/1116 | 53.49% | 1.134385 | 819/1512 | 54.17% | 1.086933 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 5; keep 1.0625 | 597/1116 | 53.49% | 1.134375 | 819/1512 | 54.17% | 1.086983 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 6; keep 0.9375 | 597/1116 | 53.49% | 1.134515 | 819/1512 | 54.17% | 1.086774 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 6; keep 1 | 597/1116 | 53.49% | 1.134499 | 819/1512 | 54.17% | 1.086750 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 6; keep 1.0625 | 597/1116 | 53.49% | 1.134489 | 819/1512 | 54.17% | 1.086801 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 7; keep 0.9375 | 597/1116 | 53.49% | 1.134927 | 819/1512 | 54.17% | 1.086617 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 7; keep 1 | 597/1116 | 53.49% | 1.134911 | 819/1512 | 54.17% | 1.086593 |
| Trim 0.1; estimator mix 1; global share 0.45; flip 7; keep 1.0625 | 597/1116 | 53.49% | 1.134901 | 819/1512 | 54.17% | 1.086643 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.133477 | 806/1512 | 53.31% | 1.087908 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 5; keep 1 | 600/1116 | 53.76% | 1.133402 | 806/1512 | 53.31% | 1.087861 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.133342 | 806/1512 | 53.31% | 1.087849 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.133356 | 806/1512 | 53.31% | 1.087794 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 6; keep 1 | 600/1116 | 53.76% | 1.133280 | 806/1512 | 53.31% | 1.087747 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.133220 | 806/1512 | 53.31% | 1.087735 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.133337 | 806/1512 | 53.31% | 1.087679 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 7; keep 1 | 600/1116 | 53.76% | 1.133261 | 806/1512 | 53.31% | 1.087632 |
| Trim 0.1; estimator mix 1; global share 0.55; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.133202 | 806/1512 | 53.31% | 1.087621 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131289 | 831/1512 | 54.96% | 1.086136 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.131211 | 831/1512 | 54.96% | 1.086316 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131191 | 831/1512 | 54.96% | 1.086516 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131541 | 831/1512 | 54.96% | 1.086026 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.131463 | 831/1512 | 54.96% | 1.086205 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131443 | 831/1512 | 54.96% | 1.086406 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131967 | 831/1512 | 54.96% | 1.086211 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.131889 | 831/1512 | 54.96% | 1.086391 |
| Trim 0.2; estimator mix 0.25; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131869 | 831/1512 | 54.96% | 1.086591 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131390 | 831/1512 | 54.96% | 1.086819 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.131257 | 831/1512 | 54.96% | 1.086958 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131132 | 831/1512 | 54.96% | 1.087141 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131434 | 831/1512 | 54.96% | 1.086659 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.131301 | 831/1512 | 54.96% | 1.086798 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131176 | 831/1512 | 54.96% | 1.086981 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.131579 | 831/1512 | 54.96% | 1.086724 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.131446 | 831/1512 | 54.96% | 1.086863 |
| Trim 0.2; estimator mix 0.25; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131321 | 831/1512 | 54.96% | 1.087046 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131537 | 814/1512 | 53.84% | 1.087950 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 5; keep 1 | 638/1116 | 57.17% | 1.131401 | 814/1512 | 53.84% | 1.088042 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131275 | 814/1512 | 53.84% | 1.088187 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131587 | 814/1512 | 53.84% | 1.087834 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 6; keep 1 | 638/1116 | 57.17% | 1.131451 | 814/1512 | 53.84% | 1.087926 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131326 | 814/1512 | 53.84% | 1.088071 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131637 | 814/1512 | 53.84% | 1.087750 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 7; keep 1 | 638/1116 | 57.17% | 1.131502 | 814/1512 | 53.84% | 1.087842 |
| Trim 0.2; estimator mix 0.25; global share 0.55; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131376 | 814/1512 | 53.84% | 1.087987 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.132721 | 829/1512 | 54.83% | 1.086536 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 5; keep 1 | 628/1116 | 56.27% | 1.132618 | 829/1512 | 54.83% | 1.086710 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.132536 | 829/1512 | 54.83% | 1.086907 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.133166 | 829/1512 | 54.83% | 1.086387 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 6; keep 1 | 628/1116 | 56.27% | 1.133062 | 829/1512 | 54.83% | 1.086561 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.132980 | 829/1512 | 54.83% | 1.086758 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.133695 | 829/1512 | 54.83% | 1.086447 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 7; keep 1 | 628/1116 | 56.27% | 1.133592 | 829/1512 | 54.83% | 1.086621 |
| Trim 0.2; estimator mix 0.5; global share 0.35; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.133510 | 829/1512 | 54.83% | 1.086818 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.132546 | 823/1512 | 54.43% | 1.087236 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 5; keep 1 | 628/1116 | 56.27% | 1.132423 | 823/1512 | 54.43% | 1.087365 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.132303 | 823/1512 | 54.43% | 1.087542 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.132636 | 823/1512 | 54.43% | 1.087051 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 6; keep 1 | 628/1116 | 56.27% | 1.132513 | 823/1512 | 54.43% | 1.087180 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.132393 | 823/1512 | 54.43% | 1.087356 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.132910 | 823/1512 | 54.43% | 1.087009 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 7; keep 1 | 628/1116 | 56.27% | 1.132788 | 823/1512 | 54.43% | 1.087137 |
| Trim 0.2; estimator mix 0.5; global share 0.45; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.132667 | 823/1512 | 54.43% | 1.087314 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 5; keep 0.9375 | 631/1116 | 56.54% | 1.132455 | 803/1512 | 53.11% | 1.088301 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 5; keep 1 | 631/1116 | 56.54% | 1.132313 | 803/1512 | 53.11% | 1.088378 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 5; keep 1.0625 | 631/1116 | 56.54% | 1.132191 | 803/1512 | 53.11% | 1.088514 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 6; keep 0.9375 | 631/1116 | 56.54% | 1.132516 | 803/1512 | 53.11% | 1.088227 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 6; keep 1 | 631/1116 | 56.54% | 1.132374 | 803/1512 | 53.11% | 1.088304 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 6; keep 1.0625 | 631/1116 | 56.54% | 1.132252 | 803/1512 | 53.11% | 1.088440 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 7; keep 0.9375 | 631/1116 | 56.54% | 1.132578 | 803/1512 | 53.11% | 1.088177 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 7; keep 1 | 631/1116 | 56.54% | 1.132436 | 803/1512 | 53.11% | 1.088254 |
| Trim 0.2; estimator mix 0.5; global share 0.55; flip 7; keep 1.0625 | 631/1116 | 56.54% | 1.132313 | 803/1512 | 53.11% | 1.088390 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 5; keep 0.9375 | 610/1116 | 54.66% | 1.134429 | 821/1512 | 54.30% | 1.087035 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 5; keep 1 | 610/1116 | 54.66% | 1.134337 | 821/1512 | 54.30% | 1.087204 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 5; keep 1.0625 | 610/1116 | 54.66% | 1.134258 | 821/1512 | 54.30% | 1.087406 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 6; keep 0.9375 | 610/1116 | 54.66% | 1.135093 | 821/1512 | 54.30% | 1.086889 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 6; keep 1 | 610/1116 | 54.66% | 1.135001 | 821/1512 | 54.30% | 1.087058 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 6; keep 1.0625 | 610/1116 | 54.66% | 1.134921 | 821/1512 | 54.30% | 1.087260 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 7; keep 0.9375 | 610/1116 | 54.66% | 1.135756 | 821/1512 | 54.30% | 1.086910 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 7; keep 1 | 610/1116 | 54.66% | 1.135664 | 821/1512 | 54.30% | 1.087079 |
| Trim 0.2; estimator mix 0.75; global share 0.35; flip 7; keep 1.0625 | 610/1116 | 54.66% | 1.135585 | 821/1512 | 54.30% | 1.087281 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 5; keep 0.9375 | 610/1116 | 54.66% | 1.134112 | 810/1512 | 53.57% | 1.087569 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 5; keep 1 | 610/1116 | 54.66% | 1.134004 | 810/1512 | 53.57% | 1.087687 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 5; keep 1.0625 | 610/1116 | 54.66% | 1.133897 | 810/1512 | 53.57% | 1.087854 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 6; keep 0.9375 | 610/1116 | 54.66% | 1.134304 | 810/1512 | 53.57% | 1.087419 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 6; keep 1 | 610/1116 | 54.66% | 1.134195 | 810/1512 | 53.57% | 1.087537 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 6; keep 1.0625 | 610/1116 | 54.66% | 1.134089 | 810/1512 | 53.57% | 1.087704 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 7; keep 0.9375 | 610/1116 | 54.66% | 1.134765 | 810/1512 | 53.57% | 1.087392 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 7; keep 1 | 610/1116 | 54.66% | 1.134656 | 810/1512 | 53.57% | 1.087510 |
| Trim 0.2; estimator mix 0.75; global share 0.45; flip 7; keep 1.0625 | 610/1116 | 54.66% | 1.134550 | 810/1512 | 53.57% | 1.087677 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 5; keep 0.9375 | 614/1116 | 55.02% | 1.133897 | 797/1512 | 52.71% | 1.088498 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 5; keep 1 | 614/1116 | 55.02% | 1.133762 | 797/1512 | 52.71% | 1.088559 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 5; keep 1.0625 | 614/1116 | 55.02% | 1.133634 | 797/1512 | 52.71% | 1.088675 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 6; keep 0.9375 | 614/1116 | 55.02% | 1.134039 | 797/1512 | 52.71% | 1.088438 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 6; keep 1 | 614/1116 | 55.02% | 1.133904 | 797/1512 | 52.71% | 1.088499 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 6; keep 1.0625 | 614/1116 | 55.02% | 1.133776 | 797/1512 | 52.71% | 1.088615 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 7; keep 0.9375 | 614/1116 | 55.02% | 1.134181 | 797/1512 | 52.71% | 1.088394 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 7; keep 1 | 614/1116 | 55.02% | 1.134046 | 797/1512 | 52.71% | 1.088455 |
| Trim 0.2; estimator mix 0.75; global share 0.55; flip 7; keep 1.0625 | 614/1116 | 55.02% | 1.133918 | 797/1512 | 52.71% | 1.088571 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136515 | 812/1512 | 53.70% | 1.087275 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 5; keep 1 | 600/1116 | 53.76% | 1.136522 | 812/1512 | 53.70% | 1.087443 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136534 | 812/1512 | 53.70% | 1.087636 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.137333 | 812/1512 | 53.70% | 1.087145 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 6; keep 1 | 600/1116 | 53.76% | 1.137340 | 812/1512 | 53.70% | 1.087313 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.137352 | 812/1512 | 53.70% | 1.087506 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.138172 | 812/1512 | 53.70% | 1.087184 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 7; keep 1 | 600/1116 | 53.76% | 1.138178 | 812/1512 | 53.70% | 1.087352 |
| Trim 0.2; estimator mix 1; global share 0.35; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.138191 | 812/1512 | 53.70% | 1.087545 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 5; keep 0.9375 | 599/1116 | 53.67% | 1.136112 | 808/1512 | 53.44% | 1.087729 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 5; keep 1 | 599/1116 | 53.67% | 1.136074 | 808/1512 | 53.44% | 1.087831 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 5; keep 1.0625 | 599/1116 | 53.67% | 1.136047 | 808/1512 | 53.44% | 1.087988 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 6; keep 0.9375 | 599/1116 | 53.67% | 1.136462 | 808/1512 | 53.44% | 1.087565 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 6; keep 1 | 599/1116 | 53.67% | 1.136424 | 808/1512 | 53.44% | 1.087667 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 6; keep 1.0625 | 599/1116 | 53.67% | 1.136397 | 808/1512 | 53.44% | 1.087824 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 7; keep 0.9375 | 599/1116 | 53.67% | 1.137156 | 808/1512 | 53.44% | 1.087535 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 7; keep 1 | 599/1116 | 53.67% | 1.137118 | 808/1512 | 53.44% | 1.087637 |
| Trim 0.2; estimator mix 1; global share 0.45; flip 7; keep 1.0625 | 599/1116 | 53.67% | 1.137091 | 808/1512 | 53.44% | 1.087794 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.135525 | 793/1512 | 52.45% | 1.088625 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 5; keep 1 | 600/1116 | 53.76% | 1.135454 | 793/1512 | 52.45% | 1.088668 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.135385 | 793/1512 | 52.45% | 1.088768 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.135781 | 793/1512 | 52.45% | 1.088564 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 6; keep 1 | 600/1116 | 53.76% | 1.135711 | 793/1512 | 52.45% | 1.088607 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.135642 | 793/1512 | 52.45% | 1.088707 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.136038 | 793/1512 | 52.45% | 1.088511 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 7; keep 1 | 600/1116 | 53.76% | 1.135968 | 793/1512 | 52.45% | 1.088554 |
| Trim 0.2; estimator mix 1; global share 0.55; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.135898 | 793/1512 | 52.45% | 1.088654 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131526 | 831/1512 | 54.96% | 1.086359 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 5; keep 1 | 639/1116 | 57.26% | 1.131489 | 831/1512 | 54.96% | 1.086552 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131486 | 831/1512 | 54.96% | 1.086774 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.132002 | 831/1512 | 54.96% | 1.086262 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 6; keep 1 | 639/1116 | 57.26% | 1.131965 | 831/1512 | 54.96% | 1.086455 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131962 | 831/1512 | 54.96% | 1.086677 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.132491 | 831/1512 | 54.96% | 1.086426 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 7; keep 1 | 639/1116 | 57.26% | 1.132453 | 831/1512 | 54.96% | 1.086620 |
| Trim 0.3; estimator mix 0.25; global share 0.35; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.132451 | 831/1512 | 54.96% | 1.086842 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.131626 | 827/1512 | 54.70% | 1.087099 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 5; keep 1 | 639/1116 | 57.26% | 1.131497 | 827/1512 | 54.70% | 1.087262 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.131375 | 827/1512 | 54.70% | 1.087471 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.131702 | 827/1512 | 54.70% | 1.086926 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 6; keep 1 | 639/1116 | 57.26% | 1.131573 | 827/1512 | 54.70% | 1.087090 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.131451 | 827/1512 | 54.70% | 1.087299 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.132112 | 827/1512 | 54.70% | 1.086996 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 7; keep 1 | 639/1116 | 57.26% | 1.131983 | 827/1512 | 54.70% | 1.087160 |
| Trim 0.3; estimator mix 0.25; global share 0.45; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.131862 | 827/1512 | 54.70% | 1.087369 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.131747 | 814/1512 | 53.84% | 1.088195 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 5; keep 1 | 637/1116 | 57.08% | 1.131623 | 814/1512 | 53.84% | 1.088317 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.131503 | 814/1512 | 53.84% | 1.088482 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.131822 | 814/1512 | 53.84% | 1.088101 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 6; keep 1 | 637/1116 | 57.08% | 1.131698 | 814/1512 | 53.84% | 1.088224 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.131578 | 814/1512 | 53.84% | 1.088389 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.131897 | 814/1512 | 53.84% | 1.088062 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 7; keep 1 | 637/1116 | 57.08% | 1.131773 | 814/1512 | 53.84% | 1.088184 |
| Trim 0.3; estimator mix 0.25; global share 0.55; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.131653 | 814/1512 | 53.84% | 1.088349 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 5; keep 0.9375 | 622/1116 | 55.73% | 1.133356 | 817/1512 | 54.03% | 1.087135 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 5; keep 1 | 622/1116 | 55.73% | 1.133291 | 817/1512 | 54.03% | 1.087352 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 5; keep 1.0625 | 622/1116 | 55.73% | 1.133240 | 817/1512 | 54.03% | 1.087589 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 6; keep 0.9375 | 622/1116 | 55.73% | 1.133966 | 817/1512 | 54.03% | 1.086990 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 6; keep 1 | 622/1116 | 55.73% | 1.133900 | 817/1512 | 54.03% | 1.087206 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 6; keep 1.0625 | 622/1116 | 55.73% | 1.133849 | 817/1512 | 54.03% | 1.087443 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 7; keep 0.9375 | 622/1116 | 55.73% | 1.134590 | 817/1512 | 54.03% | 1.087081 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 7; keep 1 | 622/1116 | 55.73% | 1.134525 | 817/1512 | 54.03% | 1.087297 |
| Trim 0.3; estimator mix 0.5; global share 0.35; flip 7; keep 1.0625 | 622/1116 | 55.73% | 1.134474 | 817/1512 | 54.03% | 1.087534 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.133051 | 810/1512 | 53.57% | 1.087712 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 5; keep 1 | 625/1116 | 56.00% | 1.132934 | 810/1512 | 53.57% | 1.087890 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.132818 | 810/1512 | 53.57% | 1.088115 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.133451 | 810/1512 | 53.57% | 1.087564 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 6; keep 1 | 625/1116 | 56.00% | 1.133334 | 810/1512 | 53.57% | 1.087741 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.133217 | 810/1512 | 53.57% | 1.087967 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.134001 | 810/1512 | 53.57% | 1.087639 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 7; keep 1 | 625/1116 | 56.00% | 1.133884 | 810/1512 | 53.57% | 1.087816 |
| Trim 0.3; estimator mix 0.5; global share 0.45; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.133768 | 810/1512 | 53.57% | 1.088042 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 5; keep 0.9375 | 625/1116 | 56.00% | 1.132927 | 802/1512 | 53.04% | 1.088563 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 5; keep 1 | 625/1116 | 56.00% | 1.132802 | 802/1512 | 53.04% | 1.088697 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 5; keep 1.0625 | 625/1116 | 56.00% | 1.132687 | 802/1512 | 53.04% | 1.088878 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 6; keep 0.9375 | 625/1116 | 56.00% | 1.133046 | 802/1512 | 53.04% | 1.088496 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 6; keep 1 | 625/1116 | 56.00% | 1.132921 | 802/1512 | 53.04% | 1.088630 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 6; keep 1.0625 | 625/1116 | 56.00% | 1.132806 | 802/1512 | 53.04% | 1.088811 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 7; keep 0.9375 | 625/1116 | 56.00% | 1.133254 | 802/1512 | 53.04% | 1.088486 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 7; keep 1 | 625/1116 | 56.00% | 1.133129 | 802/1512 | 53.04% | 1.088620 |
| Trim 0.3; estimator mix 0.5; global share 0.55; flip 7; keep 1.0625 | 625/1116 | 56.00% | 1.133014 | 802/1512 | 53.04% | 1.088801 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 5; keep 0.9375 | 611/1116 | 54.75% | 1.134990 | 809/1512 | 53.51% | 1.087566 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 5; keep 1 | 611/1116 | 54.75% | 1.134958 | 809/1512 | 53.51% | 1.087799 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 5; keep 1.0625 | 611/1116 | 54.75% | 1.134959 | 809/1512 | 53.51% | 1.088048 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 6; keep 0.9375 | 611/1116 | 54.75% | 1.135769 | 809/1512 | 53.51% | 1.087452 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 6; keep 1 | 611/1116 | 54.75% | 1.135737 | 809/1512 | 53.51% | 1.087685 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 6; keep 1.0625 | 611/1116 | 54.75% | 1.135738 | 809/1512 | 53.51% | 1.087934 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 7; keep 0.9375 | 611/1116 | 54.75% | 1.136548 | 809/1512 | 53.51% | 1.087549 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 7; keep 1 | 611/1116 | 54.75% | 1.136516 | 809/1512 | 53.51% | 1.087782 |
| Trim 0.3; estimator mix 0.75; global share 0.35; flip 7; keep 1.0625 | 611/1116 | 54.75% | 1.136517 | 809/1512 | 53.51% | 1.088031 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 5; keep 0.9375 | 613/1116 | 54.93% | 1.134543 | 808/1512 | 53.44% | 1.087982 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 5; keep 1 | 613/1116 | 54.93% | 1.134459 | 808/1512 | 53.44% | 1.088170 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 5; keep 1.0625 | 613/1116 | 54.93% | 1.134380 | 808/1512 | 53.44% | 1.088405 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 6; keep 0.9375 | 613/1116 | 54.93% | 1.135221 | 808/1512 | 53.44% | 1.087834 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 6; keep 1 | 613/1116 | 54.93% | 1.135137 | 808/1512 | 53.44% | 1.088022 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 6; keep 1.0625 | 613/1116 | 54.93% | 1.135058 | 808/1512 | 53.44% | 1.088257 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 7; keep 0.9375 | 613/1116 | 54.93% | 1.135899 | 808/1512 | 53.44% | 1.087890 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 7; keep 1 | 613/1116 | 54.93% | 1.135815 | 808/1512 | 53.44% | 1.088077 |
| Trim 0.3; estimator mix 0.75; global share 0.45; flip 7; keep 1.0625 | 613/1116 | 54.93% | 1.135736 | 808/1512 | 53.44% | 1.088313 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 5; keep 0.9375 | 618/1116 | 55.38% | 1.134438 | 797/1512 | 52.71% | 1.088827 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 5; keep 1 | 618/1116 | 55.38% | 1.134330 | 797/1512 | 52.71% | 1.088972 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 5; keep 1.0625 | 618/1116 | 55.38% | 1.134238 | 797/1512 | 52.71% | 1.089171 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 6; keep 0.9375 | 618/1116 | 55.38% | 1.134653 | 797/1512 | 52.71% | 1.088769 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 6; keep 1 | 618/1116 | 55.38% | 1.134546 | 797/1512 | 52.71% | 1.088914 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 6; keep 1.0625 | 618/1116 | 55.38% | 1.134453 | 797/1512 | 52.71% | 1.089113 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 7; keep 0.9375 | 618/1116 | 55.38% | 1.135210 | 797/1512 | 52.71% | 1.088777 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 7; keep 1 | 618/1116 | 55.38% | 1.135102 | 797/1512 | 52.71% | 1.088922 |
| Trim 0.3; estimator mix 0.75; global share 0.55; flip 7; keep 1.0625 | 618/1116 | 55.38% | 1.135010 | 797/1512 | 52.71% | 1.089121 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 5; keep 0.9375 | 602/1116 | 53.94% | 1.137327 | 807/1512 | 53.37% | 1.087826 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 5; keep 1 | 602/1116 | 53.94% | 1.137357 | 807/1512 | 53.37% | 1.088084 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 5; keep 1.0625 | 602/1116 | 53.94% | 1.137429 | 807/1512 | 53.37% | 1.088366 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 6; keep 0.9375 | 602/1116 | 53.94% | 1.138301 | 807/1512 | 53.37% | 1.087712 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 6; keep 1 | 602/1116 | 53.94% | 1.138331 | 807/1512 | 53.37% | 1.087970 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 6; keep 1.0625 | 602/1116 | 53.94% | 1.138403 | 807/1512 | 53.37% | 1.088252 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 7; keep 0.9375 | 602/1116 | 53.94% | 1.139275 | 807/1512 | 53.37% | 1.087784 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 7; keep 1 | 602/1116 | 53.94% | 1.139305 | 807/1512 | 53.37% | 1.088042 |
| Trim 0.3; estimator mix 1; global share 0.35; flip 7; keep 1.0625 | 602/1116 | 53.94% | 1.139377 | 807/1512 | 53.37% | 1.088324 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 5; keep 0.9375 | 600/1116 | 53.76% | 1.136682 | 806/1512 | 53.31% | 1.088242 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 5; keep 1 | 600/1116 | 53.76% | 1.136676 | 806/1512 | 53.31% | 1.088457 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 5; keep 1.0625 | 600/1116 | 53.76% | 1.136682 | 806/1512 | 53.31% | 1.088722 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 6; keep 0.9375 | 600/1116 | 53.76% | 1.137532 | 806/1512 | 53.31% | 1.088091 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 6; keep 1 | 600/1116 | 53.76% | 1.137526 | 806/1512 | 53.31% | 1.088306 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 6; keep 1.0625 | 600/1116 | 53.76% | 1.137531 | 806/1512 | 53.31% | 1.088572 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 7; keep 0.9375 | 600/1116 | 53.76% | 1.138381 | 806/1512 | 53.31% | 1.088119 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 7; keep 1 | 600/1116 | 53.76% | 1.138375 | 806/1512 | 53.31% | 1.088334 |
| Trim 0.3; estimator mix 1; global share 0.45; flip 7; keep 1.0625 | 600/1116 | 53.76% | 1.138380 | 806/1512 | 53.31% | 1.088599 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 5; keep 0.9375 | 602/1116 | 53.94% | 1.136275 | 795/1512 | 52.58% | 1.089108 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 5; keep 1 | 602/1116 | 53.94% | 1.136239 | 795/1512 | 52.58% | 1.089283 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 5; keep 1.0625 | 602/1116 | 53.94% | 1.136217 | 795/1512 | 52.58% | 1.089513 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 6; keep 0.9375 | 602/1116 | 53.94% | 1.136822 | 795/1512 | 52.58% | 1.089056 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 6; keep 1 | 602/1116 | 53.94% | 1.136787 | 795/1512 | 52.58% | 1.089231 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 6; keep 1.0625 | 602/1116 | 53.94% | 1.136764 | 795/1512 | 52.58% | 1.089461 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 7; keep 0.9375 | 602/1116 | 53.94% | 1.137543 | 795/1512 | 52.58% | 1.089079 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 7; keep 1 | 602/1116 | 53.94% | 1.137508 | 795/1512 | 52.58% | 1.089253 |
| Trim 0.3; estimator mix 1; global share 0.55; flip 7; keep 1.0625 | 602/1116 | 53.94% | 1.137485 | 795/1512 | 52.58% | 1.089484 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 4; keep 0.875 | 630/1116 | 56.45% | 1.131032 | 831/1512 | 54.96% | 1.086053 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 4; keep 0.9375 | 630/1116 | 56.45% | 1.130940 | 831/1512 | 54.96% | 1.086061 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 4; keep 1 | 630/1116 | 56.45% | 1.130859 | 831/1512 | 54.96% | 1.086135 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 4; keep 1.0625 | 630/1116 | 56.45% | 1.130804 | 831/1512 | 54.96% | 1.086255 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 5; keep 0.875 | 630/1116 | 56.45% | 1.131011 | 831/1512 | 54.96% | 1.085896 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.130919 | 831/1512 | 54.96% | 1.085904 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 5; keep 1 | 630/1116 | 56.45% | 1.130837 | 831/1512 | 54.96% | 1.085978 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.130782 | 831/1512 | 54.96% | 1.086098 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 6; keep 0.875 | 630/1116 | 56.45% | 1.130996 | 831/1512 | 54.96% | 1.085807 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.130904 | 831/1512 | 54.96% | 1.085814 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 6; keep 1 | 630/1116 | 56.45% | 1.130823 | 831/1512 | 54.96% | 1.085889 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.130768 | 831/1512 | 54.96% | 1.086009 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 7; keep 0.875 | 630/1116 | 56.45% | 1.131481 | 831/1512 | 54.96% | 1.085846 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.131389 | 831/1512 | 54.96% | 1.085853 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 7; keep 1 | 630/1116 | 56.45% | 1.131307 | 831/1512 | 54.96% | 1.085928 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.131252 | 831/1512 | 54.96% | 1.086048 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 8; keep 0.875 | 630/1116 | 56.45% | 1.132171 | 831/1512 | 54.96% | 1.086133 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 8; keep 0.9375 | 630/1116 | 56.45% | 1.132079 | 831/1512 | 54.96% | 1.086140 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 8; keep 1 | 630/1116 | 56.45% | 1.131997 | 831/1512 | 54.96% | 1.086215 |
| Offsets low/mid/high -0.0001/-0.0001/-0.0001; flip 8; keep 1.0625 | 630/1116 | 56.45% | 1.131942 | 831/1512 | 54.96% | 1.086335 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130971 | 831/1512 | 54.96% | 1.086261 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130886 | 831/1512 | 54.96% | 1.086298 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 4; keep 1 | 635/1116 | 56.90% | 1.130807 | 831/1512 | 54.96% | 1.086409 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.130754 | 831/1512 | 54.96% | 1.086558 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.130829 | 831/1512 | 54.96% | 1.086107 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.130744 | 831/1512 | 54.96% | 1.086145 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 5; keep 1 | 635/1116 | 56.90% | 1.130665 | 831/1512 | 54.96% | 1.086256 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130612 | 831/1512 | 54.96% | 1.086405 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.130754 | 831/1512 | 54.96% | 1.086003 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.130669 | 831/1512 | 54.96% | 1.086041 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 6; keep 1 | 635/1116 | 56.90% | 1.130589 | 831/1512 | 54.96% | 1.086152 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130536 | 831/1512 | 54.96% | 1.086301 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.130926 | 831/1512 | 54.96% | 1.086160 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.130841 | 831/1512 | 54.96% | 1.086198 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 7; keep 1 | 635/1116 | 56.90% | 1.130762 | 831/1512 | 54.96% | 1.086309 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130709 | 831/1512 | 54.96% | 1.086458 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.131519 | 831/1512 | 54.96% | 1.086491 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.131434 | 831/1512 | 54.96% | 1.086529 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 8; keep 1 | 635/1116 | 56.90% | 1.131355 | 831/1512 | 54.96% | 1.086639 |
| Offsets low/mid/high -0.0001/-0.0001/0; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.131302 | 831/1512 | 54.96% | 1.086788 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130952 | 830/1512 | 54.89% | 1.086548 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130867 | 830/1512 | 54.89% | 1.086617 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 4; keep 1 | 635/1116 | 56.90% | 1.130788 | 830/1512 | 54.89% | 1.086753 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.130741 | 830/1512 | 54.89% | 1.086928 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.130572 | 830/1512 | 54.89% | 1.086376 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.130488 | 830/1512 | 54.89% | 1.086445 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 5; keep 1 | 635/1116 | 56.90% | 1.130409 | 830/1512 | 54.89% | 1.086581 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130361 | 830/1512 | 54.89% | 1.086756 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.130387 | 830/1512 | 54.89% | 1.086323 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.130303 | 830/1512 | 54.89% | 1.086392 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 6; keep 1 | 635/1116 | 56.90% | 1.130224 | 830/1512 | 54.89% | 1.086528 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130176 | 830/1512 | 54.89% | 1.086703 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.130482 | 830/1512 | 54.89% | 1.086600 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.130398 | 830/1512 | 54.89% | 1.086669 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 7; keep 1 | 635/1116 | 56.90% | 1.130319 | 830/1512 | 54.89% | 1.086805 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130271 | 830/1512 | 54.89% | 1.086980 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.130742 | 830/1512 | 54.89% | 1.086935 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.130657 | 830/1512 | 54.89% | 1.087003 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 8; keep 1 | 635/1116 | 56.90% | 1.130578 | 830/1512 | 54.89% | 1.087140 |
| Offsets low/mid/high -0.0001/-0.0001/0.0001; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.130531 | 830/1512 | 54.89% | 1.087315 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 4; keep 0.875 | 632/1116 | 56.63% | 1.130640 | 832/1512 | 55.03% | 1.086337 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 4; keep 0.9375 | 632/1116 | 56.63% | 1.130518 | 832/1512 | 55.03% | 1.086392 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 4; keep 1 | 632/1116 | 56.63% | 1.130415 | 832/1512 | 55.03% | 1.086499 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 4; keep 1.0625 | 632/1116 | 56.63% | 1.130343 | 832/1512 | 55.03% | 1.086641 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 5; keep 0.875 | 632/1116 | 56.63% | 1.130619 | 832/1512 | 55.03% | 1.086187 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.130497 | 832/1512 | 55.03% | 1.086241 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 5; keep 1 | 632/1116 | 56.63% | 1.130394 | 832/1512 | 55.03% | 1.086348 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.130322 | 832/1512 | 55.03% | 1.086491 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 6; keep 0.875 | 632/1116 | 56.63% | 1.130604 | 832/1512 | 55.03% | 1.086104 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.130482 | 832/1512 | 55.03% | 1.086159 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 6; keep 1 | 632/1116 | 56.63% | 1.130379 | 832/1512 | 55.03% | 1.086266 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130307 | 832/1512 | 55.03% | 1.086409 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 7; keep 0.875 | 632/1116 | 56.63% | 1.131214 | 832/1512 | 55.03% | 1.086150 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.131092 | 832/1512 | 55.03% | 1.086205 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 7; keep 1 | 632/1116 | 56.63% | 1.130989 | 832/1512 | 55.03% | 1.086312 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.130917 | 832/1512 | 55.03% | 1.086455 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 8; keep 0.875 | 632/1116 | 56.63% | 1.131922 | 832/1512 | 55.03% | 1.086444 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 8; keep 0.9375 | 632/1116 | 56.63% | 1.131800 | 832/1512 | 55.03% | 1.086499 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 8; keep 1 | 632/1116 | 56.63% | 1.131697 | 832/1512 | 55.03% | 1.086606 |
| Offsets low/mid/high -0.0001/0/-0.0001; flip 8; keep 1.0625 | 632/1116 | 56.63% | 1.131625 | 832/1512 | 55.03% | 1.086749 |
| Offsets low/mid/high -0.0001/0/0; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130579 | 832/1512 | 55.03% | 1.086545 |
| Offsets low/mid/high -0.0001/0/0; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130464 | 832/1512 | 55.03% | 1.086629 |
| Offsets low/mid/high -0.0001/0/0; flip 4; keep 1 | 637/1116 | 57.08% | 1.130363 | 832/1512 | 55.03% | 1.086773 |
| Offsets low/mid/high -0.0001/0/0; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130293 | 832/1512 | 55.03% | 1.086944 |
| Offsets low/mid/high -0.0001/0/0; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.130437 | 832/1512 | 55.03% | 1.086398 |
| Offsets low/mid/high -0.0001/0/0; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130322 | 832/1512 | 55.03% | 1.086483 |
| Offsets low/mid/high -0.0001/0/0; flip 5; keep 1 | 637/1116 | 57.08% | 1.130221 | 832/1512 | 55.03% | 1.086626 |
| Offsets low/mid/high -0.0001/0/0; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130151 | 832/1512 | 55.03% | 1.086798 |
| Offsets low/mid/high -0.0001/0/0; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.130362 | 832/1512 | 55.03% | 1.086301 |
| Offsets low/mid/high -0.0001/0/0; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130246 | 832/1512 | 55.03% | 1.086386 |
| Offsets low/mid/high -0.0001/0/0; flip 6; keep 1 | 637/1116 | 57.08% | 1.130145 | 832/1512 | 55.03% | 1.086529 |
| Offsets low/mid/high -0.0001/0/0; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130076 | 832/1512 | 55.03% | 1.086701 |
| Offsets low/mid/high -0.0001/0/0; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130660 | 832/1512 | 55.03% | 1.086465 |
| Offsets low/mid/high -0.0001/0/0; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130544 | 832/1512 | 55.03% | 1.086549 |
| Offsets low/mid/high -0.0001/0/0; flip 7; keep 1 | 637/1116 | 57.08% | 1.130443 | 832/1512 | 55.03% | 1.086693 |
| Offsets low/mid/high -0.0001/0/0; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130374 | 832/1512 | 55.03% | 1.086864 |
| Offsets low/mid/high -0.0001/0/0; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.131271 | 832/1512 | 55.03% | 1.086802 |
| Offsets low/mid/high -0.0001/0/0; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.131155 | 832/1512 | 55.03% | 1.086887 |
| Offsets low/mid/high -0.0001/0/0; flip 8; keep 1 | 637/1116 | 57.08% | 1.131055 | 832/1512 | 55.03% | 1.087030 |
| Offsets low/mid/high -0.0001/0/0; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130985 | 832/1512 | 55.03% | 1.087202 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130560 | 831/1512 | 54.96% | 1.086832 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130445 | 831/1512 | 54.96% | 1.086948 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 4; keep 1 | 637/1116 | 57.08% | 1.130344 | 831/1512 | 54.96% | 1.087117 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130280 | 831/1512 | 54.96% | 1.087314 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.130180 | 831/1512 | 54.96% | 1.086667 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130065 | 831/1512 | 54.96% | 1.086783 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 5; keep 1 | 637/1116 | 57.08% | 1.129965 | 831/1512 | 54.96% | 1.086952 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129901 | 831/1512 | 54.96% | 1.087149 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.129995 | 831/1512 | 54.96% | 1.086621 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129880 | 831/1512 | 54.96% | 1.086737 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 6; keep 1 | 637/1116 | 57.08% | 1.129780 | 831/1512 | 54.96% | 1.086906 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129716 | 831/1512 | 54.96% | 1.087103 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130216 | 831/1512 | 54.96% | 1.086905 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130101 | 831/1512 | 54.96% | 1.087021 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 7; keep 1 | 637/1116 | 57.08% | 1.130000 | 831/1512 | 54.96% | 1.087190 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129936 | 831/1512 | 54.96% | 1.087387 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.130493 | 831/1512 | 54.96% | 1.087246 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.130378 | 831/1512 | 54.96% | 1.087362 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 8; keep 1 | 637/1116 | 57.08% | 1.130278 | 831/1512 | 54.96% | 1.087531 |
| Offsets low/mid/high -0.0001/0/0.0001; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130214 | 831/1512 | 54.96% | 1.087729 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 4; keep 0.875 | 630/1116 | 56.45% | 1.130261 | 831/1512 | 54.96% | 1.086621 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 4; keep 0.9375 | 630/1116 | 56.45% | 1.130130 | 831/1512 | 54.96% | 1.086707 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 4; keep 1 | 630/1116 | 56.45% | 1.130020 | 831/1512 | 54.96% | 1.086835 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 4; keep 1.0625 | 630/1116 | 56.45% | 1.129943 | 831/1512 | 54.96% | 1.086998 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 5; keep 0.875 | 630/1116 | 56.45% | 1.130239 | 831/1512 | 54.96% | 1.086472 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.130109 | 831/1512 | 54.96% | 1.086558 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 5; keep 1 | 630/1116 | 56.45% | 1.129999 | 831/1512 | 54.96% | 1.086686 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.129922 | 831/1512 | 54.96% | 1.086849 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 6; keep 0.875 | 630/1116 | 56.45% | 1.130307 | 831/1512 | 54.96% | 1.086390 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.130176 | 831/1512 | 54.96% | 1.086477 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 6; keep 1 | 630/1116 | 56.45% | 1.130066 | 831/1512 | 54.96% | 1.086604 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.129989 | 831/1512 | 54.96% | 1.086768 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 7; keep 0.875 | 630/1116 | 56.45% | 1.130960 | 831/1512 | 54.96% | 1.086437 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.130830 | 831/1512 | 54.96% | 1.086524 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 7; keep 1 | 630/1116 | 56.45% | 1.130719 | 831/1512 | 54.96% | 1.086651 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.130643 | 831/1512 | 54.96% | 1.086815 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 8; keep 0.875 | 630/1116 | 56.45% | 1.131686 | 831/1512 | 54.96% | 1.086732 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 8; keep 0.9375 | 630/1116 | 56.45% | 1.131556 | 831/1512 | 54.96% | 1.086819 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 8; keep 1 | 630/1116 | 56.45% | 1.131445 | 831/1512 | 54.96% | 1.086946 |
| Offsets low/mid/high -0.0001/0.0001/-0.0001; flip 8; keep 1.0625 | 630/1116 | 56.45% | 1.131369 | 831/1512 | 54.96% | 1.087110 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130200 | 831/1512 | 54.96% | 1.086828 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130076 | 831/1512 | 54.96% | 1.086945 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 4; keep 1 | 635/1116 | 56.90% | 1.129968 | 831/1512 | 54.96% | 1.087109 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.129894 | 831/1512 | 54.96% | 1.087301 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.130058 | 831/1512 | 54.96% | 1.086683 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.129934 | 831/1512 | 54.96% | 1.086799 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 5; keep 1 | 635/1116 | 56.90% | 1.129826 | 831/1512 | 54.96% | 1.086963 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.129752 | 831/1512 | 54.96% | 1.087156 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.130064 | 831/1512 | 54.96% | 1.086587 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.129941 | 831/1512 | 54.96% | 1.086704 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 6; keep 1 | 635/1116 | 56.90% | 1.129832 | 831/1512 | 54.96% | 1.086867 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.129758 | 831/1512 | 54.96% | 1.087060 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.130405 | 831/1512 | 54.96% | 1.086752 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.130282 | 831/1512 | 54.96% | 1.086868 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 7; keep 1 | 635/1116 | 56.90% | 1.130174 | 831/1512 | 54.96% | 1.087032 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130099 | 831/1512 | 54.96% | 1.087225 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.131035 | 831/1512 | 54.96% | 1.087090 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.130911 | 831/1512 | 54.96% | 1.087207 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 8; keep 1 | 635/1116 | 56.90% | 1.130803 | 831/1512 | 54.96% | 1.087371 |
| Offsets low/mid/high -0.0001/0.0001/0; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.130729 | 831/1512 | 54.96% | 1.087563 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130180 | 830/1512 | 54.89% | 1.087116 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130057 | 830/1512 | 54.89% | 1.087263 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 4; keep 1 | 635/1116 | 56.90% | 1.129950 | 830/1512 | 54.89% | 1.087453 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.129881 | 830/1512 | 54.89% | 1.087671 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.129801 | 830/1512 | 54.89% | 1.086952 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.129678 | 830/1512 | 54.89% | 1.087100 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 5; keep 1 | 635/1116 | 56.90% | 1.129570 | 830/1512 | 54.89% | 1.087289 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.129501 | 830/1512 | 54.89% | 1.087507 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.129697 | 830/1512 | 54.89% | 1.086907 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.129575 | 830/1512 | 54.89% | 1.087055 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 6; keep 1 | 635/1116 | 56.90% | 1.129467 | 830/1512 | 54.89% | 1.087244 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.129398 | 830/1512 | 54.89% | 1.087462 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.129961 | 830/1512 | 54.89% | 1.087192 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.129839 | 830/1512 | 54.89% | 1.087340 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 7; keep 1 | 635/1116 | 56.90% | 1.129731 | 830/1512 | 54.89% | 1.087529 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.129662 | 830/1512 | 54.89% | 1.087748 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.130257 | 830/1512 | 54.89% | 1.087534 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.130134 | 830/1512 | 54.89% | 1.087682 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 8; keep 1 | 635/1116 | 56.90% | 1.130026 | 830/1512 | 54.89% | 1.087871 |
| Offsets low/mid/high -0.0001/0.0001/0.0001; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.129957 | 830/1512 | 54.89% | 1.088090 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 4; keep 0.875 | 632/1116 | 56.63% | 1.131205 | 832/1512 | 55.03% | 1.086059 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 4; keep 0.9375 | 632/1116 | 56.63% | 1.131127 | 832/1512 | 55.03% | 1.086078 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 4; keep 1 | 632/1116 | 56.63% | 1.131073 | 832/1512 | 55.03% | 1.086155 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 4; keep 1.0625 | 632/1116 | 56.63% | 1.131034 | 832/1512 | 55.03% | 1.086298 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 5; keep 0.875 | 632/1116 | 56.63% | 1.131184 | 832/1512 | 55.03% | 1.085902 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.131105 | 832/1512 | 55.03% | 1.085921 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 5; keep 1 | 632/1116 | 56.63% | 1.131051 | 832/1512 | 55.03% | 1.085998 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.131012 | 832/1512 | 55.03% | 1.086141 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 6; keep 0.875 | 632/1116 | 56.63% | 1.131169 | 832/1512 | 55.03% | 1.085813 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.131091 | 832/1512 | 55.03% | 1.085832 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 6; keep 1 | 632/1116 | 56.63% | 1.131037 | 832/1512 | 55.03% | 1.085908 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130998 | 832/1512 | 55.03% | 1.086052 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 7; keep 0.875 | 632/1116 | 56.63% | 1.131653 | 832/1512 | 55.03% | 1.085852 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.131575 | 832/1512 | 55.03% | 1.085871 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 7; keep 1 | 632/1116 | 56.63% | 1.131521 | 832/1512 | 55.03% | 1.085947 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.131482 | 832/1512 | 55.03% | 1.086091 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 8; keep 0.875 | 632/1116 | 56.63% | 1.132343 | 832/1512 | 55.03% | 1.086139 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 8; keep 0.9375 | 632/1116 | 56.63% | 1.132265 | 832/1512 | 55.03% | 1.086158 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 8; keep 1 | 632/1116 | 56.63% | 1.132211 | 832/1512 | 55.03% | 1.086235 |
| Offsets low/mid/high 0/-0.0001/-0.0001; flip 8; keep 1.0625 | 632/1116 | 56.63% | 1.132172 | 832/1512 | 55.03% | 1.086378 |
| Offsets low/mid/high 0/-0.0001/0; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.131144 | 832/1512 | 55.03% | 1.086267 |
| Offsets low/mid/high 0/-0.0001/0; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.131073 | 832/1512 | 55.03% | 1.086316 |
| Offsets low/mid/high 0/-0.0001/0; flip 4; keep 1 | 637/1116 | 57.08% | 1.131021 | 832/1512 | 55.03% | 1.086429 |
| Offsets low/mid/high 0/-0.0001/0; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130984 | 832/1512 | 55.03% | 1.086601 |
| Offsets low/mid/high 0/-0.0001/0; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.131002 | 832/1512 | 55.03% | 1.086113 |
| Offsets low/mid/high 0/-0.0001/0; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130931 | 832/1512 | 55.03% | 1.086162 |
| Offsets low/mid/high 0/-0.0001/0; flip 5; keep 1 | 637/1116 | 57.08% | 1.130879 | 832/1512 | 55.03% | 1.086275 |
| Offsets low/mid/high 0/-0.0001/0; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130842 | 832/1512 | 55.03% | 1.086448 |
| Offsets low/mid/high 0/-0.0001/0; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.130926 | 832/1512 | 55.03% | 1.086009 |
| Offsets low/mid/high 0/-0.0001/0; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130855 | 832/1512 | 55.03% | 1.086058 |
| Offsets low/mid/high 0/-0.0001/0; flip 6; keep 1 | 637/1116 | 57.08% | 1.130803 | 832/1512 | 55.03% | 1.086172 |
| Offsets low/mid/high 0/-0.0001/0; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130766 | 832/1512 | 55.03% | 1.086344 |
| Offsets low/mid/high 0/-0.0001/0; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.131099 | 832/1512 | 55.03% | 1.086166 |
| Offsets low/mid/high 0/-0.0001/0; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.131028 | 832/1512 | 55.03% | 1.086215 |
| Offsets low/mid/high 0/-0.0001/0; flip 7; keep 1 | 637/1116 | 57.08% | 1.130976 | 832/1512 | 55.03% | 1.086328 |
| Offsets low/mid/high 0/-0.0001/0; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130939 | 832/1512 | 55.03% | 1.086501 |
| Offsets low/mid/high 0/-0.0001/0; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.131692 | 832/1512 | 55.03% | 1.086497 |
| Offsets low/mid/high 0/-0.0001/0; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.131621 | 832/1512 | 55.03% | 1.086546 |
| Offsets low/mid/high 0/-0.0001/0; flip 8; keep 1 | 637/1116 | 57.08% | 1.131569 | 832/1512 | 55.03% | 1.086659 |
| Offsets low/mid/high 0/-0.0001/0; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.131532 | 832/1512 | 55.03% | 1.086831 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.131124 | 831/1512 | 54.96% | 1.086554 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.131054 | 831/1512 | 54.96% | 1.086634 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 4; keep 1 | 637/1116 | 57.08% | 1.131002 | 831/1512 | 54.96% | 1.086773 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130971 | 831/1512 | 54.96% | 1.086971 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.130745 | 831/1512 | 54.96% | 1.086382 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130674 | 831/1512 | 54.96% | 1.086462 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 5; keep 1 | 637/1116 | 57.08% | 1.130623 | 831/1512 | 54.96% | 1.086601 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.130591 | 831/1512 | 54.96% | 1.086799 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.130560 | 831/1512 | 54.96% | 1.086329 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130489 | 831/1512 | 54.96% | 1.086409 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 6; keep 1 | 637/1116 | 57.08% | 1.130438 | 831/1512 | 54.96% | 1.086548 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.130407 | 831/1512 | 54.96% | 1.086746 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130655 | 831/1512 | 54.96% | 1.086607 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130584 | 831/1512 | 54.96% | 1.086687 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 7; keep 1 | 637/1116 | 57.08% | 1.130533 | 831/1512 | 54.96% | 1.086825 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130501 | 831/1512 | 54.96% | 1.087024 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.130914 | 831/1512 | 54.96% | 1.086941 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.130844 | 831/1512 | 54.96% | 1.087021 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 8; keep 1 | 637/1116 | 57.08% | 1.130792 | 831/1512 | 54.96% | 1.087160 |
| Offsets low/mid/high 0/-0.0001/0.0001; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130761 | 831/1512 | 54.96% | 1.087358 |
| Offsets low/mid/high 0/0/-0.0001; flip 4; keep 0.875 | 634/1116 | 56.81% | 1.130813 | 833/1512 | 55.09% | 1.086343 |
| Offsets low/mid/high 0/0/-0.0001; flip 4; keep 0.9375 | 634/1116 | 56.81% | 1.130704 | 833/1512 | 55.09% | 1.086409 |
| Offsets low/mid/high 0/0/-0.0001; flip 4; keep 1 | 634/1116 | 56.81% | 1.130629 | 833/1512 | 55.09% | 1.086518 |
| Offsets low/mid/high 0/0/-0.0001; flip 4; keep 1.0625 | 634/1116 | 56.81% | 1.130573 | 833/1512 | 55.09% | 1.086685 |
| Offsets low/mid/high 0/0/-0.0001; flip 5; keep 0.875 | 634/1116 | 56.81% | 1.130792 | 833/1512 | 55.09% | 1.086193 |
| Offsets low/mid/high 0/0/-0.0001; flip 5; keep 0.9375 | 634/1116 | 56.81% | 1.130683 | 833/1512 | 55.09% | 1.086259 |
| Offsets low/mid/high 0/0/-0.0001; flip 5; keep 1 | 634/1116 | 56.81% | 1.130608 | 833/1512 | 55.09% | 1.086368 |
| Offsets low/mid/high 0/0/-0.0001; flip 5; keep 1.0625 | 634/1116 | 56.81% | 1.130552 | 833/1512 | 55.09% | 1.086534 |
| Offsets low/mid/high 0/0/-0.0001; flip 6; keep 0.875 | 634/1116 | 56.81% | 1.130777 | 833/1512 | 55.09% | 1.086111 |
| Offsets low/mid/high 0/0/-0.0001; flip 6; keep 0.9375 | 634/1116 | 56.81% | 1.130668 | 833/1512 | 55.09% | 1.086176 |
| Offsets low/mid/high 0/0/-0.0001; flip 6; keep 1 | 634/1116 | 56.81% | 1.130593 | 833/1512 | 55.09% | 1.086286 |
| Offsets low/mid/high 0/0/-0.0001; flip 6; keep 1.0625 | 634/1116 | 56.81% | 1.130537 | 833/1512 | 55.09% | 1.086452 |
| Offsets low/mid/high 0/0/-0.0001; flip 7; keep 0.875 | 634/1116 | 56.81% | 1.131387 | 833/1512 | 55.09% | 1.086157 |
| Offsets low/mid/high 0/0/-0.0001; flip 7; keep 0.9375 | 634/1116 | 56.81% | 1.131278 | 833/1512 | 55.09% | 1.086222 |
| Offsets low/mid/high 0/0/-0.0001; flip 7; keep 1 | 634/1116 | 56.81% | 1.131203 | 833/1512 | 55.09% | 1.086332 |
| Offsets low/mid/high 0/0/-0.0001; flip 7; keep 1.0625 | 634/1116 | 56.81% | 1.131147 | 833/1512 | 55.09% | 1.086498 |
| Offsets low/mid/high 0/0/-0.0001; flip 8; keep 0.875 | 634/1116 | 56.81% | 1.132095 | 833/1512 | 55.09% | 1.086451 |
| Offsets low/mid/high 0/0/-0.0001; flip 8; keep 0.9375 | 634/1116 | 56.81% | 1.131986 | 833/1512 | 55.09% | 1.086516 |
| Offsets low/mid/high 0/0/-0.0001; flip 8; keep 1 | 634/1116 | 56.81% | 1.131911 | 833/1512 | 55.09% | 1.086626 |
| Offsets low/mid/high 0/0/-0.0001; flip 8; keep 1.0625 | 634/1116 | 56.81% | 1.131855 | 833/1512 | 55.09% | 1.086792 |
| Offsets low/mid/high 0/0/0; flip 4; keep 0.875 | 639/1116 | 57.26% | 1.130752 | 833/1512 | 55.09% | 1.086551 |
| Offsets low/mid/high 0/0/0; flip 4; keep 0.9375 | 639/1116 | 57.26% | 1.130650 | 833/1512 | 55.09% | 1.086647 |
| Offsets low/mid/high 0/0/0; flip 4; keep 1 | 639/1116 | 57.26% | 1.130577 | 833/1512 | 55.09% | 1.086793 |
| Offsets low/mid/high 0/0/0; flip 4; keep 1.0625 | 639/1116 | 57.26% | 1.130523 | 833/1512 | 55.09% | 1.086988 |
| Offsets low/mid/high 0/0/0; flip 5; keep 0.875 | 639/1116 | 57.26% | 1.130610 | 833/1512 | 55.09% | 1.086404 |
| Offsets low/mid/high 0/0/0; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130508 | 833/1512 | 55.09% | 1.086500 |
| Offsets low/mid/high 0/0/0; flip 5; keep 1 | 639/1116 | 57.26% | 1.130435 | 833/1512 | 55.09% | 1.086646 |
| Offsets low/mid/high 0/0/0; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130381 | 833/1512 | 55.09% | 1.086841 |
| Offsets low/mid/high 0/0/0; flip 6; keep 0.875 | 639/1116 | 57.26% | 1.130534 | 833/1512 | 55.09% | 1.086307 |
| Offsets low/mid/high 0/0/0; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130433 | 833/1512 | 55.09% | 1.086403 |
| Offsets low/mid/high 0/0/0; flip 6; keep 1 | 639/1116 | 57.26% | 1.130359 | 833/1512 | 55.09% | 1.086549 |
| Offsets low/mid/high 0/0/0; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130306 | 833/1512 | 55.09% | 1.086744 |
| Offsets low/mid/high 0/0/0; flip 7; keep 0.875 | 639/1116 | 57.26% | 1.130832 | 833/1512 | 55.09% | 1.086471 |
| Offsets low/mid/high 0/0/0; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130731 | 833/1512 | 55.09% | 1.086567 |
| Offsets low/mid/high 0/0/0; flip 7; keep 1 | 639/1116 | 57.26% | 1.130658 | 833/1512 | 55.09% | 1.086713 |
| Offsets low/mid/high 0/0/0; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130604 | 833/1512 | 55.09% | 1.086908 |
| Offsets low/mid/high 0/0/0; flip 8; keep 0.875 | 639/1116 | 57.26% | 1.131443 | 833/1512 | 55.09% | 1.086809 |
| Offsets low/mid/high 0/0/0; flip 8; keep 0.9375 | 639/1116 | 57.26% | 1.131342 | 833/1512 | 55.09% | 1.086905 |
| Offsets low/mid/high 0/0/0; flip 8; keep 1 | 639/1116 | 57.26% | 1.131269 | 833/1512 | 55.09% | 1.087050 |
| Offsets low/mid/high 0/0/0; flip 8; keep 1.0625 | 639/1116 | 57.26% | 1.131215 | 833/1512 | 55.09% | 1.087245 |
| Offsets low/mid/high 0/0/0.0001; flip 4; keep 0.875 | 639/1116 | 57.26% | 1.130732 | 832/1512 | 55.03% | 1.086838 |
| Offsets low/mid/high 0/0/0.0001; flip 4; keep 0.9375 | 639/1116 | 57.26% | 1.130631 | 832/1512 | 55.03% | 1.086965 |
| Offsets low/mid/high 0/0/0.0001; flip 4; keep 1 | 639/1116 | 57.26% | 1.130559 | 832/1512 | 55.03% | 1.087136 |
| Offsets low/mid/high 0/0/0.0001; flip 4; keep 1.0625 | 639/1116 | 57.26% | 1.130510 | 832/1512 | 55.03% | 1.087357 |
| Offsets low/mid/high 0/0/0.0001; flip 5; keep 0.875 | 639/1116 | 57.26% | 1.130353 | 832/1512 | 55.03% | 1.086673 |
| Offsets low/mid/high 0/0/0.0001; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130252 | 832/1512 | 55.03% | 1.086800 |
| Offsets low/mid/high 0/0/0.0001; flip 5; keep 1 | 639/1116 | 57.26% | 1.130179 | 832/1512 | 55.03% | 1.086971 |
| Offsets low/mid/high 0/0/0.0001; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130131 | 832/1512 | 55.03% | 1.087193 |
| Offsets low/mid/high 0/0/0.0001; flip 6; keep 0.875 | 639/1116 | 57.26% | 1.130168 | 832/1512 | 55.03% | 1.086627 |
| Offsets low/mid/high 0/0/0.0001; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130067 | 832/1512 | 55.03% | 1.086754 |
| Offsets low/mid/high 0/0/0.0001; flip 6; keep 1 | 639/1116 | 57.26% | 1.129994 | 832/1512 | 55.03% | 1.086925 |
| Offsets low/mid/high 0/0/0.0001; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.129946 | 832/1512 | 55.03% | 1.087146 |
| Offsets low/mid/high 0/0/0.0001; flip 7; keep 0.875 | 639/1116 | 57.26% | 1.130388 | 832/1512 | 55.03% | 1.086911 |
| Offsets low/mid/high 0/0/0.0001; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130287 | 832/1512 | 55.03% | 1.087038 |
| Offsets low/mid/high 0/0/0.0001; flip 7; keep 1 | 639/1116 | 57.26% | 1.130215 | 832/1512 | 55.03% | 1.087209 |
| Offsets low/mid/high 0/0/0.0001; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130166 | 832/1512 | 55.03% | 1.087430 |
| Offsets low/mid/high 0/0/0.0001; flip 8; keep 0.875 | 639/1116 | 57.26% | 1.130665 | 832/1512 | 55.03% | 1.087253 |
| Offsets low/mid/high 0/0/0.0001; flip 8; keep 0.9375 | 639/1116 | 57.26% | 1.130565 | 832/1512 | 55.03% | 1.087379 |
| Offsets low/mid/high 0/0/0.0001; flip 8; keep 1 | 639/1116 | 57.26% | 1.130492 | 832/1512 | 55.03% | 1.087551 |
| Offsets low/mid/high 0/0/0.0001; flip 8; keep 1.0625 | 639/1116 | 57.26% | 1.130444 | 832/1512 | 55.03% | 1.087772 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 4; keep 0.875 | 632/1116 | 56.63% | 1.130433 | 832/1512 | 55.03% | 1.086627 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 4; keep 0.9375 | 632/1116 | 56.63% | 1.130317 | 832/1512 | 55.03% | 1.086725 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 4; keep 1 | 632/1116 | 56.63% | 1.130234 | 832/1512 | 55.03% | 1.086855 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 4; keep 1.0625 | 632/1116 | 56.63% | 1.130173 | 832/1512 | 55.03% | 1.087041 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 5; keep 0.875 | 632/1116 | 56.63% | 1.130412 | 832/1512 | 55.03% | 1.086478 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 5; keep 0.9375 | 632/1116 | 56.63% | 1.130296 | 832/1512 | 55.03% | 1.086576 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 5; keep 1 | 632/1116 | 56.63% | 1.130213 | 832/1512 | 55.03% | 1.086706 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 5; keep 1.0625 | 632/1116 | 56.63% | 1.130152 | 832/1512 | 55.03% | 1.086892 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 6; keep 0.875 | 632/1116 | 56.63% | 1.130479 | 832/1512 | 55.03% | 1.086396 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 6; keep 0.9375 | 632/1116 | 56.63% | 1.130363 | 832/1512 | 55.03% | 1.086494 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 6; keep 1 | 632/1116 | 56.63% | 1.130280 | 832/1512 | 55.03% | 1.086624 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 6; keep 1.0625 | 632/1116 | 56.63% | 1.130219 | 832/1512 | 55.03% | 1.086811 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 7; keep 0.875 | 632/1116 | 56.63% | 1.131133 | 832/1512 | 55.03% | 1.086443 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 7; keep 0.9375 | 632/1116 | 56.63% | 1.131016 | 832/1512 | 55.03% | 1.086541 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 7; keep 1 | 632/1116 | 56.63% | 1.130934 | 832/1512 | 55.03% | 1.086671 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 7; keep 1.0625 | 632/1116 | 56.63% | 1.130873 | 832/1512 | 55.03% | 1.086858 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 8; keep 0.875 | 632/1116 | 56.63% | 1.131858 | 832/1512 | 55.03% | 1.086739 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 8; keep 0.9375 | 632/1116 | 56.63% | 1.131742 | 832/1512 | 55.03% | 1.086836 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 8; keep 1 | 632/1116 | 56.63% | 1.131659 | 832/1512 | 55.03% | 1.086966 |
| Offsets low/mid/high 0/0.0001/-0.0001; flip 8; keep 1.0625 | 632/1116 | 56.63% | 1.131599 | 832/1512 | 55.03% | 1.087153 |
| Offsets low/mid/high 0/0.0001/0; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130372 | 832/1512 | 55.03% | 1.086835 |
| Offsets low/mid/high 0/0.0001/0; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130263 | 832/1512 | 55.03% | 1.086963 |
| Offsets low/mid/high 0/0.0001/0; flip 4; keep 1 | 637/1116 | 57.08% | 1.130182 | 832/1512 | 55.03% | 1.087129 |
| Offsets low/mid/high 0/0.0001/0; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130124 | 832/1512 | 55.03% | 1.087344 |
| Offsets low/mid/high 0/0.0001/0; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.130230 | 832/1512 | 55.03% | 1.086689 |
| Offsets low/mid/high 0/0.0001/0; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130121 | 832/1512 | 55.03% | 1.086817 |
| Offsets low/mid/high 0/0.0001/0; flip 5; keep 1 | 637/1116 | 57.08% | 1.130040 | 832/1512 | 55.03% | 1.086983 |
| Offsets low/mid/high 0/0.0001/0; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129982 | 832/1512 | 55.03% | 1.087199 |
| Offsets low/mid/high 0/0.0001/0; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.130236 | 832/1512 | 55.03% | 1.086593 |
| Offsets low/mid/high 0/0.0001/0; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.130127 | 832/1512 | 55.03% | 1.086721 |
| Offsets low/mid/high 0/0.0001/0; flip 6; keep 1 | 637/1116 | 57.08% | 1.130046 | 832/1512 | 55.03% | 1.086887 |
| Offsets low/mid/high 0/0.0001/0; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129988 | 832/1512 | 55.03% | 1.087103 |
| Offsets low/mid/high 0/0.0001/0; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130578 | 832/1512 | 55.03% | 1.086758 |
| Offsets low/mid/high 0/0.0001/0; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130469 | 832/1512 | 55.03% | 1.086886 |
| Offsets low/mid/high 0/0.0001/0; flip 7; keep 1 | 637/1116 | 57.08% | 1.130388 | 832/1512 | 55.03% | 1.087052 |
| Offsets low/mid/high 0/0.0001/0; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130330 | 832/1512 | 55.03% | 1.087268 |
| Offsets low/mid/high 0/0.0001/0; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.131207 | 832/1512 | 55.03% | 1.087097 |
| Offsets low/mid/high 0/0.0001/0; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.131098 | 832/1512 | 55.03% | 1.087225 |
| Offsets low/mid/high 0/0.0001/0; flip 8; keep 1 | 637/1116 | 57.08% | 1.131017 | 832/1512 | 55.03% | 1.087391 |
| Offsets low/mid/high 0/0.0001/0; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130959 | 832/1512 | 55.03% | 1.087607 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130352 | 831/1512 | 54.96% | 1.087122 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130244 | 831/1512 | 54.96% | 1.087281 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 4; keep 1 | 637/1116 | 57.08% | 1.130164 | 831/1512 | 54.96% | 1.087473 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130111 | 831/1512 | 54.96% | 1.087714 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.129973 | 831/1512 | 54.96% | 1.086958 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.129864 | 831/1512 | 54.96% | 1.087117 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 5; keep 1 | 637/1116 | 57.08% | 1.129784 | 831/1512 | 54.96% | 1.087309 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129731 | 831/1512 | 54.96% | 1.087551 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.129870 | 831/1512 | 54.96% | 1.086913 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129761 | 831/1512 | 54.96% | 1.087072 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 6; keep 1 | 637/1116 | 57.08% | 1.129681 | 831/1512 | 54.96% | 1.087264 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129628 | 831/1512 | 54.96% | 1.087506 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130134 | 831/1512 | 54.96% | 1.087198 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130025 | 831/1512 | 54.96% | 1.087357 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 7; keep 1 | 637/1116 | 57.08% | 1.129945 | 831/1512 | 54.96% | 1.087549 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129892 | 831/1512 | 54.96% | 1.087791 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.130429 | 831/1512 | 54.96% | 1.087541 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.130321 | 831/1512 | 54.96% | 1.087699 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 8; keep 1 | 637/1116 | 57.08% | 1.130240 | 831/1512 | 54.96% | 1.087891 |
| Offsets low/mid/high 0/0.0001/0.0001; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130187 | 831/1512 | 54.96% | 1.088133 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 4; keep 0.875 | 633/1116 | 56.72% | 1.131379 | 832/1512 | 55.03% | 1.086097 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 4; keep 0.9375 | 633/1116 | 56.72% | 1.131328 | 832/1512 | 55.03% | 1.086114 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 4; keep 1 | 633/1116 | 56.72% | 1.131297 | 832/1512 | 55.03% | 1.086213 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 4; keep 1.0625 | 633/1116 | 56.72% | 1.131296 | 832/1512 | 55.03% | 1.086362 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 5; keep 0.875 | 633/1116 | 56.72% | 1.131358 | 832/1512 | 55.03% | 1.085940 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.131307 | 832/1512 | 55.03% | 1.085957 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 5; keep 1 | 633/1116 | 56.72% | 1.131276 | 832/1512 | 55.03% | 1.086056 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.131274 | 832/1512 | 55.03% | 1.086205 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 6; keep 0.875 | 633/1116 | 56.72% | 1.131343 | 832/1512 | 55.03% | 1.085851 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.131292 | 832/1512 | 55.03% | 1.085868 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 6; keep 1 | 633/1116 | 56.72% | 1.131261 | 832/1512 | 55.03% | 1.085967 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.131260 | 832/1512 | 55.03% | 1.086115 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 7; keep 0.875 | 633/1116 | 56.72% | 1.131828 | 832/1512 | 55.03% | 1.085890 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.131777 | 832/1512 | 55.03% | 1.085907 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 7; keep 1 | 633/1116 | 56.72% | 1.131745 | 832/1512 | 55.03% | 1.086006 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.131744 | 832/1512 | 55.03% | 1.086154 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 8; keep 0.875 | 633/1116 | 56.72% | 1.132518 | 832/1512 | 55.03% | 1.086177 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 8; keep 0.9375 | 633/1116 | 56.72% | 1.132467 | 832/1512 | 55.03% | 1.086194 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 8; keep 1 | 633/1116 | 56.72% | 1.132435 | 832/1512 | 55.03% | 1.086293 |
| Offsets low/mid/high 0.0001/-0.0001/-0.0001; flip 8; keep 1.0625 | 633/1116 | 56.72% | 1.132434 | 832/1512 | 55.03% | 1.086442 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.131318 | 832/1512 | 55.03% | 1.086305 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.131274 | 832/1512 | 55.03% | 1.086352 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 4; keep 1 | 638/1116 | 57.17% | 1.131245 | 832/1512 | 55.03% | 1.086487 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.131246 | 832/1512 | 55.03% | 1.086665 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.131176 | 832/1512 | 55.03% | 1.086151 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.131132 | 832/1512 | 55.03% | 1.086199 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 5; keep 1 | 638/1116 | 57.17% | 1.131103 | 832/1512 | 55.03% | 1.086334 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.131104 | 832/1512 | 55.03% | 1.086511 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.131100 | 832/1512 | 55.03% | 1.086047 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.131057 | 832/1512 | 55.03% | 1.086095 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 6; keep 1 | 638/1116 | 57.17% | 1.131027 | 832/1512 | 55.03% | 1.086230 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.131028 | 832/1512 | 55.03% | 1.086407 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.131273 | 832/1512 | 55.03% | 1.086204 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.131229 | 832/1512 | 55.03% | 1.086252 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 7; keep 1 | 638/1116 | 57.17% | 1.131200 | 832/1512 | 55.03% | 1.086387 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.131201 | 832/1512 | 55.03% | 1.086564 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131866 | 832/1512 | 55.03% | 1.086535 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131822 | 832/1512 | 55.03% | 1.086582 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 8; keep 1 | 638/1116 | 57.17% | 1.131793 | 832/1512 | 55.03% | 1.086717 |
| Offsets low/mid/high 0.0001/-0.0001/0; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.131794 | 832/1512 | 55.03% | 1.086895 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.131299 | 831/1512 | 54.96% | 1.086592 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.131255 | 831/1512 | 54.96% | 1.086671 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 4; keep 1 | 638/1116 | 57.17% | 1.131226 | 831/1512 | 54.96% | 1.086831 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.131233 | 831/1512 | 54.96% | 1.087035 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130919 | 831/1512 | 54.96% | 1.086420 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130876 | 831/1512 | 54.96% | 1.086499 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 5; keep 1 | 638/1116 | 57.17% | 1.130847 | 831/1512 | 54.96% | 1.086659 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130853 | 831/1512 | 54.96% | 1.086863 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130734 | 831/1512 | 54.96% | 1.086367 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130691 | 831/1512 | 54.96% | 1.086446 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 6; keep 1 | 638/1116 | 57.17% | 1.130662 | 831/1512 | 54.96% | 1.086606 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130668 | 831/1512 | 54.96% | 1.086810 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130829 | 831/1512 | 54.96% | 1.086645 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130786 | 831/1512 | 54.96% | 1.086723 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 7; keep 1 | 638/1116 | 57.17% | 1.130757 | 831/1512 | 54.96% | 1.086884 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130763 | 831/1512 | 54.96% | 1.087087 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131089 | 831/1512 | 54.96% | 1.086979 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131045 | 831/1512 | 54.96% | 1.087057 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 8; keep 1 | 638/1116 | 57.17% | 1.131016 | 831/1512 | 54.96% | 1.087218 |
| Offsets low/mid/high 0.0001/-0.0001/0.0001; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.131023 | 831/1512 | 54.96% | 1.087421 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130987 | 833/1512 | 55.09% | 1.086381 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130906 | 833/1512 | 55.09% | 1.086445 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 4; keep 1 | 635/1116 | 56.90% | 1.130853 | 833/1512 | 55.09% | 1.086577 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.130835 | 833/1512 | 55.09% | 1.086748 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.130966 | 833/1512 | 55.09% | 1.086231 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.130885 | 833/1512 | 55.09% | 1.086295 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 5; keep 1 | 635/1116 | 56.90% | 1.130832 | 833/1512 | 55.09% | 1.086427 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130814 | 833/1512 | 55.09% | 1.086598 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.130951 | 833/1512 | 55.09% | 1.086149 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.130870 | 833/1512 | 55.09% | 1.086213 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 6; keep 1 | 635/1116 | 56.90% | 1.130817 | 833/1512 | 55.09% | 1.086344 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130799 | 833/1512 | 55.09% | 1.086515 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.131561 | 833/1512 | 55.09% | 1.086195 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131480 | 833/1512 | 55.09% | 1.086259 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 7; keep 1 | 635/1116 | 56.90% | 1.131427 | 833/1512 | 55.09% | 1.086390 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.131409 | 833/1512 | 55.09% | 1.086561 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.132269 | 833/1512 | 55.09% | 1.086489 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.132188 | 833/1512 | 55.09% | 1.086553 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 8; keep 1 | 635/1116 | 56.90% | 1.132135 | 833/1512 | 55.09% | 1.086684 |
| Offsets low/mid/high 0.0001/0/-0.0001; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.132117 | 833/1512 | 55.09% | 1.086855 |
| Offsets low/mid/high 0.0001/0/0; flip 4; keep 0.875 | 640/1116 | 57.35% | 1.130926 | 833/1512 | 55.09% | 1.086589 |
| Offsets low/mid/high 0.0001/0/0; flip 4; keep 0.9375 | 640/1116 | 57.35% | 1.130852 | 833/1512 | 55.09% | 1.086683 |
| Offsets low/mid/high 0.0001/0/0; flip 4; keep 1 | 640/1116 | 57.35% | 1.130801 | 833/1512 | 55.09% | 1.086851 |
| Offsets low/mid/high 0.0001/0/0; flip 4; keep 1.0625 | 640/1116 | 57.35% | 1.130785 | 833/1512 | 55.09% | 1.087051 |
| Offsets low/mid/high 0.0001/0/0; flip 5; keep 0.875 | 640/1116 | 57.35% | 1.130784 | 833/1512 | 55.09% | 1.086442 |
| Offsets low/mid/high 0.0001/0/0; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.130710 | 833/1512 | 55.09% | 1.086536 |
| Offsets low/mid/high 0.0001/0/0; flip 5; keep 1 | 640/1116 | 57.35% | 1.130659 | 833/1512 | 55.09% | 1.086704 |
| Offsets low/mid/high 0.0001/0/0; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.130643 | 833/1512 | 55.09% | 1.086904 |
| Offsets low/mid/high 0.0001/0/0; flip 6; keep 0.875 | 640/1116 | 57.35% | 1.130708 | 833/1512 | 55.09% | 1.086345 |
| Offsets low/mid/high 0.0001/0/0; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.130634 | 833/1512 | 55.09% | 1.086439 |
| Offsets low/mid/high 0.0001/0/0; flip 6; keep 1 | 640/1116 | 57.35% | 1.130584 | 833/1512 | 55.09% | 1.086607 |
| Offsets low/mid/high 0.0001/0/0; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.130568 | 833/1512 | 55.09% | 1.086807 |
| Offsets low/mid/high 0.0001/0/0; flip 7; keep 0.875 | 640/1116 | 57.35% | 1.131007 | 833/1512 | 55.09% | 1.086509 |
| Offsets low/mid/high 0.0001/0/0; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.130932 | 833/1512 | 55.09% | 1.086603 |
| Offsets low/mid/high 0.0001/0/0; flip 7; keep 1 | 640/1116 | 57.35% | 1.130882 | 833/1512 | 55.09% | 1.086771 |
| Offsets low/mid/high 0.0001/0/0; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.130866 | 833/1512 | 55.09% | 1.086971 |
| Offsets low/mid/high 0.0001/0/0; flip 8; keep 0.875 | 640/1116 | 57.35% | 1.131618 | 833/1512 | 55.09% | 1.086847 |
| Offsets low/mid/high 0.0001/0/0; flip 8; keep 0.9375 | 640/1116 | 57.35% | 1.131544 | 833/1512 | 55.09% | 1.086941 |
| Offsets low/mid/high 0.0001/0/0; flip 8; keep 1 | 640/1116 | 57.35% | 1.131493 | 833/1512 | 55.09% | 1.087109 |
| Offsets low/mid/high 0.0001/0/0; flip 8; keep 1.0625 | 640/1116 | 57.35% | 1.131477 | 833/1512 | 55.09% | 1.087309 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 4; keep 0.875 | 640/1116 | 57.35% | 1.130906 | 832/1512 | 55.03% | 1.086876 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 4; keep 0.9375 | 640/1116 | 57.35% | 1.130833 | 832/1512 | 55.03% | 1.087001 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 4; keep 1 | 640/1116 | 57.35% | 1.130783 | 832/1512 | 55.03% | 1.087195 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 4; keep 1.0625 | 640/1116 | 57.35% | 1.130772 | 832/1512 | 55.03% | 1.087421 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 5; keep 0.875 | 640/1116 | 57.35% | 1.130527 | 832/1512 | 55.03% | 1.086711 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.130453 | 832/1512 | 55.03% | 1.086837 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 5; keep 1 | 640/1116 | 57.35% | 1.130403 | 832/1512 | 55.03% | 1.087030 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.130393 | 832/1512 | 55.03% | 1.087256 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 6; keep 0.875 | 640/1116 | 57.35% | 1.130342 | 832/1512 | 55.03% | 1.086665 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.130269 | 832/1512 | 55.03% | 1.086790 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 6; keep 1 | 640/1116 | 57.35% | 1.130218 | 832/1512 | 55.03% | 1.086984 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.130208 | 832/1512 | 55.03% | 1.087210 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 7; keep 0.875 | 640/1116 | 57.35% | 1.130562 | 832/1512 | 55.03% | 1.086949 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.130489 | 832/1512 | 55.03% | 1.087075 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 7; keep 1 | 640/1116 | 57.35% | 1.130439 | 832/1512 | 55.03% | 1.087268 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.130428 | 832/1512 | 55.03% | 1.087494 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 8; keep 0.875 | 640/1116 | 57.35% | 1.130840 | 832/1512 | 55.03% | 1.087291 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 8; keep 0.9375 | 640/1116 | 57.35% | 1.130766 | 832/1512 | 55.03% | 1.087416 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 8; keep 1 | 640/1116 | 57.35% | 1.130716 | 832/1512 | 55.03% | 1.087609 |
| Offsets low/mid/high 0.0001/0/0.0001; flip 8; keep 1.0625 | 640/1116 | 57.35% | 1.130706 | 832/1512 | 55.03% | 1.087835 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 4; keep 0.875 | 633/1116 | 56.72% | 1.130608 | 832/1512 | 55.03% | 1.086665 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 4; keep 0.9375 | 633/1116 | 56.72% | 1.130518 | 832/1512 | 55.03% | 1.086761 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 4; keep 1 | 633/1116 | 56.72% | 1.130458 | 832/1512 | 55.03% | 1.086913 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 4; keep 1.0625 | 633/1116 | 56.72% | 1.130435 | 832/1512 | 55.03% | 1.087105 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 5; keep 0.875 | 633/1116 | 56.72% | 1.130586 | 832/1512 | 55.03% | 1.086516 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 5; keep 0.9375 | 633/1116 | 56.72% | 1.130497 | 832/1512 | 55.03% | 1.086612 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 5; keep 1 | 633/1116 | 56.72% | 1.130437 | 832/1512 | 55.03% | 1.086764 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 5; keep 1.0625 | 633/1116 | 56.72% | 1.130414 | 832/1512 | 55.03% | 1.086956 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 6; keep 0.875 | 633/1116 | 56.72% | 1.130653 | 832/1512 | 55.03% | 1.086434 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 6; keep 0.9375 | 633/1116 | 56.72% | 1.130564 | 832/1512 | 55.03% | 1.086531 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 6; keep 1 | 633/1116 | 56.72% | 1.130504 | 832/1512 | 55.03% | 1.086682 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 6; keep 1.0625 | 633/1116 | 56.72% | 1.130481 | 832/1512 | 55.03% | 1.086875 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 7; keep 0.875 | 633/1116 | 56.72% | 1.131307 | 832/1512 | 55.03% | 1.086481 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 7; keep 0.9375 | 633/1116 | 56.72% | 1.131218 | 832/1512 | 55.03% | 1.086578 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 7; keep 1 | 633/1116 | 56.72% | 1.131158 | 832/1512 | 55.03% | 1.086729 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 7; keep 1.0625 | 633/1116 | 56.72% | 1.131135 | 832/1512 | 55.03% | 1.086922 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 8; keep 0.875 | 633/1116 | 56.72% | 1.132033 | 832/1512 | 55.03% | 1.086777 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 8; keep 0.9375 | 633/1116 | 56.72% | 1.131944 | 832/1512 | 55.03% | 1.086873 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 8; keep 1 | 633/1116 | 56.72% | 1.131884 | 832/1512 | 55.03% | 1.087025 |
| Offsets low/mid/high 0.0001/0.0001/-0.0001; flip 8; keep 1.0625 | 633/1116 | 56.72% | 1.131861 | 832/1512 | 55.03% | 1.087217 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130547 | 832/1512 | 55.03% | 1.086873 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130465 | 832/1512 | 55.03% | 1.086999 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 4; keep 1 | 638/1116 | 57.17% | 1.130406 | 832/1512 | 55.03% | 1.087187 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130386 | 832/1512 | 55.03% | 1.087408 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130404 | 832/1512 | 55.03% | 1.086727 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130322 | 832/1512 | 55.03% | 1.086853 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 5; keep 1 | 638/1116 | 57.17% | 1.130264 | 832/1512 | 55.03% | 1.087041 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130244 | 832/1512 | 55.03% | 1.087262 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130411 | 832/1512 | 55.03% | 1.086631 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130329 | 832/1512 | 55.03% | 1.086757 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 6; keep 1 | 638/1116 | 57.17% | 1.130270 | 832/1512 | 55.03% | 1.086946 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130250 | 832/1512 | 55.03% | 1.087166 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130752 | 832/1512 | 55.03% | 1.086796 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130670 | 832/1512 | 55.03% | 1.086922 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 7; keep 1 | 638/1116 | 57.17% | 1.130612 | 832/1512 | 55.03% | 1.087110 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130592 | 832/1512 | 55.03% | 1.087331 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131381 | 832/1512 | 55.03% | 1.087135 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131299 | 832/1512 | 55.03% | 1.087261 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 8; keep 1 | 638/1116 | 57.17% | 1.131241 | 832/1512 | 55.03% | 1.087449 |
| Offsets low/mid/high 0.0001/0.0001/0; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.131221 | 832/1512 | 55.03% | 1.087670 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130527 | 831/1512 | 54.96% | 1.087160 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130445 | 831/1512 | 54.96% | 1.087317 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 4; keep 1 | 638/1116 | 57.17% | 1.130388 | 831/1512 | 54.96% | 1.087531 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130373 | 831/1512 | 54.96% | 1.087778 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130147 | 831/1512 | 54.96% | 1.086996 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130066 | 831/1512 | 54.96% | 1.087153 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 5; keep 1 | 638/1116 | 57.17% | 1.130008 | 831/1512 | 54.96% | 1.087367 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.129993 | 831/1512 | 54.96% | 1.087614 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130044 | 831/1512 | 54.96% | 1.086951 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.129963 | 831/1512 | 54.96% | 1.087108 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 6; keep 1 | 638/1116 | 57.17% | 1.129905 | 831/1512 | 54.96% | 1.087322 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129890 | 831/1512 | 54.96% | 1.087569 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130308 | 831/1512 | 54.96% | 1.087236 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130227 | 831/1512 | 54.96% | 1.087393 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 7; keep 1 | 638/1116 | 57.17% | 1.130169 | 831/1512 | 54.96% | 1.087607 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130154 | 831/1512 | 54.96% | 1.087854 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.130604 | 831/1512 | 54.96% | 1.087579 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130522 | 831/1512 | 54.96% | 1.087736 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 8; keep 1 | 638/1116 | 57.17% | 1.130465 | 831/1512 | 54.96% | 1.087949 |
| Offsets low/mid/high 0.0001/0.0001/0.0001; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130449 | 831/1512 | 54.96% | 1.088197 |
| Offsets calm/hot -0.0001/-0.0001; flip 4; keep 0.875 | 630/1116 | 56.45% | 1.131032 | 831/1512 | 54.96% | 1.086053 |
| Offsets calm/hot -0.0001/-0.0001; flip 4; keep 0.9375 | 630/1116 | 56.45% | 1.130940 | 831/1512 | 54.96% | 1.086061 |
| Offsets calm/hot -0.0001/-0.0001; flip 4; keep 1 | 630/1116 | 56.45% | 1.130859 | 831/1512 | 54.96% | 1.086135 |
| Offsets calm/hot -0.0001/-0.0001; flip 4; keep 1.0625 | 630/1116 | 56.45% | 1.130804 | 831/1512 | 54.96% | 1.086255 |
| Offsets calm/hot -0.0001/-0.0001; flip 5; keep 0.875 | 630/1116 | 56.45% | 1.131011 | 831/1512 | 54.96% | 1.085896 |
| Offsets calm/hot -0.0001/-0.0001; flip 5; keep 0.9375 | 630/1116 | 56.45% | 1.130919 | 831/1512 | 54.96% | 1.085904 |
| Offsets calm/hot -0.0001/-0.0001; flip 5; keep 1 | 630/1116 | 56.45% | 1.130837 | 831/1512 | 54.96% | 1.085978 |
| Offsets calm/hot -0.0001/-0.0001; flip 5; keep 1.0625 | 630/1116 | 56.45% | 1.130782 | 831/1512 | 54.96% | 1.086098 |
| Offsets calm/hot -0.0001/-0.0001; flip 6; keep 0.875 | 630/1116 | 56.45% | 1.130996 | 831/1512 | 54.96% | 1.085807 |
| Offsets calm/hot -0.0001/-0.0001; flip 6; keep 0.9375 | 630/1116 | 56.45% | 1.130904 | 831/1512 | 54.96% | 1.085814 |
| Offsets calm/hot -0.0001/-0.0001; flip 6; keep 1 | 630/1116 | 56.45% | 1.130823 | 831/1512 | 54.96% | 1.085889 |
| Offsets calm/hot -0.0001/-0.0001; flip 6; keep 1.0625 | 630/1116 | 56.45% | 1.130768 | 831/1512 | 54.96% | 1.086009 |
| Offsets calm/hot -0.0001/-0.0001; flip 7; keep 0.875 | 630/1116 | 56.45% | 1.131481 | 831/1512 | 54.96% | 1.085846 |
| Offsets calm/hot -0.0001/-0.0001; flip 7; keep 0.9375 | 630/1116 | 56.45% | 1.131389 | 831/1512 | 54.96% | 1.085853 |
| Offsets calm/hot -0.0001/-0.0001; flip 7; keep 1 | 630/1116 | 56.45% | 1.131307 | 831/1512 | 54.96% | 1.085928 |
| Offsets calm/hot -0.0001/-0.0001; flip 7; keep 1.0625 | 630/1116 | 56.45% | 1.131252 | 831/1512 | 54.96% | 1.086048 |
| Offsets calm/hot -0.0001/-0.0001; flip 8; keep 0.875 | 630/1116 | 56.45% | 1.132171 | 831/1512 | 54.96% | 1.086133 |
| Offsets calm/hot -0.0001/-0.0001; flip 8; keep 0.9375 | 630/1116 | 56.45% | 1.132079 | 831/1512 | 54.96% | 1.086140 |
| Offsets calm/hot -0.0001/-0.0001; flip 8; keep 1 | 630/1116 | 56.45% | 1.131997 | 831/1512 | 54.96% | 1.086215 |
| Offsets calm/hot -0.0001/-0.0001; flip 8; keep 1.0625 | 630/1116 | 56.45% | 1.131942 | 831/1512 | 54.96% | 1.086335 |
| Offsets calm/hot -0.0001/-5e-05; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130793 | 832/1512 | 55.03% | 1.086216 |
| Offsets calm/hot -0.0001/-5e-05; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130693 | 832/1512 | 55.03% | 1.086253 |
| Offsets calm/hot -0.0001/-5e-05; flip 4; keep 1 | 638/1116 | 57.17% | 1.130615 | 832/1512 | 55.03% | 1.086349 |
| Offsets calm/hot -0.0001/-5e-05; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130550 | 832/1512 | 55.03% | 1.086486 |
| Offsets calm/hot -0.0001/-5e-05; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130732 | 832/1512 | 55.03% | 1.086055 |
| Offsets calm/hot -0.0001/-5e-05; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130633 | 832/1512 | 55.03% | 1.086093 |
| Offsets calm/hot -0.0001/-5e-05; flip 5; keep 1 | 638/1116 | 57.17% | 1.130555 | 832/1512 | 55.03% | 1.086189 |
| Offsets calm/hot -0.0001/-5e-05; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130489 | 832/1512 | 55.03% | 1.086326 |
| Offsets calm/hot -0.0001/-5e-05; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130679 | 832/1512 | 55.03% | 1.085939 |
| Offsets calm/hot -0.0001/-5e-05; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130579 | 832/1512 | 55.03% | 1.085977 |
| Offsets calm/hot -0.0001/-5e-05; flip 6; keep 1 | 638/1116 | 57.17% | 1.130502 | 832/1512 | 55.03% | 1.086072 |
| Offsets calm/hot -0.0001/-5e-05; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130436 | 832/1512 | 55.03% | 1.086210 |
| Offsets calm/hot -0.0001/-5e-05; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.131062 | 832/1512 | 55.03% | 1.085943 |
| Offsets calm/hot -0.0001/-5e-05; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130962 | 832/1512 | 55.03% | 1.085981 |
| Offsets calm/hot -0.0001/-5e-05; flip 7; keep 1 | 638/1116 | 57.17% | 1.130885 | 832/1512 | 55.03% | 1.086077 |
| Offsets calm/hot -0.0001/-5e-05; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130819 | 832/1512 | 55.03% | 1.086214 |
| Offsets calm/hot -0.0001/-5e-05; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131718 | 832/1512 | 55.03% | 1.086232 |
| Offsets calm/hot -0.0001/-5e-05; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131618 | 832/1512 | 55.03% | 1.086270 |
| Offsets calm/hot -0.0001/-5e-05; flip 8; keep 1 | 638/1116 | 57.17% | 1.131541 | 832/1512 | 55.03% | 1.086366 |
| Offsets calm/hot -0.0001/-5e-05; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.131475 | 832/1512 | 55.03% | 1.086503 |
| Offsets calm/hot -0.0001/0; flip 4; keep 0.875 | 641/1116 | 57.44% | 1.130579 | 832/1512 | 55.03% | 1.086447 |
| Offsets calm/hot -0.0001/0; flip 4; keep 0.9375 | 641/1116 | 57.44% | 1.130472 | 832/1512 | 55.03% | 1.086510 |
| Offsets calm/hot -0.0001/0; flip 4; keep 1 | 641/1116 | 57.44% | 1.130394 | 832/1512 | 55.03% | 1.086625 |
| Offsets calm/hot -0.0001/0; flip 4; keep 1.0625 | 641/1116 | 57.44% | 1.130326 | 832/1512 | 55.03% | 1.086787 |
| Offsets calm/hot -0.0001/0; flip 5; keep 0.875 | 641/1116 | 57.44% | 1.130437 | 832/1512 | 55.03% | 1.086273 |
| Offsets calm/hot -0.0001/0; flip 5; keep 0.9375 | 641/1116 | 57.44% | 1.130329 | 832/1512 | 55.03% | 1.086336 |
| Offsets calm/hot -0.0001/0; flip 5; keep 1 | 641/1116 | 57.44% | 1.130252 | 832/1512 | 55.03% | 1.086451 |
| Offsets calm/hot -0.0001/0; flip 5; keep 1.0625 | 641/1116 | 57.44% | 1.130183 | 832/1512 | 55.03% | 1.086613 |
| Offsets calm/hot -0.0001/0; flip 6; keep 0.875 | 641/1116 | 57.44% | 1.130362 | 832/1512 | 55.03% | 1.086156 |
| Offsets calm/hot -0.0001/0; flip 6; keep 0.9375 | 641/1116 | 57.44% | 1.130254 | 832/1512 | 55.03% | 1.086219 |
| Offsets calm/hot -0.0001/0; flip 6; keep 1 | 641/1116 | 57.44% | 1.130176 | 832/1512 | 55.03% | 1.086334 |
| Offsets calm/hot -0.0001/0; flip 6; keep 1.0625 | 641/1116 | 57.44% | 1.130108 | 832/1512 | 55.03% | 1.086497 |
| Offsets calm/hot -0.0001/0; flip 7; keep 0.875 | 641/1116 | 57.44% | 1.130660 | 832/1512 | 55.03% | 1.086138 |
| Offsets calm/hot -0.0001/0; flip 7; keep 0.9375 | 641/1116 | 57.44% | 1.130552 | 832/1512 | 55.03% | 1.086201 |
| Offsets calm/hot -0.0001/0; flip 7; keep 1 | 641/1116 | 57.44% | 1.130474 | 832/1512 | 55.03% | 1.086316 |
| Offsets calm/hot -0.0001/0; flip 7; keep 1.0625 | 641/1116 | 57.44% | 1.130406 | 832/1512 | 55.03% | 1.086478 |
| Offsets calm/hot -0.0001/0; flip 8; keep 0.875 | 641/1116 | 57.44% | 1.131271 | 832/1512 | 55.03% | 1.086406 |
| Offsets calm/hot -0.0001/0; flip 8; keep 0.9375 | 641/1116 | 57.44% | 1.131163 | 832/1512 | 55.03% | 1.086469 |
| Offsets calm/hot -0.0001/0; flip 8; keep 1 | 641/1116 | 57.44% | 1.131085 | 832/1512 | 55.03% | 1.086584 |
| Offsets calm/hot -0.0001/0; flip 8; keep 1.0625 | 641/1116 | 57.44% | 1.131017 | 832/1512 | 55.03% | 1.086747 |
| Offsets calm/hot -0.0001/5e-05; flip 4; keep 0.875 | 640/1116 | 57.35% | 1.130365 | 832/1512 | 55.03% | 1.086671 |
| Offsets calm/hot -0.0001/5e-05; flip 4; keep 0.9375 | 640/1116 | 57.35% | 1.130260 | 832/1512 | 55.03% | 1.086750 |
| Offsets calm/hot -0.0001/5e-05; flip 4; keep 1 | 640/1116 | 57.35% | 1.130170 | 832/1512 | 55.03% | 1.086878 |
| Offsets calm/hot -0.0001/5e-05; flip 4; keep 1.0625 | 640/1116 | 57.35% | 1.130113 | 832/1512 | 55.03% | 1.087060 |
| Offsets calm/hot -0.0001/5e-05; flip 5; keep 0.875 | 640/1116 | 57.35% | 1.130093 | 832/1512 | 55.03% | 1.086492 |
| Offsets calm/hot -0.0001/5e-05; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.129988 | 832/1512 | 55.03% | 1.086570 |
| Offsets calm/hot -0.0001/5e-05; flip 5; keep 1 | 640/1116 | 57.35% | 1.129898 | 832/1512 | 55.03% | 1.086698 |
| Offsets calm/hot -0.0001/5e-05; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.129841 | 832/1512 | 55.03% | 1.086880 |
| Offsets calm/hot -0.0001/5e-05; flip 6; keep 0.875 | 640/1116 | 57.35% | 1.130012 | 832/1512 | 55.03% | 1.086360 |
| Offsets calm/hot -0.0001/5e-05; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.129907 | 832/1512 | 55.03% | 1.086438 |
| Offsets calm/hot -0.0001/5e-05; flip 6; keep 1 | 640/1116 | 57.35% | 1.129817 | 832/1512 | 55.03% | 1.086566 |
| Offsets calm/hot -0.0001/5e-05; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.129760 | 832/1512 | 55.03% | 1.086748 |
| Offsets calm/hot -0.0001/5e-05; flip 7; keep 0.875 | 640/1116 | 57.35% | 1.130298 | 832/1512 | 55.03% | 1.086305 |
| Offsets calm/hot -0.0001/5e-05; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.130194 | 832/1512 | 55.03% | 1.086384 |
| Offsets calm/hot -0.0001/5e-05; flip 7; keep 1 | 640/1116 | 57.35% | 1.130103 | 832/1512 | 55.03% | 1.086512 |
| Offsets calm/hot -0.0001/5e-05; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.130047 | 832/1512 | 55.03% | 1.086694 |
| Offsets calm/hot -0.0001/5e-05; flip 8; keep 0.875 | 640/1116 | 57.35% | 1.130760 | 832/1512 | 55.03% | 1.086564 |
| Offsets calm/hot -0.0001/5e-05; flip 8; keep 0.9375 | 640/1116 | 57.35% | 1.130655 | 832/1512 | 55.03% | 1.086643 |
| Offsets calm/hot -0.0001/5e-05; flip 8; keep 1 | 640/1116 | 57.35% | 1.130565 | 832/1512 | 55.03% | 1.086771 |
| Offsets calm/hot -0.0001/5e-05; flip 8; keep 1.0625 | 640/1116 | 57.35% | 1.130508 | 832/1512 | 55.03% | 1.086952 |
| Offsets calm/hot -0.0001/0.0001; flip 4; keep 0.875 | 640/1116 | 57.35% | 1.130178 | 831/1512 | 54.96% | 1.086904 |
| Offsets calm/hot -0.0001/0.0001; flip 4; keep 0.9375 | 640/1116 | 57.35% | 1.130070 | 831/1512 | 54.96% | 1.087000 |
| Offsets calm/hot -0.0001/0.0001; flip 4; keep 1 | 640/1116 | 57.35% | 1.129985 | 831/1512 | 54.96% | 1.087150 |
| Offsets calm/hot -0.0001/0.0001; flip 4; keep 1.0625 | 640/1116 | 57.35% | 1.129937 | 831/1512 | 54.96% | 1.087336 |
| Offsets calm/hot -0.0001/0.0001; flip 5; keep 0.875 | 640/1116 | 57.35% | 1.129798 | 831/1512 | 54.96% | 1.086694 |
| Offsets calm/hot -0.0001/0.0001; flip 5; keep 0.9375 | 640/1116 | 57.35% | 1.129691 | 831/1512 | 54.96% | 1.086789 |
| Offsets calm/hot -0.0001/0.0001; flip 5; keep 1 | 640/1116 | 57.35% | 1.129606 | 831/1512 | 54.96% | 1.086940 |
| Offsets calm/hot -0.0001/0.0001; flip 5; keep 1.0625 | 640/1116 | 57.35% | 1.129557 | 831/1512 | 54.96% | 1.087125 |
| Offsets calm/hot -0.0001/0.0001; flip 6; keep 0.875 | 640/1116 | 57.35% | 1.129695 | 831/1512 | 54.96% | 1.086578 |
| Offsets calm/hot -0.0001/0.0001; flip 6; keep 0.9375 | 640/1116 | 57.35% | 1.129587 | 831/1512 | 54.96% | 1.086674 |
| Offsets calm/hot -0.0001/0.0001; flip 6; keep 1 | 640/1116 | 57.35% | 1.129503 | 831/1512 | 54.96% | 1.086824 |
| Offsets calm/hot -0.0001/0.0001; flip 6; keep 1.0625 | 640/1116 | 57.35% | 1.129454 | 831/1512 | 54.96% | 1.087010 |
| Offsets calm/hot -0.0001/0.0001; flip 7; keep 0.875 | 640/1116 | 57.35% | 1.129959 | 831/1512 | 54.96% | 1.086507 |
| Offsets calm/hot -0.0001/0.0001; flip 7; keep 0.9375 | 640/1116 | 57.35% | 1.129851 | 831/1512 | 54.96% | 1.086603 |
| Offsets calm/hot -0.0001/0.0001; flip 7; keep 1 | 640/1116 | 57.35% | 1.129767 | 831/1512 | 54.96% | 1.086753 |
| Offsets calm/hot -0.0001/0.0001; flip 7; keep 1.0625 | 640/1116 | 57.35% | 1.129718 | 831/1512 | 54.96% | 1.086939 |
| Offsets calm/hot -0.0001/0.0001; flip 8; keep 0.875 | 640/1116 | 57.35% | 1.130254 | 831/1512 | 54.96% | 1.086734 |
| Offsets calm/hot -0.0001/0.0001; flip 8; keep 0.9375 | 640/1116 | 57.35% | 1.130147 | 831/1512 | 54.96% | 1.086830 |
| Offsets calm/hot -0.0001/0.0001; flip 8; keep 1 | 640/1116 | 57.35% | 1.130062 | 831/1512 | 54.96% | 1.086981 |
| Offsets calm/hot -0.0001/0.0001; flip 8; keep 1.0625 | 640/1116 | 57.35% | 1.130013 | 831/1512 | 54.96% | 1.087166 |
| Offsets calm/hot -5e-05/-0.0001; flip 4; keep 0.875 | 627/1116 | 56.18% | 1.131119 | 832/1512 | 55.03% | 1.086097 |
| Offsets calm/hot -5e-05/-0.0001; flip 4; keep 0.9375 | 627/1116 | 56.18% | 1.131027 | 832/1512 | 55.03% | 1.086124 |
| Offsets calm/hot -5e-05/-0.0001; flip 4; keep 1 | 627/1116 | 56.18% | 1.130948 | 832/1512 | 55.03% | 1.086213 |
| Offsets calm/hot -5e-05/-0.0001; flip 4; keep 1.0625 | 627/1116 | 56.18% | 1.130899 | 832/1512 | 55.03% | 1.086348 |
| Offsets calm/hot -5e-05/-0.0001; flip 5; keep 0.875 | 627/1116 | 56.18% | 1.131097 | 832/1512 | 55.03% | 1.085957 |
| Offsets calm/hot -5e-05/-0.0001; flip 5; keep 0.9375 | 627/1116 | 56.18% | 1.131005 | 832/1512 | 55.03% | 1.085984 |
| Offsets calm/hot -5e-05/-0.0001; flip 5; keep 1 | 627/1116 | 56.18% | 1.130927 | 832/1512 | 55.03% | 1.086074 |
| Offsets calm/hot -5e-05/-0.0001; flip 5; keep 1.0625 | 627/1116 | 56.18% | 1.130878 | 832/1512 | 55.03% | 1.086208 |
| Offsets calm/hot -5e-05/-0.0001; flip 6; keep 0.875 | 627/1116 | 56.18% | 1.131083 | 832/1512 | 55.03% | 1.085878 |
| Offsets calm/hot -5e-05/-0.0001; flip 6; keep 0.9375 | 627/1116 | 56.18% | 1.130991 | 832/1512 | 55.03% | 1.085905 |
| Offsets calm/hot -5e-05/-0.0001; flip 6; keep 1 | 627/1116 | 56.18% | 1.130912 | 832/1512 | 55.03% | 1.085994 |
| Offsets calm/hot -5e-05/-0.0001; flip 6; keep 1.0625 | 627/1116 | 56.18% | 1.130863 | 832/1512 | 55.03% | 1.086129 |
| Offsets calm/hot -5e-05/-0.0001; flip 7; keep 0.875 | 627/1116 | 56.18% | 1.131567 | 832/1512 | 55.03% | 1.085997 |
| Offsets calm/hot -5e-05/-0.0001; flip 7; keep 0.9375 | 627/1116 | 56.18% | 1.131475 | 832/1512 | 55.03% | 1.086023 |
| Offsets calm/hot -5e-05/-0.0001; flip 7; keep 1 | 627/1116 | 56.18% | 1.131397 | 832/1512 | 55.03% | 1.086113 |
| Offsets calm/hot -5e-05/-0.0001; flip 7; keep 1.0625 | 627/1116 | 56.18% | 1.131347 | 832/1512 | 55.03% | 1.086248 |
| Offsets calm/hot -5e-05/-0.0001; flip 8; keep 0.875 | 627/1116 | 56.18% | 1.132257 | 832/1512 | 55.03% | 1.086330 |
| Offsets calm/hot -5e-05/-0.0001; flip 8; keep 0.9375 | 627/1116 | 56.18% | 1.132165 | 832/1512 | 55.03% | 1.086356 |
| Offsets calm/hot -5e-05/-0.0001; flip 8; keep 1 | 627/1116 | 56.18% | 1.132087 | 832/1512 | 55.03% | 1.086446 |
| Offsets calm/hot -5e-05/-0.0001; flip 8; keep 1.0625 | 627/1116 | 56.18% | 1.132037 | 832/1512 | 55.03% | 1.086581 |
| Offsets calm/hot -5e-05/-5e-05; flip 4; keep 0.875 | 635/1116 | 56.90% | 1.130879 | 833/1512 | 55.09% | 1.086260 |
| Offsets calm/hot -5e-05/-5e-05; flip 4; keep 0.9375 | 635/1116 | 56.90% | 1.130779 | 833/1512 | 55.09% | 1.086317 |
| Offsets calm/hot -5e-05/-5e-05; flip 4; keep 1 | 635/1116 | 56.90% | 1.130705 | 833/1512 | 55.09% | 1.086428 |
| Offsets calm/hot -5e-05/-5e-05; flip 4; keep 1.0625 | 635/1116 | 56.90% | 1.130645 | 833/1512 | 55.09% | 1.086579 |
| Offsets calm/hot -5e-05/-5e-05; flip 5; keep 0.875 | 635/1116 | 56.90% | 1.130819 | 833/1512 | 55.09% | 1.086117 |
| Offsets calm/hot -5e-05/-5e-05; flip 5; keep 0.9375 | 635/1116 | 56.90% | 1.130719 | 833/1512 | 55.09% | 1.086173 |
| Offsets calm/hot -5e-05/-5e-05; flip 5; keep 1 | 635/1116 | 56.90% | 1.130645 | 833/1512 | 55.09% | 1.086284 |
| Offsets calm/hot -5e-05/-5e-05; flip 5; keep 1.0625 | 635/1116 | 56.90% | 1.130585 | 833/1512 | 55.09% | 1.086436 |
| Offsets calm/hot -5e-05/-5e-05; flip 6; keep 0.875 | 635/1116 | 56.90% | 1.130765 | 833/1512 | 55.09% | 1.086010 |
| Offsets calm/hot -5e-05/-5e-05; flip 6; keep 0.9375 | 635/1116 | 56.90% | 1.130666 | 833/1512 | 55.09% | 1.086067 |
| Offsets calm/hot -5e-05/-5e-05; flip 6; keep 1 | 635/1116 | 56.90% | 1.130591 | 833/1512 | 55.09% | 1.086178 |
| Offsets calm/hot -5e-05/-5e-05; flip 6; keep 1.0625 | 635/1116 | 56.90% | 1.130531 | 833/1512 | 55.09% | 1.086330 |
| Offsets calm/hot -5e-05/-5e-05; flip 7; keep 0.875 | 635/1116 | 56.90% | 1.131148 | 833/1512 | 55.09% | 1.086094 |
| Offsets calm/hot -5e-05/-5e-05; flip 7; keep 0.9375 | 635/1116 | 56.90% | 1.131049 | 833/1512 | 55.09% | 1.086151 |
| Offsets calm/hot -5e-05/-5e-05; flip 7; keep 1 | 635/1116 | 56.90% | 1.130974 | 833/1512 | 55.09% | 1.086262 |
| Offsets calm/hot -5e-05/-5e-05; flip 7; keep 1.0625 | 635/1116 | 56.90% | 1.130914 | 833/1512 | 55.09% | 1.086414 |
| Offsets calm/hot -5e-05/-5e-05; flip 8; keep 0.875 | 635/1116 | 56.90% | 1.131804 | 833/1512 | 55.09% | 1.086429 |
| Offsets calm/hot -5e-05/-5e-05; flip 8; keep 0.9375 | 635/1116 | 56.90% | 1.131704 | 833/1512 | 55.09% | 1.086486 |
| Offsets calm/hot -5e-05/-5e-05; flip 8; keep 1 | 635/1116 | 56.90% | 1.131630 | 833/1512 | 55.09% | 1.086597 |
| Offsets calm/hot -5e-05/-5e-05; flip 8; keep 1.0625 | 635/1116 | 56.90% | 1.131570 | 833/1512 | 55.09% | 1.086749 |
| Offsets calm/hot -5e-05/0; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130666 | 833/1512 | 55.09% | 1.086491 |
| Offsets calm/hot -5e-05/0; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130558 | 833/1512 | 55.09% | 1.086573 |
| Offsets calm/hot -5e-05/0; flip 4; keep 1 | 638/1116 | 57.17% | 1.130483 | 833/1512 | 55.09% | 1.086703 |
| Offsets calm/hot -5e-05/0; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130421 | 833/1512 | 55.09% | 1.086880 |
| Offsets calm/hot -5e-05/0; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130523 | 833/1512 | 55.09% | 1.086335 |
| Offsets calm/hot -5e-05/0; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130416 | 833/1512 | 55.09% | 1.086416 |
| Offsets calm/hot -5e-05/0; flip 5; keep 1 | 638/1116 | 57.17% | 1.130341 | 833/1512 | 55.09% | 1.086547 |
| Offsets calm/hot -5e-05/0; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130279 | 833/1512 | 55.09% | 1.086724 |
| Offsets calm/hot -5e-05/0; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130448 | 833/1512 | 55.09% | 1.086228 |
| Offsets calm/hot -5e-05/0; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130340 | 833/1512 | 55.09% | 1.086309 |
| Offsets calm/hot -5e-05/0; flip 6; keep 1 | 638/1116 | 57.17% | 1.130266 | 833/1512 | 55.09% | 1.086440 |
| Offsets calm/hot -5e-05/0; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130203 | 833/1512 | 55.09% | 1.086617 |
| Offsets calm/hot -5e-05/0; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130746 | 833/1512 | 55.09% | 1.086289 |
| Offsets calm/hot -5e-05/0; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130638 | 833/1512 | 55.09% | 1.086371 |
| Offsets calm/hot -5e-05/0; flip 7; keep 1 | 638/1116 | 57.17% | 1.130564 | 833/1512 | 55.09% | 1.086501 |
| Offsets calm/hot -5e-05/0; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130501 | 833/1512 | 55.09% | 1.086678 |
| Offsets calm/hot -5e-05/0; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131357 | 833/1512 | 55.09% | 1.086603 |
| Offsets calm/hot -5e-05/0; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131249 | 833/1512 | 55.09% | 1.086685 |
| Offsets calm/hot -5e-05/0; flip 8; keep 1 | 638/1116 | 57.17% | 1.131175 | 833/1512 | 55.09% | 1.086816 |
| Offsets calm/hot -5e-05/0; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.131112 | 833/1512 | 55.09% | 1.086993 |
| Offsets calm/hot -5e-05/5e-05; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130451 | 833/1512 | 55.09% | 1.086715 |
| Offsets calm/hot -5e-05/5e-05; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130347 | 833/1512 | 55.09% | 1.086813 |
| Offsets calm/hot -5e-05/5e-05; flip 4; keep 1 | 637/1116 | 57.08% | 1.130260 | 833/1512 | 55.09% | 1.086956 |
| Offsets calm/hot -5e-05/5e-05; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130208 | 833/1512 | 55.09% | 1.087153 |
| Offsets calm/hot -5e-05/5e-05; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.130179 | 833/1512 | 55.09% | 1.086553 |
| Offsets calm/hot -5e-05/5e-05; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.130074 | 833/1512 | 55.09% | 1.086651 |
| Offsets calm/hot -5e-05/5e-05; flip 5; keep 1 | 637/1116 | 57.08% | 1.129987 | 833/1512 | 55.09% | 1.086794 |
| Offsets calm/hot -5e-05/5e-05; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129936 | 833/1512 | 55.09% | 1.086990 |
| Offsets calm/hot -5e-05/5e-05; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.130098 | 833/1512 | 55.09% | 1.086431 |
| Offsets calm/hot -5e-05/5e-05; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129994 | 833/1512 | 55.09% | 1.086529 |
| Offsets calm/hot -5e-05/5e-05; flip 6; keep 1 | 637/1116 | 57.08% | 1.129907 | 833/1512 | 55.09% | 1.086672 |
| Offsets calm/hot -5e-05/5e-05; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129855 | 833/1512 | 55.09% | 1.086868 |
| Offsets calm/hot -5e-05/5e-05; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130385 | 833/1512 | 55.09% | 1.086456 |
| Offsets calm/hot -5e-05/5e-05; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.130280 | 833/1512 | 55.09% | 1.086554 |
| Offsets calm/hot -5e-05/5e-05; flip 7; keep 1 | 637/1116 | 57.08% | 1.130193 | 833/1512 | 55.09% | 1.086697 |
| Offsets calm/hot -5e-05/5e-05; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.130142 | 833/1512 | 55.09% | 1.086893 |
| Offsets calm/hot -5e-05/5e-05; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.130846 | 833/1512 | 55.09% | 1.086761 |
| Offsets calm/hot -5e-05/5e-05; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.130741 | 833/1512 | 55.09% | 1.086859 |
| Offsets calm/hot -5e-05/5e-05; flip 8; keep 1 | 637/1116 | 57.08% | 1.130654 | 833/1512 | 55.09% | 1.087002 |
| Offsets calm/hot -5e-05/5e-05; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130603 | 833/1512 | 55.09% | 1.087198 |
| Offsets calm/hot -5e-05/0.0001; flip 4; keep 0.875 | 637/1116 | 57.08% | 1.130264 | 832/1512 | 55.03% | 1.086949 |
| Offsets calm/hot -5e-05/0.0001; flip 4; keep 0.9375 | 637/1116 | 57.08% | 1.130156 | 832/1512 | 55.03% | 1.087063 |
| Offsets calm/hot -5e-05/0.0001; flip 4; keep 1 | 637/1116 | 57.08% | 1.130075 | 832/1512 | 55.03% | 1.087229 |
| Offsets calm/hot -5e-05/0.0001; flip 4; keep 1.0625 | 637/1116 | 57.08% | 1.130032 | 832/1512 | 55.03% | 1.087429 |
| Offsets calm/hot -5e-05/0.0001; flip 5; keep 0.875 | 637/1116 | 57.08% | 1.129884 | 832/1512 | 55.03% | 1.086755 |
| Offsets calm/hot -5e-05/0.0001; flip 5; keep 0.9375 | 637/1116 | 57.08% | 1.129777 | 832/1512 | 55.03% | 1.086870 |
| Offsets calm/hot -5e-05/0.0001; flip 5; keep 1 | 637/1116 | 57.08% | 1.129696 | 832/1512 | 55.03% | 1.087035 |
| Offsets calm/hot -5e-05/0.0001; flip 5; keep 1.0625 | 637/1116 | 57.08% | 1.129652 | 832/1512 | 55.03% | 1.087235 |
| Offsets calm/hot -5e-05/0.0001; flip 6; keep 0.875 | 637/1116 | 57.08% | 1.129781 | 832/1512 | 55.03% | 1.086650 |
| Offsets calm/hot -5e-05/0.0001; flip 6; keep 0.9375 | 637/1116 | 57.08% | 1.129674 | 832/1512 | 55.03% | 1.086765 |
| Offsets calm/hot -5e-05/0.0001; flip 6; keep 1 | 637/1116 | 57.08% | 1.129592 | 832/1512 | 55.03% | 1.086930 |
| Offsets calm/hot -5e-05/0.0001; flip 6; keep 1.0625 | 637/1116 | 57.08% | 1.129549 | 832/1512 | 55.03% | 1.087130 |
| Offsets calm/hot -5e-05/0.0001; flip 7; keep 0.875 | 637/1116 | 57.08% | 1.130045 | 832/1512 | 55.03% | 1.086658 |
| Offsets calm/hot -5e-05/0.0001; flip 7; keep 0.9375 | 637/1116 | 57.08% | 1.129938 | 832/1512 | 55.03% | 1.086773 |
| Offsets calm/hot -5e-05/0.0001; flip 7; keep 1 | 637/1116 | 57.08% | 1.129856 | 832/1512 | 55.03% | 1.086939 |
| Offsets calm/hot -5e-05/0.0001; flip 7; keep 1.0625 | 637/1116 | 57.08% | 1.129813 | 832/1512 | 55.03% | 1.087139 |
| Offsets calm/hot -5e-05/0.0001; flip 8; keep 0.875 | 637/1116 | 57.08% | 1.130340 | 832/1512 | 55.03% | 1.086931 |
| Offsets calm/hot -5e-05/0.0001; flip 8; keep 0.9375 | 637/1116 | 57.08% | 1.130233 | 832/1512 | 55.03% | 1.087046 |
| Offsets calm/hot -5e-05/0.0001; flip 8; keep 1 | 637/1116 | 57.08% | 1.130152 | 832/1512 | 55.03% | 1.087212 |
| Offsets calm/hot -5e-05/0.0001; flip 8; keep 1.0625 | 637/1116 | 57.08% | 1.130109 | 832/1512 | 55.03% | 1.087412 |
| Offsets calm/hot 0/-0.0001; flip 4; keep 0.875 | 628/1116 | 56.27% | 1.131205 | 832/1512 | 55.03% | 1.086157 |
| Offsets calm/hot 0/-0.0001; flip 4; keep 0.9375 | 628/1116 | 56.27% | 1.131119 | 832/1512 | 55.03% | 1.086198 |
| Offsets calm/hot 0/-0.0001; flip 4; keep 1 | 628/1116 | 56.27% | 1.131042 | 832/1512 | 55.03% | 1.086303 |
| Offsets calm/hot 0/-0.0001; flip 4; keep 1.0625 | 628/1116 | 56.27% | 1.131001 | 832/1512 | 55.03% | 1.086455 |
| Offsets calm/hot 0/-0.0001; flip 5; keep 0.875 | 628/1116 | 56.27% | 1.131184 | 832/1512 | 55.03% | 1.086027 |
| Offsets calm/hot 0/-0.0001; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131098 | 832/1512 | 55.03% | 1.086068 |
| Offsets calm/hot 0/-0.0001; flip 5; keep 1 | 628/1116 | 56.27% | 1.131021 | 832/1512 | 55.03% | 1.086173 |
| Offsets calm/hot 0/-0.0001; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.130980 | 832/1512 | 55.03% | 1.086325 |
| Offsets calm/hot 0/-0.0001; flip 6; keep 0.875 | 628/1116 | 56.27% | 1.131169 | 832/1512 | 55.03% | 1.085958 |
| Offsets calm/hot 0/-0.0001; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131083 | 832/1512 | 55.03% | 1.085998 |
| Offsets calm/hot 0/-0.0001; flip 6; keep 1 | 628/1116 | 56.27% | 1.131006 | 832/1512 | 55.03% | 1.086103 |
| Offsets calm/hot 0/-0.0001; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.130965 | 832/1512 | 55.03% | 1.086256 |
| Offsets calm/hot 0/-0.0001; flip 7; keep 0.875 | 628/1116 | 56.27% | 1.131653 | 832/1512 | 55.03% | 1.086179 |
| Offsets calm/hot 0/-0.0001; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131568 | 832/1512 | 55.03% | 1.086219 |
| Offsets calm/hot 0/-0.0001; flip 7; keep 1 | 628/1116 | 56.27% | 1.131491 | 832/1512 | 55.03% | 1.086325 |
| Offsets calm/hot 0/-0.0001; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131450 | 832/1512 | 55.03% | 1.086477 |
| Offsets calm/hot 0/-0.0001; flip 8; keep 0.875 | 628/1116 | 56.27% | 1.132343 | 832/1512 | 55.03% | 1.086535 |
| Offsets calm/hot 0/-0.0001; flip 8; keep 0.9375 | 628/1116 | 56.27% | 1.132258 | 832/1512 | 55.03% | 1.086576 |
| Offsets calm/hot 0/-0.0001; flip 8; keep 1 | 628/1116 | 56.27% | 1.132181 | 832/1512 | 55.03% | 1.086681 |
| Offsets calm/hot 0/-0.0001; flip 8; keep 1.0625 | 628/1116 | 56.27% | 1.132140 | 832/1512 | 55.03% | 1.086833 |
| Offsets calm/hot 0/-5e-05; flip 4; keep 0.875 | 636/1116 | 56.99% | 1.130965 | 833/1512 | 55.09% | 1.086320 |
| Offsets calm/hot 0/-5e-05; flip 4; keep 0.9375 | 636/1116 | 56.99% | 1.130872 | 833/1512 | 55.09% | 1.086390 |
| Offsets calm/hot 0/-5e-05; flip 4; keep 1 | 636/1116 | 56.99% | 1.130799 | 833/1512 | 55.09% | 1.086517 |
| Offsets calm/hot 0/-5e-05; flip 4; keep 1.0625 | 636/1116 | 56.99% | 1.130748 | 833/1512 | 55.09% | 1.086687 |
| Offsets calm/hot 0/-5e-05; flip 5; keep 0.875 | 636/1116 | 56.99% | 1.130905 | 833/1512 | 55.09% | 1.086186 |
| Offsets calm/hot 0/-5e-05; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130811 | 833/1512 | 55.09% | 1.086257 |
| Offsets calm/hot 0/-5e-05; flip 5; keep 1 | 636/1116 | 56.99% | 1.130739 | 833/1512 | 55.09% | 1.086384 |
| Offsets calm/hot 0/-5e-05; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130687 | 833/1512 | 55.09% | 1.086553 |
| Offsets calm/hot 0/-5e-05; flip 6; keep 0.875 | 636/1116 | 56.99% | 1.130852 | 833/1512 | 55.09% | 1.086090 |
| Offsets calm/hot 0/-5e-05; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130758 | 833/1512 | 55.09% | 1.086161 |
| Offsets calm/hot 0/-5e-05; flip 6; keep 1 | 636/1116 | 56.99% | 1.130685 | 833/1512 | 55.09% | 1.086287 |
| Offsets calm/hot 0/-5e-05; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130634 | 833/1512 | 55.09% | 1.086457 |
| Offsets calm/hot 0/-5e-05; flip 7; keep 0.875 | 636/1116 | 56.99% | 1.131235 | 833/1512 | 55.09% | 1.086276 |
| Offsets calm/hot 0/-5e-05; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.131141 | 833/1512 | 55.09% | 1.086347 |
| Offsets calm/hot 0/-5e-05; flip 7; keep 1 | 636/1116 | 56.99% | 1.131068 | 833/1512 | 55.09% | 1.086473 |
| Offsets calm/hot 0/-5e-05; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.131017 | 833/1512 | 55.09% | 1.086643 |
| Offsets calm/hot 0/-5e-05; flip 8; keep 0.875 | 636/1116 | 56.99% | 1.131890 | 833/1512 | 55.09% | 1.086635 |
| Offsets calm/hot 0/-5e-05; flip 8; keep 0.9375 | 636/1116 | 56.99% | 1.131797 | 833/1512 | 55.09% | 1.086705 |
| Offsets calm/hot 0/-5e-05; flip 8; keep 1 | 636/1116 | 56.99% | 1.131724 | 833/1512 | 55.09% | 1.086832 |
| Offsets calm/hot 0/-5e-05; flip 8; keep 1.0625 | 636/1116 | 56.99% | 1.131673 | 833/1512 | 55.09% | 1.087001 |
| Offsets calm/hot 0/0; flip 4; keep 0.875 | 639/1116 | 57.26% | 1.130752 | 833/1512 | 55.09% | 1.086551 |
| Offsets calm/hot 0/0; flip 4; keep 0.9375 | 639/1116 | 57.26% | 1.130650 | 833/1512 | 55.09% | 1.086647 |
| Offsets calm/hot 0/0; flip 4; keep 1 | 639/1116 | 57.26% | 1.130577 | 833/1512 | 55.09% | 1.086793 |
| Offsets calm/hot 0/0; flip 4; keep 1.0625 | 639/1116 | 57.26% | 1.130523 | 833/1512 | 55.09% | 1.086988 |
| Offsets calm/hot 0/0; flip 5; keep 0.875 | 639/1116 | 57.26% | 1.130610 | 833/1512 | 55.09% | 1.086404 |
| Offsets calm/hot 0/0; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130508 | 833/1512 | 55.09% | 1.086500 |
| Offsets calm/hot 0/0; flip 5; keep 1 | 639/1116 | 57.26% | 1.130435 | 833/1512 | 55.09% | 1.086646 |
| Offsets calm/hot 0/0; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130381 | 833/1512 | 55.09% | 1.086841 |
| Offsets calm/hot 0/0; flip 6; keep 0.875 | 639/1116 | 57.26% | 1.130534 | 833/1512 | 55.09% | 1.086307 |
| Offsets calm/hot 0/0; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130433 | 833/1512 | 55.09% | 1.086403 |
| Offsets calm/hot 0/0; flip 6; keep 1 | 639/1116 | 57.26% | 1.130359 | 833/1512 | 55.09% | 1.086549 |
| Offsets calm/hot 0/0; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130306 | 833/1512 | 55.09% | 1.086744 |
| Offsets calm/hot 0/0; flip 7; keep 0.875 | 639/1116 | 57.26% | 1.130832 | 833/1512 | 55.09% | 1.086471 |
| Offsets calm/hot 0/0; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130731 | 833/1512 | 55.09% | 1.086567 |
| Offsets calm/hot 0/0; flip 7; keep 1 | 639/1116 | 57.26% | 1.130658 | 833/1512 | 55.09% | 1.086713 |
| Offsets calm/hot 0/0; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130604 | 833/1512 | 55.09% | 1.086908 |
| Offsets calm/hot 0/0; flip 8; keep 0.875 | 639/1116 | 57.26% | 1.131443 | 833/1512 | 55.09% | 1.086809 |
| Offsets calm/hot 0/0; flip 8; keep 0.9375 | 639/1116 | 57.26% | 1.131342 | 833/1512 | 55.09% | 1.086905 |
| Offsets calm/hot 0/0; flip 8; keep 1 | 639/1116 | 57.26% | 1.131269 | 833/1512 | 55.09% | 1.087050 |
| Offsets calm/hot 0/0; flip 8; keep 1.0625 | 639/1116 | 57.26% | 1.131215 | 833/1512 | 55.09% | 1.087245 |
| Offsets calm/hot 0/5e-05; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130537 | 833/1512 | 55.09% | 1.086775 |
| Offsets calm/hot 0/5e-05; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130439 | 833/1512 | 55.09% | 1.086887 |
| Offsets calm/hot 0/5e-05; flip 4; keep 1 | 638/1116 | 57.17% | 1.130353 | 833/1512 | 55.09% | 1.087045 |
| Offsets calm/hot 0/5e-05; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130311 | 833/1512 | 55.09% | 1.087260 |
| Offsets calm/hot 0/5e-05; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130265 | 833/1512 | 55.09% | 1.086623 |
| Offsets calm/hot 0/5e-05; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130167 | 833/1512 | 55.09% | 1.086734 |
| Offsets calm/hot 0/5e-05; flip 5; keep 1 | 638/1116 | 57.17% | 1.130081 | 833/1512 | 55.09% | 1.086893 |
| Offsets calm/hot 0/5e-05; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130039 | 833/1512 | 55.09% | 1.087107 |
| Offsets calm/hot 0/5e-05; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130185 | 833/1512 | 55.09% | 1.086511 |
| Offsets calm/hot 0/5e-05; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130086 | 833/1512 | 55.09% | 1.086622 |
| Offsets calm/hot 0/5e-05; flip 6; keep 1 | 638/1116 | 57.17% | 1.130000 | 833/1512 | 55.09% | 1.086781 |
| Offsets calm/hot 0/5e-05; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129958 | 833/1512 | 55.09% | 1.086995 |
| Offsets calm/hot 0/5e-05; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130471 | 833/1512 | 55.09% | 1.086638 |
| Offsets calm/hot 0/5e-05; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130373 | 833/1512 | 55.09% | 1.086750 |
| Offsets calm/hot 0/5e-05; flip 7; keep 1 | 638/1116 | 57.17% | 1.130287 | 833/1512 | 55.09% | 1.086909 |
| Offsets calm/hot 0/5e-05; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130244 | 833/1512 | 55.09% | 1.087123 |
| Offsets calm/hot 0/5e-05; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.130932 | 833/1512 | 55.09% | 1.086966 |
| Offsets calm/hot 0/5e-05; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130834 | 833/1512 | 55.09% | 1.087078 |
| Offsets calm/hot 0/5e-05; flip 8; keep 1 | 638/1116 | 57.17% | 1.130748 | 833/1512 | 55.09% | 1.087237 |
| Offsets calm/hot 0/5e-05; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130706 | 833/1512 | 55.09% | 1.087451 |
| Offsets calm/hot 0/0.0001; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130350 | 832/1512 | 55.03% | 1.087008 |
| Offsets calm/hot 0/0.0001; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130249 | 832/1512 | 55.03% | 1.087137 |
| Offsets calm/hot 0/0.0001; flip 4; keep 1 | 638/1116 | 57.17% | 1.130169 | 832/1512 | 55.03% | 1.087318 |
| Offsets calm/hot 0/0.0001; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130134 | 832/1512 | 55.03% | 1.087536 |
| Offsets calm/hot 0/0.0001; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.129971 | 832/1512 | 55.03% | 1.086825 |
| Offsets calm/hot 0/0.0001; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.129869 | 832/1512 | 55.03% | 1.086954 |
| Offsets calm/hot 0/0.0001; flip 5; keep 1 | 638/1116 | 57.17% | 1.129789 | 832/1512 | 55.03% | 1.087135 |
| Offsets calm/hot 0/0.0001; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.129755 | 832/1512 | 55.03% | 1.087352 |
| Offsets calm/hot 0/0.0001; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.129867 | 832/1512 | 55.03% | 1.086729 |
| Offsets calm/hot 0/0.0001; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.129766 | 832/1512 | 55.03% | 1.086858 |
| Offsets calm/hot 0/0.0001; flip 6; keep 1 | 638/1116 | 57.17% | 1.129686 | 832/1512 | 55.03% | 1.087039 |
| Offsets calm/hot 0/0.0001; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129652 | 832/1512 | 55.03% | 1.087257 |
| Offsets calm/hot 0/0.0001; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130131 | 832/1512 | 55.03% | 1.086841 |
| Offsets calm/hot 0/0.0001; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130030 | 832/1512 | 55.03% | 1.086969 |
| Offsets calm/hot 0/0.0001; flip 7; keep 1 | 638/1116 | 57.17% | 1.129950 | 832/1512 | 55.03% | 1.087150 |
| Offsets calm/hot 0/0.0001; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.129916 | 832/1512 | 55.03% | 1.087368 |
| Offsets calm/hot 0/0.0001; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.130427 | 832/1512 | 55.03% | 1.087137 |
| Offsets calm/hot 0/0.0001; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130326 | 832/1512 | 55.03% | 1.087266 |
| Offsets calm/hot 0/0.0001; flip 8; keep 1 | 638/1116 | 57.17% | 1.130246 | 832/1512 | 55.03% | 1.087447 |
| Offsets calm/hot 0/0.0001; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130211 | 832/1512 | 55.03% | 1.087664 |
| Offsets calm/hot 5e-05/-0.0001; flip 4; keep 0.875 | 628/1116 | 56.27% | 1.131291 | 832/1512 | 55.03% | 1.086231 |
| Offsets calm/hot 5e-05/-0.0001; flip 4; keep 0.9375 | 628/1116 | 56.27% | 1.131215 | 832/1512 | 55.03% | 1.086286 |
| Offsets calm/hot 5e-05/-0.0001; flip 4; keep 1 | 628/1116 | 56.27% | 1.131150 | 832/1512 | 55.03% | 1.086404 |
| Offsets calm/hot 5e-05/-0.0001; flip 4; keep 1.0625 | 628/1116 | 56.27% | 1.131111 | 832/1512 | 55.03% | 1.086569 |
| Offsets calm/hot 5e-05/-0.0001; flip 5; keep 0.875 | 628/1116 | 56.27% | 1.131270 | 832/1512 | 55.03% | 1.086111 |
| Offsets calm/hot 5e-05/-0.0001; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131194 | 832/1512 | 55.03% | 1.086166 |
| Offsets calm/hot 5e-05/-0.0001; flip 5; keep 1 | 628/1116 | 56.27% | 1.131128 | 832/1512 | 55.03% | 1.086284 |
| Offsets calm/hot 5e-05/-0.0001; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131090 | 832/1512 | 55.03% | 1.086449 |
| Offsets calm/hot 5e-05/-0.0001; flip 6; keep 0.875 | 628/1116 | 56.27% | 1.131255 | 832/1512 | 55.03% | 1.086051 |
| Offsets calm/hot 5e-05/-0.0001; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131179 | 832/1512 | 55.03% | 1.086106 |
| Offsets calm/hot 5e-05/-0.0001; flip 6; keep 1 | 628/1116 | 56.27% | 1.131114 | 832/1512 | 55.03% | 1.086225 |
| Offsets calm/hot 5e-05/-0.0001; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131075 | 832/1512 | 55.03% | 1.086389 |
| Offsets calm/hot 5e-05/-0.0001; flip 7; keep 0.875 | 628/1116 | 56.27% | 1.131740 | 832/1512 | 55.03% | 1.086375 |
| Offsets calm/hot 5e-05/-0.0001; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131663 | 832/1512 | 55.03% | 1.086430 |
| Offsets calm/hot 5e-05/-0.0001; flip 7; keep 1 | 628/1116 | 56.27% | 1.131598 | 832/1512 | 55.03% | 1.086549 |
| Offsets calm/hot 5e-05/-0.0001; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131559 | 832/1512 | 55.03% | 1.086713 |
| Offsets calm/hot 5e-05/-0.0001; flip 8; keep 0.875 | 628/1116 | 56.27% | 1.132430 | 832/1512 | 55.03% | 1.086754 |
| Offsets calm/hot 5e-05/-0.0001; flip 8; keep 0.9375 | 628/1116 | 56.27% | 1.132353 | 832/1512 | 55.03% | 1.086809 |
| Offsets calm/hot 5e-05/-0.0001; flip 8; keep 1 | 628/1116 | 56.27% | 1.132288 | 832/1512 | 55.03% | 1.086928 |
| Offsets calm/hot 5e-05/-0.0001; flip 8; keep 1.0625 | 628/1116 | 56.27% | 1.132249 | 832/1512 | 55.03% | 1.087092 |
| Offsets calm/hot 5e-05/-5e-05; flip 4; keep 0.875 | 636/1116 | 56.99% | 1.131051 | 833/1512 | 55.09% | 1.086394 |
| Offsets calm/hot 5e-05/-5e-05; flip 4; keep 0.9375 | 636/1116 | 56.99% | 1.130967 | 833/1512 | 55.09% | 1.086479 |
| Offsets calm/hot 5e-05/-5e-05; flip 4; keep 1 | 636/1116 | 56.99% | 1.130906 | 833/1512 | 55.09% | 1.086619 |
| Offsets calm/hot 5e-05/-5e-05; flip 4; keep 1.0625 | 636/1116 | 56.99% | 1.130857 | 833/1512 | 55.09% | 1.086800 |
| Offsets calm/hot 5e-05/-5e-05; flip 5; keep 0.875 | 636/1116 | 56.99% | 1.130991 | 833/1512 | 55.09% | 1.086270 |
| Offsets calm/hot 5e-05/-5e-05; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.130907 | 833/1512 | 55.09% | 1.086355 |
| Offsets calm/hot 5e-05/-5e-05; flip 5; keep 1 | 636/1116 | 56.99% | 1.130846 | 833/1512 | 55.09% | 1.086495 |
| Offsets calm/hot 5e-05/-5e-05; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130797 | 833/1512 | 55.09% | 1.086677 |
| Offsets calm/hot 5e-05/-5e-05; flip 6; keep 0.875 | 636/1116 | 56.99% | 1.130938 | 833/1512 | 55.09% | 1.086183 |
| Offsets calm/hot 5e-05/-5e-05; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130854 | 833/1512 | 55.09% | 1.086269 |
| Offsets calm/hot 5e-05/-5e-05; flip 6; keep 1 | 636/1116 | 56.99% | 1.130793 | 833/1512 | 55.09% | 1.086409 |
| Offsets calm/hot 5e-05/-5e-05; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130743 | 833/1512 | 55.09% | 1.086590 |
| Offsets calm/hot 5e-05/-5e-05; flip 7; keep 0.875 | 636/1116 | 56.99% | 1.131321 | 833/1512 | 55.09% | 1.086472 |
| Offsets calm/hot 5e-05/-5e-05; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.131237 | 833/1512 | 55.09% | 1.086557 |
| Offsets calm/hot 5e-05/-5e-05; flip 7; keep 1 | 636/1116 | 56.99% | 1.131176 | 833/1512 | 55.09% | 1.086697 |
| Offsets calm/hot 5e-05/-5e-05; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.131126 | 833/1512 | 55.09% | 1.086879 |
| Offsets calm/hot 5e-05/-5e-05; flip 8; keep 0.875 | 636/1116 | 56.99% | 1.131977 | 833/1512 | 55.09% | 1.086854 |
| Offsets calm/hot 5e-05/-5e-05; flip 8; keep 0.9375 | 636/1116 | 56.99% | 1.131893 | 833/1512 | 55.09% | 1.086939 |
| Offsets calm/hot 5e-05/-5e-05; flip 8; keep 1 | 636/1116 | 56.99% | 1.131832 | 833/1512 | 55.09% | 1.087079 |
| Offsets calm/hot 5e-05/-5e-05; flip 8; keep 1.0625 | 636/1116 | 56.99% | 1.131782 | 833/1512 | 55.09% | 1.087260 |
| Offsets calm/hot 5e-05/0; flip 4; keep 0.875 | 639/1116 | 57.26% | 1.130838 | 833/1512 | 55.09% | 1.086625 |
| Offsets calm/hot 5e-05/0; flip 4; keep 0.9375 | 639/1116 | 57.26% | 1.130746 | 833/1512 | 55.09% | 1.086735 |
| Offsets calm/hot 5e-05/0; flip 4; keep 1 | 639/1116 | 57.26% | 1.130685 | 833/1512 | 55.09% | 1.086894 |
| Offsets calm/hot 5e-05/0; flip 4; keep 1.0625 | 639/1116 | 57.26% | 1.130633 | 833/1512 | 55.09% | 1.087101 |
| Offsets calm/hot 5e-05/0; flip 5; keep 0.875 | 639/1116 | 57.26% | 1.130696 | 833/1512 | 55.09% | 1.086488 |
| Offsets calm/hot 5e-05/0; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130604 | 833/1512 | 55.09% | 1.086598 |
| Offsets calm/hot 5e-05/0; flip 5; keep 1 | 639/1116 | 57.26% | 1.130543 | 833/1512 | 55.09% | 1.086757 |
| Offsets calm/hot 5e-05/0; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130491 | 833/1512 | 55.09% | 1.086964 |
| Offsets calm/hot 5e-05/0; flip 6; keep 0.875 | 639/1116 | 57.26% | 1.130620 | 833/1512 | 55.09% | 1.086401 |
| Offsets calm/hot 5e-05/0; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130528 | 833/1512 | 55.09% | 1.086511 |
| Offsets calm/hot 5e-05/0; flip 6; keep 1 | 639/1116 | 57.26% | 1.130467 | 833/1512 | 55.09% | 1.086670 |
| Offsets calm/hot 5e-05/0; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130415 | 833/1512 | 55.09% | 1.086877 |
| Offsets calm/hot 5e-05/0; flip 7; keep 0.875 | 639/1116 | 57.26% | 1.130918 | 833/1512 | 55.09% | 1.086667 |
| Offsets calm/hot 5e-05/0; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130826 | 833/1512 | 55.09% | 1.086777 |
| Offsets calm/hot 5e-05/0; flip 7; keep 1 | 639/1116 | 57.26% | 1.130765 | 833/1512 | 55.09% | 1.086937 |
| Offsets calm/hot 5e-05/0; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130713 | 833/1512 | 55.09% | 1.087143 |
| Offsets calm/hot 5e-05/0; flip 8; keep 0.875 | 639/1116 | 57.26% | 1.131530 | 833/1512 | 55.09% | 1.087028 |
| Offsets calm/hot 5e-05/0; flip 8; keep 0.9375 | 639/1116 | 57.26% | 1.131438 | 833/1512 | 55.09% | 1.087138 |
| Offsets calm/hot 5e-05/0; flip 8; keep 1 | 639/1116 | 57.26% | 1.131376 | 833/1512 | 55.09% | 1.087297 |
| Offsets calm/hot 5e-05/0; flip 8; keep 1.0625 | 639/1116 | 57.26% | 1.131324 | 833/1512 | 55.09% | 1.087504 |
| Offsets calm/hot 5e-05/5e-05; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130624 | 833/1512 | 55.09% | 1.086849 |
| Offsets calm/hot 5e-05/5e-05; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130535 | 833/1512 | 55.09% | 1.086975 |
| Offsets calm/hot 5e-05/5e-05; flip 4; keep 1 | 638/1116 | 57.17% | 1.130461 | 833/1512 | 55.09% | 1.087147 |
| Offsets calm/hot 5e-05/5e-05; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130420 | 833/1512 | 55.09% | 1.087373 |
| Offsets calm/hot 5e-05/5e-05; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130351 | 833/1512 | 55.09% | 1.086706 |
| Offsets calm/hot 5e-05/5e-05; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130263 | 833/1512 | 55.09% | 1.086832 |
| Offsets calm/hot 5e-05/5e-05; flip 5; keep 1 | 638/1116 | 57.17% | 1.130189 | 833/1512 | 55.09% | 1.087005 |
| Offsets calm/hot 5e-05/5e-05; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130148 | 833/1512 | 55.09% | 1.087231 |
| Offsets calm/hot 5e-05/5e-05; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130271 | 833/1512 | 55.09% | 1.086604 |
| Offsets calm/hot 5e-05/5e-05; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130182 | 833/1512 | 55.09% | 1.086730 |
| Offsets calm/hot 5e-05/5e-05; flip 6; keep 1 | 638/1116 | 57.17% | 1.130108 | 833/1512 | 55.09% | 1.086903 |
| Offsets calm/hot 5e-05/5e-05; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130068 | 833/1512 | 55.09% | 1.087129 |
| Offsets calm/hot 5e-05/5e-05; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130557 | 833/1512 | 55.09% | 1.086835 |
| Offsets calm/hot 5e-05/5e-05; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130468 | 833/1512 | 55.09% | 1.086960 |
| Offsets calm/hot 5e-05/5e-05; flip 7; keep 1 | 638/1116 | 57.17% | 1.130394 | 833/1512 | 55.09% | 1.087133 |
| Offsets calm/hot 5e-05/5e-05; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130354 | 833/1512 | 55.09% | 1.087359 |
| Offsets calm/hot 5e-05/5e-05; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131018 | 833/1512 | 55.09% | 1.087186 |
| Offsets calm/hot 5e-05/5e-05; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130930 | 833/1512 | 55.09% | 1.087312 |
| Offsets calm/hot 5e-05/5e-05; flip 8; keep 1 | 638/1116 | 57.17% | 1.130856 | 833/1512 | 55.09% | 1.087484 |
| Offsets calm/hot 5e-05/5e-05; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130815 | 833/1512 | 55.09% | 1.087710 |
| Offsets calm/hot 5e-05/0.0001; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130436 | 832/1512 | 55.03% | 1.087082 |
| Offsets calm/hot 5e-05/0.0001; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130345 | 832/1512 | 55.03% | 1.087225 |
| Offsets calm/hot 5e-05/0.0001; flip 4; keep 1 | 638/1116 | 57.17% | 1.130276 | 832/1512 | 55.03% | 1.087420 |
| Offsets calm/hot 5e-05/0.0001; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130244 | 832/1512 | 55.03% | 1.087649 |
| Offsets calm/hot 5e-05/0.0001; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130057 | 832/1512 | 55.03% | 1.086909 |
| Offsets calm/hot 5e-05/0.0001; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.129965 | 832/1512 | 55.03% | 1.087052 |
| Offsets calm/hot 5e-05/0.0001; flip 5; keep 1 | 638/1116 | 57.17% | 1.129897 | 832/1512 | 55.03% | 1.087246 |
| Offsets calm/hot 5e-05/0.0001; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.129865 | 832/1512 | 55.03% | 1.087476 |
| Offsets calm/hot 5e-05/0.0001; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.129954 | 832/1512 | 55.03% | 1.086823 |
| Offsets calm/hot 5e-05/0.0001; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.129862 | 832/1512 | 55.03% | 1.086966 |
| Offsets calm/hot 5e-05/0.0001; flip 6; keep 1 | 638/1116 | 57.17% | 1.129794 | 832/1512 | 55.03% | 1.087161 |
| Offsets calm/hot 5e-05/0.0001; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129761 | 832/1512 | 55.03% | 1.087390 |
| Offsets calm/hot 5e-05/0.0001; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130218 | 832/1512 | 55.03% | 1.087037 |
| Offsets calm/hot 5e-05/0.0001; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130126 | 832/1512 | 55.03% | 1.087180 |
| Offsets calm/hot 5e-05/0.0001; flip 7; keep 1 | 638/1116 | 57.17% | 1.130058 | 832/1512 | 55.03% | 1.087374 |
| Offsets calm/hot 5e-05/0.0001; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130025 | 832/1512 | 55.03% | 1.087604 |
| Offsets calm/hot 5e-05/0.0001; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.130513 | 832/1512 | 55.03% | 1.087356 |
| Offsets calm/hot 5e-05/0.0001; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130421 | 832/1512 | 55.03% | 1.087499 |
| Offsets calm/hot 5e-05/0.0001; flip 8; keep 1 | 638/1116 | 57.17% | 1.130353 | 832/1512 | 55.03% | 1.087694 |
| Offsets calm/hot 5e-05/0.0001; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130321 | 832/1512 | 55.03% | 1.087923 |
| Offsets calm/hot 0.0001/-0.0001; flip 4; keep 0.875 | 628/1116 | 56.27% | 1.131382 | 831/1512 | 54.96% | 1.086308 |
| Offsets calm/hot 0.0001/-0.0001; flip 4; keep 0.9375 | 628/1116 | 56.27% | 1.131316 | 831/1512 | 54.96% | 1.086378 |
| Offsets calm/hot 0.0001/-0.0001; flip 4; keep 1 | 628/1116 | 56.27% | 1.131261 | 831/1512 | 54.96% | 1.086515 |
| Offsets calm/hot 0.0001/-0.0001; flip 4; keep 1.0625 | 628/1116 | 56.27% | 1.131240 | 831/1512 | 54.96% | 1.086697 |
| Offsets calm/hot 0.0001/-0.0001; flip 5; keep 0.875 | 628/1116 | 56.27% | 1.131360 | 831/1512 | 54.96% | 1.086198 |
| Offsets calm/hot 0.0001/-0.0001; flip 5; keep 0.9375 | 628/1116 | 56.27% | 1.131294 | 831/1512 | 54.96% | 1.086267 |
| Offsets calm/hot 0.0001/-0.0001; flip 5; keep 1 | 628/1116 | 56.27% | 1.131240 | 831/1512 | 54.96% | 1.086405 |
| Offsets calm/hot 0.0001/-0.0001; flip 5; keep 1.0625 | 628/1116 | 56.27% | 1.131218 | 831/1512 | 54.96% | 1.086587 |
| Offsets calm/hot 0.0001/-0.0001; flip 6; keep 0.875 | 628/1116 | 56.27% | 1.131346 | 831/1512 | 54.96% | 1.086179 |
| Offsets calm/hot 0.0001/-0.0001; flip 6; keep 0.9375 | 628/1116 | 56.27% | 1.131280 | 831/1512 | 54.96% | 1.086248 |
| Offsets calm/hot 0.0001/-0.0001; flip 6; keep 1 | 628/1116 | 56.27% | 1.131225 | 831/1512 | 54.96% | 1.086386 |
| Offsets calm/hot 0.0001/-0.0001; flip 6; keep 1.0625 | 628/1116 | 56.27% | 1.131204 | 831/1512 | 54.96% | 1.086568 |
| Offsets calm/hot 0.0001/-0.0001; flip 7; keep 0.875 | 628/1116 | 56.27% | 1.131830 | 831/1512 | 54.96% | 1.086574 |
| Offsets calm/hot 0.0001/-0.0001; flip 7; keep 0.9375 | 628/1116 | 56.27% | 1.131764 | 831/1512 | 54.96% | 1.086644 |
| Offsets calm/hot 0.0001/-0.0001; flip 7; keep 1 | 628/1116 | 56.27% | 1.131710 | 831/1512 | 54.96% | 1.086781 |
| Offsets calm/hot 0.0001/-0.0001; flip 7; keep 1.0625 | 628/1116 | 56.27% | 1.131688 | 831/1512 | 54.96% | 1.086963 |
| Offsets calm/hot 0.0001/-0.0001; flip 8; keep 0.875 | 628/1116 | 56.27% | 1.132520 | 831/1512 | 54.96% | 1.086977 |
| Offsets calm/hot 0.0001/-0.0001; flip 8; keep 0.9375 | 628/1116 | 56.27% | 1.132454 | 831/1512 | 54.96% | 1.087046 |
| Offsets calm/hot 0.0001/-0.0001; flip 8; keep 1 | 628/1116 | 56.27% | 1.132400 | 831/1512 | 54.96% | 1.087184 |
| Offsets calm/hot 0.0001/-0.0001; flip 8; keep 1.0625 | 628/1116 | 56.27% | 1.132378 | 831/1512 | 54.96% | 1.087366 |
| Offsets calm/hot 0.0001/-5e-05; flip 4; keep 0.875 | 636/1116 | 56.99% | 1.131142 | 832/1512 | 55.03% | 1.086471 |
| Offsets calm/hot 0.0001/-5e-05; flip 4; keep 0.9375 | 636/1116 | 56.99% | 1.131068 | 832/1512 | 55.03% | 1.086570 |
| Offsets calm/hot 0.0001/-5e-05; flip 4; keep 1 | 636/1116 | 56.99% | 1.131018 | 832/1512 | 55.03% | 1.086730 |
| Offsets calm/hot 0.0001/-5e-05; flip 4; keep 1.0625 | 636/1116 | 56.99% | 1.130986 | 832/1512 | 55.03% | 1.086929 |
| Offsets calm/hot 0.0001/-5e-05; flip 5; keep 0.875 | 636/1116 | 56.99% | 1.131082 | 832/1512 | 55.03% | 1.086358 |
| Offsets calm/hot 0.0001/-5e-05; flip 5; keep 0.9375 | 636/1116 | 56.99% | 1.131008 | 832/1512 | 55.03% | 1.086457 |
| Offsets calm/hot 0.0001/-5e-05; flip 5; keep 1 | 636/1116 | 56.99% | 1.130958 | 832/1512 | 55.03% | 1.086616 |
| Offsets calm/hot 0.0001/-5e-05; flip 5; keep 1.0625 | 636/1116 | 56.99% | 1.130925 | 832/1512 | 55.03% | 1.086815 |
| Offsets calm/hot 0.0001/-5e-05; flip 6; keep 0.875 | 636/1116 | 56.99% | 1.131028 | 832/1512 | 55.03% | 1.086311 |
| Offsets calm/hot 0.0001/-5e-05; flip 6; keep 0.9375 | 636/1116 | 56.99% | 1.130955 | 832/1512 | 55.03% | 1.086411 |
| Offsets calm/hot 0.0001/-5e-05; flip 6; keep 1 | 636/1116 | 56.99% | 1.130904 | 832/1512 | 55.03% | 1.086570 |
| Offsets calm/hot 0.0001/-5e-05; flip 6; keep 1.0625 | 636/1116 | 56.99% | 1.130872 | 832/1512 | 55.03% | 1.086769 |
| Offsets calm/hot 0.0001/-5e-05; flip 7; keep 0.875 | 636/1116 | 56.99% | 1.131411 | 832/1512 | 55.03% | 1.086672 |
| Offsets calm/hot 0.0001/-5e-05; flip 7; keep 0.9375 | 636/1116 | 56.99% | 1.131338 | 832/1512 | 55.03% | 1.086771 |
| Offsets calm/hot 0.0001/-5e-05; flip 7; keep 1 | 636/1116 | 56.99% | 1.131287 | 832/1512 | 55.03% | 1.086930 |
| Offsets calm/hot 0.0001/-5e-05; flip 7; keep 1.0625 | 636/1116 | 56.99% | 1.131255 | 832/1512 | 55.03% | 1.087129 |
| Offsets calm/hot 0.0001/-5e-05; flip 8; keep 0.875 | 636/1116 | 56.99% | 1.132067 | 832/1512 | 55.03% | 1.087076 |
| Offsets calm/hot 0.0001/-5e-05; flip 8; keep 0.9375 | 636/1116 | 56.99% | 1.131993 | 832/1512 | 55.03% | 1.087175 |
| Offsets calm/hot 0.0001/-5e-05; flip 8; keep 1 | 636/1116 | 56.99% | 1.131943 | 832/1512 | 55.03% | 1.087335 |
| Offsets calm/hot 0.0001/-5e-05; flip 8; keep 1.0625 | 636/1116 | 56.99% | 1.131911 | 832/1512 | 55.03% | 1.087534 |
| Offsets calm/hot 0.0001/0; flip 4; keep 0.875 | 639/1116 | 57.26% | 1.130929 | 832/1512 | 55.03% | 1.086702 |
| Offsets calm/hot 0.0001/0; flip 4; keep 0.9375 | 639/1116 | 57.26% | 1.130847 | 832/1512 | 55.03% | 1.086827 |
| Offsets calm/hot 0.0001/0; flip 4; keep 1 | 639/1116 | 57.26% | 1.130796 | 832/1512 | 55.03% | 1.087005 |
| Offsets calm/hot 0.0001/0; flip 4; keep 1.0625 | 639/1116 | 57.26% | 1.130762 | 832/1512 | 55.03% | 1.087230 |
| Offsets calm/hot 0.0001/0; flip 5; keep 0.875 | 639/1116 | 57.26% | 1.130786 | 832/1512 | 55.03% | 1.086575 |
| Offsets calm/hot 0.0001/0; flip 5; keep 0.9375 | 639/1116 | 57.26% | 1.130705 | 832/1512 | 55.03% | 1.086700 |
| Offsets calm/hot 0.0001/0; flip 5; keep 1 | 639/1116 | 57.26% | 1.130654 | 832/1512 | 55.03% | 1.086878 |
| Offsets calm/hot 0.0001/0; flip 5; keep 1.0625 | 639/1116 | 57.26% | 1.130619 | 832/1512 | 55.03% | 1.087102 |
| Offsets calm/hot 0.0001/0; flip 6; keep 0.875 | 639/1116 | 57.26% | 1.130711 | 832/1512 | 55.03% | 1.086529 |
| Offsets calm/hot 0.0001/0; flip 6; keep 0.9375 | 639/1116 | 57.26% | 1.130629 | 832/1512 | 55.03% | 1.086653 |
| Offsets calm/hot 0.0001/0; flip 6; keep 1 | 639/1116 | 57.26% | 1.130578 | 832/1512 | 55.03% | 1.086832 |
| Offsets calm/hot 0.0001/0; flip 6; keep 1.0625 | 639/1116 | 57.26% | 1.130544 | 832/1512 | 55.03% | 1.087056 |
| Offsets calm/hot 0.0001/0; flip 7; keep 0.875 | 639/1116 | 57.26% | 1.131009 | 832/1512 | 55.03% | 1.086867 |
| Offsets calm/hot 0.0001/0; flip 7; keep 0.9375 | 639/1116 | 57.26% | 1.130927 | 832/1512 | 55.03% | 1.086991 |
| Offsets calm/hot 0.0001/0; flip 7; keep 1 | 639/1116 | 57.26% | 1.130877 | 832/1512 | 55.03% | 1.087170 |
| Offsets calm/hot 0.0001/0; flip 7; keep 1.0625 | 639/1116 | 57.26% | 1.130842 | 832/1512 | 55.03% | 1.087394 |
| Offsets calm/hot 0.0001/0; flip 8; keep 0.875 | 639/1116 | 57.26% | 1.131620 | 832/1512 | 55.03% | 1.087250 |
| Offsets calm/hot 0.0001/0; flip 8; keep 0.9375 | 639/1116 | 57.26% | 1.131538 | 832/1512 | 55.03% | 1.087375 |
| Offsets calm/hot 0.0001/0; flip 8; keep 1 | 639/1116 | 57.26% | 1.131488 | 832/1512 | 55.03% | 1.087553 |
| Offsets calm/hot 0.0001/0; flip 8; keep 1.0625 | 639/1116 | 57.26% | 1.131453 | 832/1512 | 55.03% | 1.087777 |
| Offsets calm/hot 0.0001/5e-05; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130714 | 832/1512 | 55.03% | 1.086927 |
| Offsets calm/hot 0.0001/5e-05; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130636 | 832/1512 | 55.03% | 1.087067 |
| Offsets calm/hot 0.0001/5e-05; flip 4; keep 1 | 638/1116 | 57.17% | 1.130572 | 832/1512 | 55.03% | 1.087258 |
| Offsets calm/hot 0.0001/5e-05; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130549 | 832/1512 | 55.03% | 1.087502 |
| Offsets calm/hot 0.0001/5e-05; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130442 | 832/1512 | 55.03% | 1.086794 |
| Offsets calm/hot 0.0001/5e-05; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130363 | 832/1512 | 55.03% | 1.086934 |
| Offsets calm/hot 0.0001/5e-05; flip 5; keep 1 | 638/1116 | 57.17% | 1.130300 | 832/1512 | 55.03% | 1.087125 |
| Offsets calm/hot 0.0001/5e-05; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.130277 | 832/1512 | 55.03% | 1.087369 |
| Offsets calm/hot 0.0001/5e-05; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130361 | 832/1512 | 55.03% | 1.086732 |
| Offsets calm/hot 0.0001/5e-05; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.130283 | 832/1512 | 55.03% | 1.086873 |
| Offsets calm/hot 0.0001/5e-05; flip 6; keep 1 | 638/1116 | 57.17% | 1.130219 | 832/1512 | 55.03% | 1.087064 |
| Offsets calm/hot 0.0001/5e-05; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.130196 | 832/1512 | 55.03% | 1.087308 |
| Offsets calm/hot 0.0001/5e-05; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130648 | 832/1512 | 55.03% | 1.087034 |
| Offsets calm/hot 0.0001/5e-05; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130569 | 832/1512 | 55.03% | 1.087174 |
| Offsets calm/hot 0.0001/5e-05; flip 7; keep 1 | 638/1116 | 57.17% | 1.130506 | 832/1512 | 55.03% | 1.087366 |
| Offsets calm/hot 0.0001/5e-05; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130482 | 832/1512 | 55.03% | 1.087609 |
| Offsets calm/hot 0.0001/5e-05; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.131109 | 832/1512 | 55.03% | 1.087408 |
| Offsets calm/hot 0.0001/5e-05; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.131030 | 832/1512 | 55.03% | 1.087548 |
| Offsets calm/hot 0.0001/5e-05; flip 8; keep 1 | 638/1116 | 57.17% | 1.130967 | 832/1512 | 55.03% | 1.087740 |
| Offsets calm/hot 0.0001/5e-05; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130944 | 832/1512 | 55.03% | 1.087983 |
| Offsets calm/hot 0.0001/0.0001; flip 4; keep 0.875 | 638/1116 | 57.17% | 1.130527 | 831/1512 | 54.96% | 1.087160 |
| Offsets calm/hot 0.0001/0.0001; flip 4; keep 0.9375 | 638/1116 | 57.17% | 1.130445 | 831/1512 | 54.96% | 1.087317 |
| Offsets calm/hot 0.0001/0.0001; flip 4; keep 1 | 638/1116 | 57.17% | 1.130388 | 831/1512 | 54.96% | 1.087531 |
| Offsets calm/hot 0.0001/0.0001; flip 4; keep 1.0625 | 638/1116 | 57.17% | 1.130373 | 831/1512 | 54.96% | 1.087778 |
| Offsets calm/hot 0.0001/0.0001; flip 5; keep 0.875 | 638/1116 | 57.17% | 1.130147 | 831/1512 | 54.96% | 1.086996 |
| Offsets calm/hot 0.0001/0.0001; flip 5; keep 0.9375 | 638/1116 | 57.17% | 1.130066 | 831/1512 | 54.96% | 1.087153 |
| Offsets calm/hot 0.0001/0.0001; flip 5; keep 1 | 638/1116 | 57.17% | 1.130008 | 831/1512 | 54.96% | 1.087367 |
| Offsets calm/hot 0.0001/0.0001; flip 5; keep 1.0625 | 638/1116 | 57.17% | 1.129993 | 831/1512 | 54.96% | 1.087614 |
| Offsets calm/hot 0.0001/0.0001; flip 6; keep 0.875 | 638/1116 | 57.17% | 1.130044 | 831/1512 | 54.96% | 1.086951 |
| Offsets calm/hot 0.0001/0.0001; flip 6; keep 0.9375 | 638/1116 | 57.17% | 1.129963 | 831/1512 | 54.96% | 1.087108 |
| Offsets calm/hot 0.0001/0.0001; flip 6; keep 1 | 638/1116 | 57.17% | 1.129905 | 831/1512 | 54.96% | 1.087322 |
| Offsets calm/hot 0.0001/0.0001; flip 6; keep 1.0625 | 638/1116 | 57.17% | 1.129890 | 831/1512 | 54.96% | 1.087569 |
| Offsets calm/hot 0.0001/0.0001; flip 7; keep 0.875 | 638/1116 | 57.17% | 1.130308 | 831/1512 | 54.96% | 1.087236 |
| Offsets calm/hot 0.0001/0.0001; flip 7; keep 0.9375 | 638/1116 | 57.17% | 1.130227 | 831/1512 | 54.96% | 1.087393 |
| Offsets calm/hot 0.0001/0.0001; flip 7; keep 1 | 638/1116 | 57.17% | 1.130169 | 831/1512 | 54.96% | 1.087607 |
| Offsets calm/hot 0.0001/0.0001; flip 7; keep 1.0625 | 638/1116 | 57.17% | 1.130154 | 831/1512 | 54.96% | 1.087854 |
| Offsets calm/hot 0.0001/0.0001; flip 8; keep 0.875 | 638/1116 | 57.17% | 1.130604 | 831/1512 | 54.96% | 1.087579 |
| Offsets calm/hot 0.0001/0.0001; flip 8; keep 0.9375 | 638/1116 | 57.17% | 1.130522 | 831/1512 | 54.96% | 1.087736 |
| Offsets calm/hot 0.0001/0.0001; flip 8; keep 1 | 638/1116 | 57.17% | 1.130465 | 831/1512 | 54.96% | 1.087949 |
| Offsets calm/hot 0.0001/0.0001; flip 8; keep 1.0625 | 638/1116 | 57.17% | 1.130449 | 831/1512 | 54.96% | 1.088197 |

Best strict qualifier: None.
Live model unchanged.

No new strict qualifier. Bold baseline is the retained reference, not a newly discovered improvement.
