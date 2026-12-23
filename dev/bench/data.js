window.BENCHMARK_DATA = {
  "lastUpdate": 1798050623085,
  "repoUrl": "https://github.com/JosephOIbrahim/Cognitive-Bridge",
  "entries": {
    "Cognitive Bridge engine benchmarks": [
      {
        "commit": {
          "author": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "committer": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "distinct": true,
          "id": "1ce2e523581400ee7edb25c2f5abb0fafe6e0158",
          "message": "[bench] add pytest-benchmark suite + published benchmark dashboard\n\nIntroduce a dedicated benchmarks/ suite (pytest-benchmark) over the engine\nhot paths — resolve() at 50/100/500, shadow stacks, structural detection,\ncascade, trust, red-team, and the USDA export/text-resolve round trip. It\nlives outside testpaths=[\"tests\"], so the merge gate never runs it.\n\nA new Benchmarks workflow runs on push to main and publishes the timing\nhistory to a GitHub Pages dashboard (dev/bench) via\nbenchmark-action/github-action-benchmark, commenting on >2x regressions\nwithout failing the build (the coarse guards in test_performance.py remain\nthe gate). Adds a bench extra and a benchmarks badge.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-01T09:07:25-04:00",
          "tree_id": "48e7772bc729b6d230d58037486844793d93f7ea",
          "url": "https://github.com/JosephOIbrahim/Cognitive-Bridge/commit/1ce2e523581400ee7edb25c2f5abb0fafe6e0158"
        },
        "date": 1782911288658,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_50",
            "value": 9615.64591133814,
            "unit": "iter/sec",
            "range": "stddev: 0.000009789078785882126",
            "extra": "mean: 103.99717389976533 usec\nrounds: 3318"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_100",
            "value": 4724.476023176859,
            "unit": "iter/sec",
            "range": "stddev: 0.000035336376380714175",
            "extra": "mean: 211.66368399253182 usec\nrounds: 3136"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_500",
            "value": 694.7527545156561,
            "unit": "iter/sec",
            "range": "stddev: 0.0015329424267930848",
            "extra": "mean: 1.4393609719433869 msec\nrounds: 499"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_shadow_stacks_100x3",
            "value": 2342.0975751754017,
            "unit": "iter/sec",
            "range": "stddev: 0.00007915687630817784",
            "extra": "mean: 426.9676936602904 usec\nrounds: 2161"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_structural_detection_500",
            "value": 13560.77661085831,
            "unit": "iter/sec",
            "range": "stddev: 0.00000542802302919063",
            "extra": "mean: 73.74208931362276 usec\nrounds: 9573"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_cascade_50_dependents",
            "value": 1157.0052677303916,
            "unit": "iter/sec",
            "range": "stddev: 0.000026835065122029947",
            "extra": "mean: 864.3002999991722 usec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_trust_500_conflicts_50_paths",
            "value": 3117.423924676487,
            "unit": "iter/sec",
            "range": "stddev: 0.000022236681697888106",
            "extra": "mean: 320.7776754660584 usec\nrounds: 2576"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_red_team_200_locals",
            "value": 2549.0075275555264,
            "unit": "iter/sec",
            "range": "stddev: 0.000030230310931281705",
            "extra": "mean: 392.30955153709976 usec\nrounds: 2212"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_export_100",
            "value": 811.6211331193149,
            "unit": "iter/sec",
            "range": "stddev: 0.0004898156316278979",
            "extra": "mean: 1.2321019736840586 msec\nrounds: 950"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_resolve_via_text_100",
            "value": 421.33522127729725,
            "unit": "iter/sec",
            "range": "stddev: 0.0000687836757578625",
            "extra": "mean: 2.3734070865674455 msec\nrounds: 335"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "committer": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "distinct": true,
          "id": "a518d5f84f4535a32cce88c34c4f3ea3cb4d23c4",
          "message": "[bench] gate PRs on >2x regression + comment perf impact; main tracks only\n\nTwo-mode benchmark workflow:\n- push to main: update the published gh-pages baseline/history, alert-comment\n  on regression, never fail (runner noise can't red main).\n- pull_request: compare against the main baseline, comment the perf impact on\n  the PR, and fail the check on a >2x regression (the perf gate). PR runs do\n  not push to gh-pages, so they never pollute the baseline.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-01T09:14:23-04:00",
          "tree_id": "9bd60bc86c5c3542bba854891c17b58c04424bee",
          "url": "https://github.com/JosephOIbrahim/Cognitive-Bridge/commit/a518d5f84f4535a32cce88c34c4f3ea3cb4d23c4"
        },
        "date": 1782911698187,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_50",
            "value": 10380.68574079457,
            "unit": "iter/sec",
            "range": "stddev: 0.000003137886420392748",
            "extra": "mean: 96.33274958610363 usec\nrounds: 3622"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_100",
            "value": 5229.183074401039,
            "unit": "iter/sec",
            "range": "stddev: 0.000004490433458863878",
            "extra": "mean: 191.23445971807786 usec\nrounds: 3550"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_500",
            "value": 740.2223305355278,
            "unit": "iter/sec",
            "range": "stddev: 0.001839310483842426",
            "extra": "mean: 1.3509454642857521 msec\nrounds: 504"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_shadow_stacks_100x3",
            "value": 2642.486325139186,
            "unit": "iter/sec",
            "range": "stddev: 0.0000068529453424810796",
            "extra": "mean: 378.43147587427063 usec\nrounds: 2259"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_structural_detection_500",
            "value": 16668.024885212504,
            "unit": "iter/sec",
            "range": "stddev: 0.0000027403721980036153",
            "extra": "mean: 59.99511081167016 usec\nrounds: 10387"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_cascade_50_dependents",
            "value": 1338.1124644486322,
            "unit": "iter/sec",
            "range": "stddev: 0.000016084091857573215",
            "extra": "mean: 747.321339998166 usec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_trust_500_conflicts_50_paths",
            "value": 3550.93703115296,
            "unit": "iter/sec",
            "range": "stddev: 0.000006455548765036648",
            "extra": "mean: 281.6158076662115 usec\nrounds: 2948"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_red_team_200_locals",
            "value": 2892.4613758259757,
            "unit": "iter/sec",
            "range": "stddev: 0.000013668185404000507",
            "extra": "mean: 345.72631059401385 usec\nrounds: 2492"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_export_100",
            "value": 1337.8123435967434,
            "unit": "iter/sec",
            "range": "stddev: 0.0001773748924061545",
            "extra": "mean: 747.4889918502873 usec\nrounds: 1227"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_resolve_via_text_100",
            "value": 471.9189465868909,
            "unit": "iter/sec",
            "range": "stddev: 0.0001404547033020737",
            "extra": "mean: 2.1190079509042925 msec\nrounds: 387"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "committer": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "distinct": true,
          "id": "8443f5d9e50d0ccd1a62a29d4cad19fccb74a3f1",
          "message": "[bench] post a visible sticky PR comment with benchmark results\n\ngithub-action-benchmark posts its PR comment on github.sha (the ephemeral\nmerge commit on pull_request events), which never surfaces in the PR\nconversation. Render the pytest-benchmark output.json as a markdown table and\nupsert it as a sticky PR comment via gh, so a PR shows its perf numbers inline\nalongside the gating check. No third-party action.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-01T09:23:14-04:00",
          "tree_id": "f12e52ffb8a09b9dacffa80be7ceb30d3f8f5446",
          "url": "https://github.com/JosephOIbrahim/Cognitive-Bridge/commit/8443f5d9e50d0ccd1a62a29d4cad19fccb74a3f1"
        },
        "date": 1782912232030,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_50",
            "value": 9820.205154373527,
            "unit": "iter/sec",
            "range": "stddev: 0.000005815244437403326",
            "extra": "mean: 101.83086649209564 usec\nrounds: 3438"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_100",
            "value": 4737.486228320616,
            "unit": "iter/sec",
            "range": "stddev: 0.00003262378491451379",
            "extra": "mean: 211.08240780142353 usec\nrounds: 3102"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_500",
            "value": 672.6324664249782,
            "unit": "iter/sec",
            "range": "stddev: 0.001989842029232233",
            "extra": "mean: 1.4866960040079102 msec\nrounds: 499"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_shadow_stacks_100x3",
            "value": 2453.8389662049317,
            "unit": "iter/sec",
            "range": "stddev: 0.000011704160962975533",
            "extra": "mean: 407.5247046657606 usec\nrounds: 2079"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_structural_detection_500",
            "value": 13971.25842930554,
            "unit": "iter/sec",
            "range": "stddev: 0.000005257312148407314",
            "extra": "mean: 71.57551376348754 usec\nrounds: 8973"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_cascade_50_dependents",
            "value": 1177.373287260437,
            "unit": "iter/sec",
            "range": "stddev: 0.00004392353612009658",
            "extra": "mean: 849.3482999999458 usec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_trust_500_conflicts_50_paths",
            "value": 3190.2764024059975,
            "unit": "iter/sec",
            "range": "stddev: 0.000014151360838923739",
            "extra": "mean: 313.45246425853077 usec\nrounds: 2630"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_red_team_200_locals",
            "value": 2523.052869009119,
            "unit": "iter/sec",
            "range": "stddev: 0.000046119909444469965",
            "extra": "mean: 396.345242021318 usec\nrounds: 2256"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_export_100",
            "value": 812.3038059076777,
            "unit": "iter/sec",
            "range": "stddev: 0.0002306276994899772",
            "extra": "mean: 1.2310664959677105 msec\nrounds: 992"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_resolve_via_text_100",
            "value": 431.0341994415603,
            "unit": "iter/sec",
            "range": "stddev: 0.00003190182451767453",
            "extra": "mean: 2.3200015249267483 msec\nrounds: 341"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "committer": {
            "email": "joseph@josephibrahim.com",
            "name": "Joseph Ibrahim"
          },
          "distinct": true,
          "id": "c6a84e8c07274bb944c5a74b59c298533d2723f5",
          "message": "[docs] add USDA composition mechanical-equivalence proof + evidence tests\n\nDocument and machine-verify the Novel Claim (claims 12-13): SQL resolve() and\nUSDA text resolve_via_text() produce identical winners at every topic path,\nwith VariantSets exported as real USD variantSet blocks. Backed by 28 portable\ntests over LIVRPS cascade, variant composition, dependency-DAG encoding, and\ncross-scenario consistency.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-07-01T09:44:44-04:00",
          "tree_id": "9789c0f63f3c342120154d8c0652a0b2c20fb562",
          "url": "https://github.com/JosephOIbrahim/Cognitive-Bridge/commit/c6a84e8c07274bb944c5a74b59c298533d2723f5"
        },
        "date": 1782913518378,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_50",
            "value": 9793.522607275578,
            "unit": "iter/sec",
            "range": "stddev: 0.000006962339472231075",
            "extra": "mean: 102.10830567308878 usec\nrounds: 3543"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_100",
            "value": 4742.767408095204,
            "unit": "iter/sec",
            "range": "stddev: 0.00004224303830766247",
            "extra": "mean: 210.84736272184625 usec\nrounds: 3380"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_500",
            "value": 761.3425346977249,
            "unit": "iter/sec",
            "range": "stddev: 0.0010184672593551046",
            "extra": "mean: 1.3134692394363978 msec\nrounds: 497"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_shadow_stacks_100x3",
            "value": 2482.490120728776,
            "unit": "iter/sec",
            "range": "stddev: 0.000010593819419184739",
            "extra": "mean: 402.8213412210613 usec\nrounds: 2113"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_structural_detection_500",
            "value": 13717.012029187246,
            "unit": "iter/sec",
            "range": "stddev: 0.000008312858075428933",
            "extra": "mean: 72.90217416680733 usec\nrounds: 10111"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_cascade_50_dependents",
            "value": 1176.5273660619923,
            "unit": "iter/sec",
            "range": "stddev: 0.000023728153215385302",
            "extra": "mean: 849.958979999883 usec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_trust_500_conflicts_50_paths",
            "value": 3167.886951711964,
            "unit": "iter/sec",
            "range": "stddev: 0.000028065113069900197",
            "extra": "mean: 315.6678300845263 usec\nrounds: 2719"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_red_team_200_locals",
            "value": 2585.3021192575497,
            "unit": "iter/sec",
            "range": "stddev: 0.000015773477874005073",
            "extra": "mean: 386.80198826711256 usec\nrounds: 2216"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_export_100",
            "value": 888.5142552619138,
            "unit": "iter/sec",
            "range": "stddev: 0.00010564922644008022",
            "extra": "mean: 1.1254743456031808 msec\nrounds: 978"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_resolve_via_text_100",
            "value": 426.7192374182403,
            "unit": "iter/sec",
            "range": "stddev: 0.00007665310790172366",
            "extra": "mean: 2.343461255813667 msec\nrounds: 344"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "6024731+JosephOIbrahim@users.noreply.github.com",
            "name": "Joseph Ibrahim",
            "username": "JosephOIbrahim"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdcdf2fe93f792d5beaee5e4d80e6ce2d86775b8",
          "message": "Merge pull request #5 from JosephOIbrahim/docs/readme-redesign\n\ndocs: make the README easy to scan",
          "timestamp": "2026-12-23T13:29:38-05:00",
          "tree_id": "4156318e4fb2e9b1dc284e706c3021dc578ea356",
          "url": "https://github.com/JosephOIbrahim/Cognitive-Bridge/commit/bdcdf2fe93f792d5beaee5e4d80e6ce2d86775b8"
        },
        "date": 1798050622321,
        "tool": "pytest",
        "benches": [
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_50",
            "value": 13497.226800498192,
            "unit": "iter/sec",
            "range": "stddev: 0.000004935081497445678",
            "extra": "mean: 74.0892936586862 usec\nrounds: 6024"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_100",
            "value": 6708.403021179186,
            "unit": "iter/sec",
            "range": "stddev: 0.0000053109517851290476",
            "extra": "mean: 149.0667744384002 usec\nrounds: 3294"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_500",
            "value": 864.7974448118226,
            "unit": "iter/sec",
            "range": "stddev: 0.0021036443950220615",
            "extra": "mean: 1.1563401418439634 msec\nrounds: 705"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_resolve_shadow_stacks_100x3",
            "value": 3534.911122895648,
            "unit": "iter/sec",
            "range": "stddev: 0.000011996106679814019",
            "extra": "mean: 282.89254389537314 usec\nrounds: 2449"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_structural_detection_500",
            "value": 20989.293100509705,
            "unit": "iter/sec",
            "range": "stddev: 0.000008133307090746935",
            "extra": "mean: 47.6433386875576 usec\nrounds: 13136"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_cascade_50_dependents",
            "value": 1793.9538516876848,
            "unit": "iter/sec",
            "range": "stddev: 0.00006339006289475372",
            "extra": "mean: 557.4279399992577 usec\nrounds: 50"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_trust_500_conflicts_50_paths",
            "value": 4615.303610701258,
            "unit": "iter/sec",
            "range": "stddev: 0.000020906447932308496",
            "extra": "mean: 216.67046945326706 usec\nrounds: 3421"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_red_team_200_locals",
            "value": 3858.9877615643786,
            "unit": "iter/sec",
            "range": "stddev: 0.00000862283598349719",
            "extra": "mean: 259.13531262265894 usec\nrounds: 3058"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_export_100",
            "value": 156.4899659915792,
            "unit": "iter/sec",
            "range": "stddev: 0.03610054665036614",
            "extra": "mean: 6.390186065052953 msec\nrounds: 1322"
          },
          {
            "name": "benchmarks/test_bench_engine.py::test_usda_resolve_via_text_100",
            "value": 614.5390826290503,
            "unit": "iter/sec",
            "range": "stddev: 0.00016356266928548515",
            "extra": "mean: 1.6272358069106283 msec\nrounds: 492"
          }
        ]
      }
    ]
  }
}