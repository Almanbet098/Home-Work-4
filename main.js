function checkNumber() {
  let num = prompt("Введите число:");


  num = Number(num);


  if (isNaN(num)) {
    alert("введите только числа");
    return;
  }

  if (num % 2 === 0) {
    alert("четное");
  } else {
    alert("нечетное");
  }
}


checkNumber();
