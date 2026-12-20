// leak-fixed.js
const cache = new Map();
const MAX_ENTRIES = 10_000;
const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";
function remember(key, value) {
  cache.set(key, value);
  // Map keeps insertion order, so the first key is the oldest entry
  if (cache.size > MAX_ENTRIES) {
    cache.delete(cache.keys().next().value);
  }
}

let counter = 0;
const timer = setInterval(() => {
  for (let i = 0; i < 10_000; i++) {
    remember(`req-${counter++}`, { payload: "x".repeat(1024), at: Date.now() });
  }
  console.log(`entries: ${cache.size}  heapUsed: ${mb(process.memoryUsage().heapUsed)}`);
  if (counter >= 300_000) clearInterval(timer);
}, 500);