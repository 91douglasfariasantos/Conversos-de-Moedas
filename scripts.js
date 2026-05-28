const convertbutton = document.querySelector('.convert-button');
const currencySelect = document.querySelector('.currency-select');

const inputCurrency = document.querySelector('.input-currency');
const currencyValueToConvert = document.querySelector('.currency-value-to-convert');
const currencyValueConverted = document.querySelector('.currency-value');
const currencyName = document.getElementById('currency-name');
const currencyImagem = document.querySelector('.currency-img');

// Exemplo de taxas:
const dolarToday = 5.2;     // 1 USD = 5.2 BRL
const euroToday = 6.2;      // 1 EUR = 6.2 BRL
const ieneToday = 0.035;    // 1 JPY = 0.035 BRL (exemplo!)

function convertValues() {
  const valueInBRL = Number(inputCurrency.value);

  currencyValueToConvert.innerHTML = new Intl.NumberFormat("pt-BR", {
    style: 'currency',
    currency: 'BRL',
  }).format(valueInBRL);

  if (currencySelect.value === 'dolar') {
    currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(valueInBRL / dolarToday);
  } else if (currencySelect.value === 'euro') {
    currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
    }).format(valueInBRL / euroToday);
  } else if (currencySelect.value === 'iene') {
    currencyValueConverted.innerHTML = new Intl.NumberFormat('ja-JP', {
      style: 'currency',
      currency: 'JPY',
    }).format(valueInBRL / ieneToday);
  }
}

function changecurrency() {
  if (currencySelect.value === 'dolar') {
    currencyName.innerHTML = 'Dólar Americano';
    currencyImagem.src = './assest/Dolar.png'; // ajuste o nome exato do seu arquivo
  } else if (currencySelect.value === 'euro') {
    currencyName.innerHTML = 'Euro';
    currencyImagem.src = './assest/Euro.png';
  } else if (currencySelect.value === 'bitcoin') {
    currencyName.innerHTML = 'Bitcoin';
    currencyImagem.src = './assest/Bit.png';
  } else if (currencySelect.value === 'iene') {
    currencyName.innerHTML = 'Iene Japonês';
    currencyImagem.src = './assest/Iene.jpg'; // ajuste maiúsc/minúsc conforme seu arquivo
  }

  convertValues();
}

currencySelect.addEventListener('change', changecurrency);
convertbutton.addEventListener("click", convertValues);