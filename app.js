let formDropdown = document.querySelector(".form select");
let toDropdown = document.querySelector(".to select");
let formDropdownIMG = document.querySelector(".formIMG");
let toDropdownIMG = document.querySelector(".toIMG");
let btn = document.querySelector("button");

let form1 = document.querySelector(".form1");
let form2 = document.querySelector(".form2");
let msg1 = document.querySelector("#msg1");

let BASE_URL =
  "https://v6.exchangerate-api.com/v6/6257329dc504aa3b065e4b27/latest/";

let selects = document.querySelectorAll("select");

selects.forEach((select) => {
  for (let countries in countryList) {
    let options = document.createElement("option");
    options.value = countries;
    options.innerText = countries;
    select.append(options);
    fromCountryChange();
    toCountryChange();
    if (select.name === "from" && countries === "USD") {
      options.selected = "selected";
    } else if (select.name === "to" && countries === "INR") {
      options.selected = "selected";
    }
  }
});

async function fromCountryChange() {
  let newFromIMG = countryList[formDropdown.value];
  formDropdownIMG.src = `https://flagsapi.com/${newFromIMG}/flat/64.png`;

  let selectedFrom = formDropdown.value;
  for (let option of toDropdown.options) {
    option.disabled = false;

    if (option.value === selectedFrom) {
      option.disabled = true;
    }
  }
}

formDropdown.addEventListener("change", fromCountryChange);

async function toCountryChange() {
  let newtoIMG = countryList[toDropdown.value];
  toDropdownIMG.src = `https://flagsapi.com/${newtoIMG}/flat/64.png`;
  let selectedTo = toDropdown.value;

  for (let option of formDropdown.options) {
    option.disabled = false;

    if (option.value === selectedTo) {
      option.disabled = true;
    }
  }
}
toDropdown.addEventListener("change", toCountryChange);

btn.addEventListener("click", async (evt) => {
  evt.preventDefault();
  let amount = document.querySelector("form input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = "1";
    amount.value = 1;
  }
  let URL = `${BASE_URL}${form1.value}`;

  let response = await fetch(URL);
  let data = await response.json();
  let rate = data.conversion_rates[form2.value];
  let finalAMT = amtVal * rate;

  msg1.classList.add("show");
  msg1.innerText = `${amtVal} ${form1.value} = ${finalAMT} ${form2.value} `;
});
