const API_KEY = "9040c3f63fcb1ebbdd9e874670f888ee"; // <-- Replace with your OpenWeather API key
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

// Handle form submit
document.getElementById("weatherForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const city = document.getElementById("cityInput").value.trim();

  if (city) {
    try {
      const data = await getWeatherData(city);
      displayWeatherData(data);
    } catch (error) {
      alert("City not found. Try again.");
      console.error(error);
    }
  }
});

// Fetch weather from API
async function getWeatherData(city) {
  const response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
  if (!response.ok) {
    throw new Error("City not found");
  }
  return await response.json();
}

// Show data on UI
function displayWeatherData(data) {
  document.getElementById("cityName").textContent = data.name;
  document.getElementById("weatherDesc").textContent = data.weather[0].description;
  document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("humidity").textContent = `Humidity: ${data.main.humidity}%`;

  document.getElementById("weatherCard").classList.remove("d-none");

  // Animate background
  const condition = data.weather[0].main;
  updateBackground(condition);
}

// Set background animation
function updateBackground(condition) {
  document.body.classList.remove("sunny", "cloudy", "rain", "thunderstorm");

  if (condition === "Clear") {
    document.body.classList.add("sunny");
  } else if (condition === "Clouds") {
    document.body.classList.add("cloudy");
  } else if (condition === "Rain" || condition === "Drizzle") {
    document.body.classList.add("rain");
  } else if (condition === "Thunderstorm") {
    document.body.classList.add("thunderstorm");
  }
}
