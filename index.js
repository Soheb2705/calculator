let num1, num2, result, symbol;

document.getElementById("l1").textContent = "";
document.getElementById("l2").textContent = "";
document.getElementById("l3").textContent = "";
document.getElementById("l4").textContent = "";

document.getElementById("ac").onclick = function () {
  document.getElementById("l1").textContent = "";
  document.getElementById("l2").textContent = "";
  document.getElementById("l3").textContent = "";
  document.getElementById("l4").textContent = "";
};

let check;
check = false;

document.getElementById("multiply").onclick = function () {
  check = true;
  document.getElementById("l2").textContent = "×";
};

document.getElementById("add").onclick = function () {
  check = true;
  document.getElementById("l2").textContent = "+";
};

document.getElementById("subtract").onclick = function () {
  check = true;
  document.getElementById("l2").textContent = "-";
};

document.getElementById("modulus").onclick = function () {
  check = true;
  document.getElementById("l2").textContent = "%";
};

document.getElementById("divide").onclick = function () {
  check = true;
  document.getElementById("l2").textContent = "÷";
};

document.getElementById("delete").onclick = function () {
  let str, l, t;
  str = document.getElementById("l1").textContent;
  l = str.length;
  t = "";
  for (let i = 0; i < l - 1; i++) {
    t += str.charAt(i);
  }
  if (check == false) {
    document.getElementById("l1").textContent = t;
  } else {
    document.getElementById("l3").textContent = t;
  }
};

document.getElementById("bdot").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += ".";
  } else {
    document.getElementById("l3").textContent += ".";
  }
};

document.getElementById("sign").onclick = function () {
  if (check == false) {
    if (document.getElementById("l1").textContent.charAt(0) == "-") {
      let str = "",
        l;
      l = document.getElementById("l1").textContent.length;
      for (i = 1; i < l; i++) {
        str += document.getElementById("l1").textContent.charAt(i);
      }
      document.getElementById("l1").textContent = str;
    } else {
      document.getElementById("l1").textContent =
        "-" + document.getElementById("l1").textContent;
    }
  } else {
    if (document.getElementById("l3").textContent.charAt(0) == "-") {
      let str = "",
        l;
      l = document.getElementById("l3").textContent.length;
      for (i = 1; i < l; i++) {
        str += document.getElementById("l3").textContent.charAt(i);
      }
      document.getElementById("l3").textContent = str;
    } else {
      document.getElementById("l3").textContent =
        "-" + document.getElementById("l3").textContent;
    }
  }
};

document.getElementById("b0").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "0";
  } else {
    document.getElementById("l3").textContent += "0";
  }
};
document.getElementById("b1").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "1";
  } else {
    document.getElementById("l3").textContent += "1";
  }
};
document.getElementById("b2").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "2";
  } else {
    document.getElementById("l3").textContent += "2";
  }
};
document.getElementById("b3").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "3";
  } else {
    document.getElementById("l3").textContent += "3";
  }
};
document.getElementById("b4").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "4";
  } else {
    document.getElementById("l3").textContent += "4";
  }
};
document.getElementById("b5").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "5";
  } else {
    document.getElementById("l3").textContent += "5";
  }
};
document.getElementById("b6").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "6";
  } else {
    document.getElementById("l3").textContent += "6";
  }
};
document.getElementById("b7").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "7";
  } else {
    document.getElementById("l3").textContent += "7";
  }
};
document.getElementById("b8").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "8";
  } else {
    document.getElementById("l3").textContent += "8";
  }
};
document.getElementById("b9").onclick = function () {
  if (check == false) {
    document.getElementById("l1").textContent += "9";
  } else {
    document.getElementById("l3").textContent += "9";
  }
};

document.getElementById("equal").onclick = function () {
  num1 = Number(document.getElementById("l1").textContent);
  num2 = Number(document.getElementById("l3").textContent);
  symbol = document.getElementById("l2").textContent;

  switch (symbol) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "×":
      result = num1 * num2;
      break;
    case "÷":
      result = num1 / num2;
      break;
    case "%":
      result = num1 % num2;
      break;
  }
  document.getElementById("l1").textContent = "";
  document.getElementById("l2").textContent = "";
  document.getElementById("l3").textContent = "";
  document.getElementById("l4").textContent = result;
  check = false;
};
