
function count(i) {
    if (i < 1000) {  // Prevent actual stack overflow in this example
        console.log(i);
        count(i + 1);
    }
}

let i=0;
count(i);










/*


Ref - https://github.com/nodejs/node/issues/6360
https://github.com/nodejs/node/issues/43630

V8 Limit vs. OS Thread Stack. The 984 kB limit is what the V8 JavaScript engine allows for JavaScript call frames. The underlying operating system allocates a larger native thread stack—typically 8 MiB to 10 MiB on Linux/macOS and 1 MiB on Windows. V8 keeps its limit slightly below the OS thread limit so it can safely throw a RangeError: Maximum call stack size exceeded before crashing the process.


node --v8-options | grep -A1 "stack-size"
*/