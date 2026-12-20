// heap-spaces.js
const v8 = require("v8");

const mb = (n) => (n / 1024 / 1024).toFixed(2) + " MB";

const stats = v8.getHeapStatistics();
const memory = process.memoryUsage();

console.table({
    rss: mb(memory.rss), // Resident Set Size- total memory allocated for the process execution
    heapTotal: mb(memory.heapTotal), // Total memory V8 has currently allocated from the OS for the JavaScript heap.
    heapUsed: mb(memory.heapUsed), //  Actual memory currently occupied by active JavaScript objects, strings, and closures.
    external: mb(memory.external), //  Memory used by C++ objects bound to JavaScript objects managed by V8.
    arrayBuffers: mb(memory.arrayBuffers), //  Memory allocated for ArrayBuffer and SharedArrayBuffer instances, including all Node.js Buffer objects (this is a subset of external).
    v8HeapSizeLimit: mb(stats.heap_size_limit) // The absolute maximum size (in bytes) the V8 heap can grow before Node.js crashes with an Out of Memory error (configured via --max-old-space-size).
});

// node --max-old-space-size=64 heap-spaces.js