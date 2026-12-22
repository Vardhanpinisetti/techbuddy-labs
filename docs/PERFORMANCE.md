# Step 9 performance review

## Reading the results

Recalculation from the 74 baseline and 74 final Lighthouse JSON files reproduced the Step 9 medians below. Transfer uses decimal KB and rounds only after aggregation.

| Metric | Before | After |
|---|---:|---:|
| Mobile performance | 85.5 | 92 |
| Desktop performance | 97.5 | 99 |
| Mobile LCP | 3.36 s | 3.06 s |
| Mobile transfer | 833 KB | 518 KB |
| Desktop transfer | 1,445 KB | 985 KB |
| Mobile TBT | 84 ms | 193 ms |

The [Step 10 follow-up](QA-REPORT.md) sampled 17 navigations. Dark mobile Home fell from 77 to 64 and Careers from 95 to 88. Dark mobile Services rose from 64 to 87 in a single follow-up run. Home TBT reached a median 2,665 ms despite nearly unchanged transfer. The cause remains unresolved. These targeted results cannot replace the full Step 9 distribution. Mobile LCP still exceeds the 2.5 s target in the aggregate. TBT is a lab diagnostic and cannot establish field INP. See [web.dev's measurement definitions](https://web.dev/articles/vitals).

## What was measured

The ignored `step9.local/index.html` compares two saved production builds. Eight static routes used the GitHub Pages base `/techbuddy-labs/`. The ninth used the connected bundle at `/security-demo` with a synthetic administrator and the existing in-memory test fixture. The local server compressed HTML, SVG, JS and CSS with gzip. No public deployment was involved. The lab server is not a measurement of GitHub's CDN or production TLS.

Lighthouse 13.9.1 ran serially on headless Chrome 159.0.8154.107, Windows 11 Home Single Language build 26300, Intel Core i5-12450H, 12 logical processors, 15.7 GiB RAM. Both themes used the same profiles.

| Simulated profile | CSS viewport | DPR | CPU multiplier | RTT | Throughput |
|---|---|---:|---:|---:|---:|
| Mobile | 412 × 823 | 1.75 | 4 | 150 ms | 1,638.4 Kbps |
| Desktop | 1350 × 940 | 1 | 1 | 40 ms | 10,240 Kbps |

The runner cleared the HTTP cache before each navigation and retained origin storage for theme and session. It used 450 ms post-load pause and 500 ms CPU and network quiet thresholds. Each build has three observations per theme and profile for Home, Academy, Services and Careers and one screening observation for each other route. Every completed observation counts. Per-cell values are independent medians. The summary gives each route and theme equal weight. See the gallery for original JSON, HTML, ranges, UTC times and resource breakdowns. Some browser sessions were interrupted. The runner resumed missing observations, switched from reusing a tab to fresh tabs early in the baseline, and allowed extra time to confirm the heading **after** Lighthouse returned during the resumed final run.

## Changes and costs

- The homepage jellyfish and the water backgrounds on interior routes were common LCP elements. Both themes previously downloaded together. The initial render now mounts the chosen artwork only and suppresses inactive CSS water layers. The homepage picture uses the same 740 px source choice as the preload. The reef uses responsive sources. The same original WebP files remain available. Cards and previews retain lazy loading. After the first theme toggle the page keeps both sets for crossfades, so the first switch can cost additional network and decode time.
- Authentication code and styles load together on demand. Public routes retain separate imports. This saves initial public JavaScript but adds a request chain on direct authentication visits. No new runtime library or speculative memoization was added.
- The loading fallback reserves a viewport. This keeps the footer below the fold while a public route resolves. The observer for offscreen animations now attaches when route content mounts. Pointer movement updates style variables directly for mouse input. Touch does not track the spotlight.
- The English UI uses the existing Latin variable Inter and Manrope WOFF2 files, Playfair Display 700 italic and swap. Removing unused subsets reduces build size. Other scripts may use system fallback fonts. No new font preload or CSP exception was needed.

| Static output | Before bytes | After bytes | Before gzip | After gzip |
|---|---:|---:|---:|---:|
| Entry JS | 465476 | 453564 | 156954 | 152870 |
| Auth JS | bundled | 14382 | bundled | 6071 |
| Academy JS | 25097 | 25244 | 9633 | 9682 |
| Services JS | 6320 | 6321 | 2823 | 2825 |
| Careers JS | 15063 | 15103 | 5743 | 5759 |
| About JS | 9877 | 10036 | 3874 | 3933 |
| Static output, including route HTML | 3884832 | 3665399 | 3469663 | 3252018 |
| Connected frontend output | 3877323 | 3658221 | 3466105 | 3248689 |

These are file sizes and per-file compression estimates. The gallery includes Brotli quality 5 estimates, shared chunks and CSS. The transfer column below uses Lighthouse network data. The 32-image inventory has source dimensions, format, size and observed element boxes at 390 and 1440 px. CSS background boxes describe the container. Repeated uses at the same width share one record. The old Academy learning illustration was not seen in the sampled views and remains on disk.

## Interaction trace

One normal-motion 390 × 844 touch-emulated journey per build captured initial load, opening and closing navigation, changing theme and tapping Our Services. This separate run used no Lighthouse throttling. Results are descriptive only.

| Diagnostic | Before | After |
|---|---:|---:|
| Animation frame intervals | 170 | 179 |
| Median interval, ms | 16.7 | 16.7 |
| 95th percentile interval, ms | 50.1 | 50.2 |
| Gaps above 33.5 ms | 9 | 9 |
| Chrome DroppedFrame events | 114 | 108 |
| Long Tasks API, one entry each, ms | 109 | 124 |
| Click durations in order, ms | 216, 56, 72, 72 | 224, 56, 72, 72 |

Trace events are diagnostic markers and may include multiple rendering surfaces. They do not establish an exact lost-frame count. The first menu interaction exceeded 200 ms in both traces. No reliable interaction improvement was observed. Investigate the first glass menu paint and initial scripting on physical devices before changing the animation design. No React render-count profile was collected.

LCP and CLS here are lab observations. TBT describes blocking during load. Neither TBT nor these scripted clicks provide field INP. Real-user Core Web Vitals remain unknown. For a production rollout, repeat under controlled machine load, validate first theme changes on slow connections, and use privacy-reviewed field measurements at the 75th percentile.

## Results by profile

| Metric | Mobile before | After | Change | Desktop before | After | Change |
|---|---:|---:|---:|---:|---:|---:|
| Performance | 85.5 | 92 | +6.5 | 97.5 | 99 | +1.5 |
| Accessibility | 100 | 100 | 0 | 100 | 100 | 0 |
| Best Practices | 100 | 100 | 0 | 100 | 100 | 0 |
| SEO | 100 | 100 | 0 | 100 | 100 | 0 |
| FCP, ms | 911.1 | 765.5 | -145.7 | 245.2 | 214.2 | -31 |
| LCP, ms | 3362.6 | 3057.2 | -305.4 | 937.3 | 803.3 | -134 |
| Speed Index, ms | 1830 | 2147.9 | +317.9 | 475.1 | 776.1 | +301 |
| TBT, ms | 83.7 | 192.5 | +108.8 | 0 | 0.75 | +0.75 |
| CLS | 0.00294 | 0.00033 | -0.00261 | 0.07476 | 0.00068 | -0.07409 |
| Server response, ms | 1.5 | 3 | +1.5 | 1 | 2 | +1 |
| Main thread, ms | 1383.2 | 1927.4 | +544.2 | 419.9 | 497.3 | +77.4 |
| Requests | 19 | 18 | -1 | 19 | 18 | -1 |
| Transferred B | 833387 | 518170.5 | -315216.5 | 1445272 | 984789.5 | -460482.5 |
| JS B | 159200 | 160492 | +1292 | 159200 | 160492 | +1292 |
| CSS B | 19772 | 16981 | -2791 | 19772 | 16981 | -2791 |
| Images B | 558997 | 249799 | -309198 | 1170882 | 720024.5 | -450857.5 |
| Fonts B | 96606 | 96606 | 0 | 96606 | 96606 | 0 |
| Failed requests | 0 | 0 | 0 | 0 | 0 | 0 |

Each column uses the median across 18 route and theme cells. Fractional transfer sizes and scores can result from averaging the two center observations. Direct auth loads now include the separate chunk, so the median transferred JS can rise even with a smaller entry file. Image selection provides the largest reduction. Dark mobile Home went from 1,309,542 to 681,158 transferred bytes and 27 to 18 requests. The browser still downloaded the same font bytes.

### Limits and regressions

- Performance targets were reached in 11/18 mobile and 17/18 desktop cells. LCP ≤ 2500 ms was reached in 1/18 mobile and 18/18 desktop cells. Mobile TBT ≤ 200 ms was reached in 11/18 cells. CLS ≤ 0.1 was reached in 36/36 cells. Treat each observation as a lab result.
- Scores declined in 12 cells. Mobile dark Services dropped from 80 to 64, dark mobile Home from 94 to 77 and desktop light Home from 99 to 76. Speed Index and blocking time worsened in aggregate. The third dark mobile Services report attributed about 1967 ms to style and layout and 1294 ms to script evaluation. Both the main bundle and rendering still warrant profiling. These measurements do not isolate individual React renders.
- Hardware and Chrome versions matched, but Lighthouse's CPU benchmark midpoint changed from 2079.5 to 1191.5. The runs spanned different sessions and experienced variable host load. The timing regressions are real observations with uncertain cause. Small timing differences are inconclusive. The independently verified bundle and network reductions are more reliable.
- The initial connected pass showed mobile CLS around 0.21 on the expanding account card. A loading reservation was added only to the connected route and the transient Log In action was removed during verification. The four intermediate reports are kept in step9.local/first-security/lh. Static files were byte-compared with the original optimized snapshot after rebuilding. The final table uses the revised connected build.

## Local API observations

Five serial cycles against the synthetic in-memory SQLite fixture measured elapsed time through body receipt, including the first connection. Median times were GET health 13.44 ms, POST auth/login 61.09 ms, GET auth/me 14.62 ms, GET tenants/1/projects 14.91 ms, PATCH tenants/1/projects/1 12.01 ms, POST auth/logout 13.53 ms. All checked responses returned no-store. SQLite query plans used tenant_projects for the list, the composite membership index for authorization and the project primary key for individual reads with tenant filtering. No index or server changes were warranted by this small fixture. These figures do not predict disk, TLS or concurrent service latency.

## Individual cells

Each entry shows before → after. The gallery links every run and reports the remaining timing metrics and ranges. The first 68 baseline runs preceded the edits. Dark mobile login and both protected mobile themes received two additional observations on each saved build after the initial screen, bringing both sets to 74. All runs in each of those cells contribute to its median.

| Route · profile · theme | Perf | Accessibility | Best practices | SEO | LCP ms | TBT ms | CLS | Transfer B |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| about · desktop · dark | 90 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 884.6 → 757.3 | 0 → 0.5 | 0.1971 → 0.0007 | 1695280 → 841198 |
| about · desktop · light | 89 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1085.1 → 877.9 | 0 → 1.5 | 0.1971 → 0.0007 | 1695280 → 1145081 |
| about · mobile · dark | 95 → 95 | 100 → 100 | 100 → 100 | 100 → 100 | 2766.4 → 2521 | 147 → 162.5 | 0.0008 → 0.0003 | 876282 → 531565 |
| about · mobile · light | 84 → 93 | 100 → 100 | 100 → 100 | 100 → 100 | 3083.4 → 2741.5 | 69.5 → 186 | 0.2016 → 0.0003 | 876282 → 635716 |
| academy · desktop · dark | 89 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 949.2 → 778.3 | 0 → 0.5 | 0.1973 → 0.0011 | 1721512 → 879437 |
| academy · desktop · light | 88 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1129.2 → 901.9 | 2 → 1 | 0.1973 → 0.0009 | 1721512 → 1136356 |
| academy · mobile · dark | 88 → 92 | 100 → 100 | 100 → 100 | 100 → 100 | 3743.5 → 3085.5 | 98 → 143 | 0.0015 → 0.0007 | 1002730 → 617678 |
| academy · mobile · light | 78 → 89 | 100 → 100 | 100 → 100 | 100 → 100 | 3913.2 → 3237.8 | 67.5 → 221 | 0.2013 → 0.0007 | 1002730 → 679333 |
| careers · desktop · dark | 91 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 725.2 → 673.3 | 0 → 3 | 0.1971 → 0.0007 | 1298606 → 665314 |
| careers · desktop · light | 90 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 925.3 → 779 | 10 → 4.5 | 0.1971 → 0.0008 | 1298606 → 926046 |
| careers · mobile · dark | 97 → 95 | 100 → 100 | 100 → 100 | 100 → 100 | 2454.4 → 2359.8 | 97.5 → 200 | 0.0008 → 0.0004 | 579824 → 403555 |
| careers · mobile · light | 96 → 94 | 100 → 100 | 100 → 100 | 100 → 100 | 2621.2 → 2510.8 | 99.5 → 214.4 | 0.0008 → 0.0004 | 579824 → 469023 |
| forgot-password · desktop · dark | 100 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 546.8 → 764.4 | 0 → 0 | 0.0008 → 0 | 1421906 → 755543 |
| forgot-password · desktop · light | 98 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1124 → 945.5 | 0 → 0 | 0.0008 → 0.0005 | 1421906 → 1043533 |
| forgot-password · mobile · dark | 97 → 92 | 100 → 100 | 100 → 100 | 100 → 100 | 2569.1 → 3241.9 | 25.5 → 89.5 | 0.003 → 0 | 810021 → 501890 |
| forgot-password · mobile · light | 85 → 95 | 100 → 100 | 100 → 100 | 100 → 100 | 4138.2 → 2922.2 | 30 → 50.5 | 0.003 → 0 | 810021 → 487719 |
| home · desktop · dark | 100 → 99 | 100 → 100 | 96 → 96 | 100 → 100 | 588.6 → 657.5 | 4 → 14.5 | 0.0044 → 0.0023 | 2441889 → 1284343 |
| home · desktop · light | 99 → 76 | 100 → 100 | 96 → 96 | 100 → 100 | 843 → 1062.6 | 0 → 506.7 | 0.0044 → 0.0018 | 2441889 → 1535326 |
| home · mobile · dark | 94 → 77 | 100 → 100 | 100 → 100 | 100 → 100 | 2792.3 → 2715.7 | 73 → 564.6 | 0.002 → 0.0024 | 1309542 → 681158 |
| home · mobile · light | 86 → 87 | 100 → 100 | 100 → 100 | 100 → 100 | 3995.3 → 3682.7 | 76.8 → 126.5 | 0.002 → 0 | 1309542 → 808582 |
| login · desktop · dark | 100 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 546.5 → 786 | 0 → 0 | 0.0009 → 0.0005 | 1421906 → 755543 |
| login · desktop · light | 98 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1105.1 → 972.7 | 0 → 0 | 0.0009 → 0.0005 | 1421906 → 1043533 |
| login · mobile · dark | 93 → 71 | 100 → 100 | 100 → 100 | 100 → 100 | 2988 → 3243 | 94.5 → 915 | 0.0033 → 0 | 810021 → 501890 |
| login · mobile · light | 85 → 93 | 100 → 100 | 100 → 100 | 100 → 100 | 4140.9 → 2922.6 | 23.5 → 178.5 | 0.0033 → 0 | 810021 → 487719 |
| security-demo · desktop · dark | 99 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 549.1 → 812.9 | 0 → 7 | 0.0779 → 0.0051 | 1426952 → 760987 |
| security-demo · desktop · light | 97 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1125.3 → 994.1 | 0 → 0 | 0.0717 → 0.0047 | 1426952 → 1048977 |
| security-demo · mobile · dark | 84 → 88 | 100 → 100 | 100 → 100 | 100 → 100 | 2567.6 → 3328.6 | 102 → 225 | 0.2113 → 0.022 | 815067 → 507326 |
| security-demo · mobile · light | 84 → 85 | 100 → 100 | 100 → 100 | 100 → 100 | 4192.8 → 3029 | 91 → 383 | 0.0444 → 0.0215 | 815067 → 493155 |
| services · desktop · dark | 90 → 100 | 100 → 100 | 100 → 100 | 100 → 100 | 949.7 → 775.2 | 0 → 4.5 | 0.1971 → 0.0007 | 1742723 → 900659 |
| services · desktop · light | 89 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1149.6 → 898.6 | 0 → 59 | 0.1971 → 0.0007 | 1746183 → 1161038 |
| services · mobile · dark | 80 → 64 | 100 → 100 | 100 → 100 | 100 → 100 | 3641.8 → 3608.2 | 113 → 1388.6 | 0.0008 → 0.0223 | 995849 → 610808 |
| services · mobile · light | 78 → 90 | 100 → 100 | 100 → 100 | 100 → 100 | 3840.7 → 3130.6 | 90.5 → 199 | 0.2013 → 0.0003 | 995849 → 672463 |
| signup · desktop · dark | 100 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 547.5 → 793.6 | 0 → 0 | 0.0009 → 0.0005 | 1445272 → 778909 |
| signup · desktop · light | 98 → 99 | 100 → 100 | 100 → 100 | 100 → 100 | 1126.4 → 967.3 | 0 → 0 | 0.0009 → 0.0005 | 1445272 → 1066899 |
| signup · mobile · dark | 97 → 92 | 100 → 100 | 100 → 100 | 100 → 100 | 2634.8 → 3309.2 | 19.5 → 85 | 0.0028 → 0.0002 | 833387 → 525256 |
| signup · mobile · light | 85 → 94 | 100 → 100 | 100 → 100 | 100 → 100 | 4206.3 → 3008.5 | 28.5 → 80.5 | 0.0022 → 0.0002 | 833387 → 511085 |
