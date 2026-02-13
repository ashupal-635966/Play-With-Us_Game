let result;
let score = 0;

let scoreElm = document.querySelector(".score");
scoreElm.innerHTML = `Score: ${score}`;

function generateQuestion() {
  const questions = document.querySelector(".questions");
  let a = Math.floor(Math.random() * 20 + 1);
  let b = Math.floor(Math.random() * 10 + 1);

  if (b > a) {
    let c = a;
    b = a;
    a = c;
  }
  const operations = ["sum", "sub", "mul"];
  let index = Math.floor(Math.random() * operations.length);
  let task = operations[index];
  if (task == "sum") {
    result = a + b;
    questions.innerHTML = `What is answer of ${a} + ${b} ?`;
  }
  if (task == "sub") {
    result = a - b;
    questions.innerHTML = `What is answer of ${a} - ${b} ?`;
  }
  if (task == "mul") {
    result = a * b;
    questions.innerHTML = ` What is answer of ${a} * ${b} ?`;
  }
  console.log(a, b, result);
}

window.addEventListener("load", generateQuestion);

let myform = document.querySelector("#myform");
myform.addEventListener("submit", (e) => {
  e.preventDefault();
  let inputData = Number(document.querySelector("#inputData").value);
  if (inputData == result) {
    score++;
    scoreElm.innerHTML = `Score: ${score}`;
  } else {
    score--;
    scoreElm.innerHTML = `Score: ${score}`;
  }
  document.querySelector("#inputData").value = "";
  generateQuestion();
});
