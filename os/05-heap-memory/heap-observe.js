// heap-observe.js
const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";

function report(label) {
  const m = process.memoryUsage();
  console.log(
    `${label.padEnd(18)} heapUsed: ${mb(m.heapUsed).padStart(10)}  ` +
    `heapTotal: ${mb(m.heapTotal).padStart(10)}  rss: ${mb(m.rss)}`
  );
}

report("start");

let data = [];
for (let i = 0; i < 1_000_000; i++) {
  data.push({ id: i, name: "user" + i });
}
report("after allocate");

data = null;
report("after release");   // still high: GC hasn't run yet

global.gc();               // force a collection (needs --expose-gc)
report("after gc()");

// node --expose-gc heap-observe.js