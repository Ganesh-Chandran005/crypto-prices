const cryptoContainer = document.getElementById('crypto-container');
const fetchCryptoBtn = document.getElementById('fetch-crypto-btn');

async function fetchCryptoPrices() {
  cryptoContainer.innerHTML = '<p>Updating prices...</p>';
  try {
    const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,cardano&vs_currencies=usd');
    if (!response.ok) throw new Error('Network response failure.');
    
    const data = await response.json();
    displayCryptoData(data);
  } catch (error) {
    cryptoContainer.innerHTML = `<p style="color: red;">Failed to retrieve data: ${error.message}</p>`;
  }
}

function displayCryptoData(data) {
  cryptoContainer.innerHTML = '';
  
  for (const crypto in data) {
    const item = document.createElement('div');
    item.className = 'crypto-item';
    item.innerHTML = `
      <strong>${crypto.toUpperCase()}</strong>
      <p>$${data[crypto].usd.toLocaleString()}</p>
    `;
    cryptoContainer.appendChild(item);
  }
}

fetchCryptoBtn.addEventListener('click', fetchCryptoPrices);
fetchCryptoPrices();