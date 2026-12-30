# Lab 6 – WebAssembly

Use Node.js 20 or 22 with npm. In this folder run `npm install` then `npm start`. Open http://127.0.0.1:5006 and click Run benchmark. Save the chart screenshot and download results.csv. Stop with Ctrl+C. Exclude node_modules from submission.

Both algorithms use the same loop order and Float64 data. The kernel reuses inputs in linear memory. The full WASM measurement includes two input copies and one output copy. Allocation, compilation and warm-up are excluded. Each trial averages a batch of calls and the table shows the median of seven trials. Compare times within each size. A lower WASM kernel time indicates a compute advantage. Compare the full time with JS to determine whether it survives copying. Small differences can reflect timer noise.
