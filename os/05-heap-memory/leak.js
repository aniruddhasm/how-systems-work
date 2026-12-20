// leak.js
const cache = new Map();
let counter = 0;
const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";
const timer = setInterval(() => {
  for (let i = 0; i < 10_000; i++) {
    cache.set(`req-${counter++}`, { payload: "x".repeat(1024), at: Date.now() });
  }
  
  console.log(`entries: ${cache.size}  heapUsed: ${mb(process.memoryUsage().heapUsed)}`);
  if (counter >= 300_000) clearInterval(timer);
}, 500);