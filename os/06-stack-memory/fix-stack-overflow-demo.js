
function count(i) {
    if (i < 1000) {  // Prevent actual stack overflow in this example
        console.log(i);
        count(i + 1);
    }
}

let i=0;
count(i);
