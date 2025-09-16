const units = {
  length: ["meter", "kilometer", "centimeter", "mile"],
  weight: ["gram", "kilogram", "pound"],
  temperature: ["celsius", "fahrenheit", "kelvin"]
};

window.onload = () => updateUnits();

function updateUnits() {
  let category = document.getElementById("category").value;
  let fromSelect = document.getElementById("fromUnit");
  let toSelect = document.getElementById("toUnit");

  fromSelect.innerHTML = "";
  toSelect.innerHTML = "";

  units[category].forEach(unit => {
    let option1 = new Option(unit, unit);
    let option2 = new Option(unit, unit);
    fromSelect.add(option1);
    toSelect.add(option2);
  });
}

function convert() {
  let value = parseFloat(document.getElementById("value").value);
  let from = document.getElementById("fromUnit").value;
  let to = document.getElementById("toUnit").value;
  let category = document.getElementById("category").value;
  let result = 0;

  if (isNaN(value)) {
    document.getElementById("result").innerText = "Enter a valid number";
    return;
  }

  if (category === "length") {
    switch(from) {
      case "meter": result = value; break;
      case "kilometer": result = value * 1000; break;
      case "centimeter": result = value / 100; break;
      case "mile": result = value * 1609.34; break;
    }
    switch(to) {
      case "meter": result = result; break;
      case "kilometer": result /= 1000; break;
      case "centimeter": result *= 100; break;
      case "mile": result /= 1609.34; break;
    }
  } 
  else if (category === "weight") {
    switch(from) {
      case "gram": result = value; break;
      case "kilogram": result = value * 1000; break;
      case "pound": result = value * 453.592; break;
    }
    switch(to) {
      case "gram": result = result; break;
      case "kilogram": result /= 1000; break;
      case "pound": result /= 453.592; break;
    }
  } 
  else if (category === "temperature") {
    if (from === "celsius") {
      if (to === "celsius") result = value;
      if (to === "fahrenheit") result = (value * 9/5) + 32;
      if (to === "kelvin") result = value + 273.15;
    }
    if (from === "fahrenheit") {
      if (to === "celsius") result = (value - 32) * 5/9;
      if (to === "fahrenheit") result = value;
      if (to === "kelvin") result = (value - 32) * 5/9 + 273.15;
    }
    if (from === "kelvin") {
      if (to === "celsius") result = value - 273.15;
      if (to === "fahrenheit") result = (value - 273.15) * 9/5 + 32;
      if (to === "kelvin") result = value;
    }
  }

  document.getElementById("result").innerText =
    value + " " + from + " = " + result.toFixed(4) + " " + to;
}
