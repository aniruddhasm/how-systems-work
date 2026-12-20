const v8 = require('node:v8');
const retainedObjects = [];

const mb = (n) => (n / 1024 / 1024).toFixed(1) + " MB";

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
  // Create 1,000 objects and retain references to them
  for (let i = 0; i < 1000; i++) {
    retainedObjects.push({
      id: `${batch}-${i}`,
      name: `User-${batch}-${i}`,
      data: `Some user data ${batch}-${i} ` + "x".repeat(1000)
    });
  }

  batch++;
  console.log(`Batch: ${batch}`);
  showMemory();
}, 100);


//node --max-old-space-size=64 heap-demo.js
