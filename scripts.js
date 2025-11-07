const convertButton = document.querySelector(".convert-button");
const currencySelect = document.querySelector(".currency-select");

function convertValue() {
  const inputCurrencyValue = Number(document.querySelector(".input-currency").value);
  const currencyValueToConvert = document.querySelector(".currency-value-to-convert"); // valor em real
  const currencyValueConverted = document.querySelector(".currency-value"); // valor convertido

  const dolarToday = 5.2;
  const euroToday = 6.2;

  let convertedValue = 0;

  if (currencySelect.value === "dolar") {
    convertedValue = inputCurrencyValue / dolarToday;
    currencyValueConverted.innerHTML = `$ ${convertedValue.toFixed(2)}`;
  }

  if (currencySelect.value === "euro") {
    convertedValue = inputCurrencyValue / euroToday;
    currencyValueConverted.innerHTML = `€ ${convertedValue.toFixed(2)}`;
  }

  // Mostra o valor original (em real)
  currencyValueToConvert.innerHTML = `R$ ${inputCurrencyValue.toFixed(2)}`;
}

function changeCurrency() {
  const currencyName = document.querySelector(".currency-name");
  const currencyImage = document.querySelector(".currency-img");

  if (currencySelect.value === "dolar") {
    currencyName.innerHTML = "Dólar Americano";
    currencyImage.src = "./assets/dolar.png"; // sem acento
    currencyImage.alt = "Bandeira dos Estados Unidos";
  }

  if (currencySelect.value === "euro") {
    currencyName.innerHTML = "Euro";
    currencyImage.src = "./assets/euro.png";
    currencyImage.alt = "Bandeira da União Europeia";
  }

  // Atualiza valor quando muda a moeda
  convertValue();
}

// Eventos
currencySelect.addEventListener("change", changeCurrency);
convertButton.addEventListener("click", convertValue);

