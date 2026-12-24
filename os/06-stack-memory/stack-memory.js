
function first() {
  console.log("Inside first");
  second();
  console.log("Back inside first");
}

function second() {
  debugger;
  console.log("Inside second");
  third();
  console.log("Back inside second");
}

function third() {
  debugger;
  console.log("Inside third");
}

first();
