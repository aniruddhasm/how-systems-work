const v8 = require('node:v8');
const retainedBuffers = [];

const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";

function showMemory() {
  const memory = process.memoryUsage();
  const heap = v8.getHeapStatistics();

  console.log({
    rss: mb(memory.rss),
    heapTotal: mb(memory.heapTotal),
    heapUsed: mb(memory.heapUsed),
    external: mb(memory.external),
    arrayBuffers: mb(memory.arrayBuffers),
    heapSizeLimit: mb(heap.heap_size_limit)
  });
}

let batch = 0;
setInterval(() => {
  // Allocate 10 MB of Buffer memory
  const buffer = Buffer.alloc(10 * 1024 * 1024);
  // Retain the reference so GC cannot reclaim it
  retainedBuffers.push(buffer);

  batch++;
  console.log(`Batch: ${batch}`);
  showMemory();
}, 100);
