async function getWeather() {
  const location = document.getElementById("locationInput").value;
  const resultDiv = document.getElementById("weatherResult");

  if (!location) {
    resultDiv.innerHTML = "<p style='color:red;'>⚠ Please enter a location</p>";
    return;
  }

  // Show loading
  resultDiv.innerHTML = "<p>⏳ Loading weather data...</p>";

  const apiKey = "6178cc141d87424691853250251509";
  const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${location}&aqi=yes`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Location not found!");

    const data = await response.json();
    resultDiv.innerHTML = `
      <h2>${data.location.name}, ${data.location.region}</h2>
      <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
      <p><strong>Temperature:</strong> ${data.current.temp_c}°C</p>
      <p><strong>Condition:</strong> ${data.current.condition.text}</p>
    `;
  } catch (error) {
    resultDiv.innerHTML = `<p style='color:red;'>❌ ${error.message}</p>`;
  }
}
