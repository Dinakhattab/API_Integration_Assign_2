async function getCountry() {
  const countryInput = document.getElementById("countryInput");
  const countryName = countryInput.value.trim();
  const resultDiv = document.getElementById("result");

  if (countryName === "") {
    resultDiv.innerHTML = `
      <div class="error">
        Please enter a country name first.
      </div>
    `;
    return;
  }

  resultDiv.innerHTML = `<div class="loading">Loading country data...</div>`;

  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`);

    if (!response.ok) {
      throw new Error("Country not found");
    }

    const data = await response.json();
    const country = data[0];

    const capital = country.capital ? country.capital[0] : "No capital";
    const population = country.population.toLocaleString();
    const currency = country.currencies
      ? Object.values(country.currencies)[0].name
      : "Not available";

    resultDiv.innerHTML = `
      <div class="result-card">
        <div class="flag-card">
          <img src="${country.flags.png}" alt="${country.name.common} flag">
        </div>

        <div class="country-info">
          <h2>${country.name.common}</h2>

          <div class="info-grid">
            <div class="info-item">
              <span>Capital</span>
              <strong>${capital}</strong>
            </div>

            <div class="info-item">
              <span>Region</span>
              <strong>${country.region}</strong>
            </div>

            <div class="info-item">
              <span>Population</span>
              <strong>${population}</strong>
            </div>

            <div class="info-item">
              <span>Currency</span>
              <strong>${currency}</strong>
            </div>
          </div>
        </div>
      </div>
    `;
  } catch (error) {
    resultDiv.innerHTML = `
      <div class="error">
        Country not found. Try another name like Egypt, Spain, or Japan.
      </div>
    `;
  }
}

document.getElementById("countryInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    getCountry();
  }
});
