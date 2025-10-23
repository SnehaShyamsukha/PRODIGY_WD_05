const apiKey = '1d91f7a1c2667bd272d0cc5312587d58';

const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const geoBtn = document.getElementById('geoBtn');

const weatherInfo = document.getElementById('weatherInfo');
const locationEl = document.getElementById('location');
const descriptionEl = document.getElementById('description');
const temperatureEl = document.getElementById('temperature');
const humidityEl = document.getElementById('humidity');
const windEl = document.getElementById('wind');

async function fetchWeatherByCity(city) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);
    const data = await response.json();
    if (data.cod !== 200) {
      alert(data.message);
      return;
    }
    displayWeather(data);
  } catch (err) {
    console.error(err);
  }
}

async function fetchWeatherByLocation(lat, lon) {
  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`);
    const data = await response.json();
    displayWeather(data);
  } catch (err) {
    console.error(err);
  }
}

function displayWeather(data) {
  locationEl.textContent = `${data.name}, ${data.sys.country}`;
  descriptionEl.textContent = `Condition: ${data.weather[0].description}`;
  temperatureEl.textContent = `Temperature: ${data.main.temp}°C`;
  humidityEl.textContent = `Humidity: ${data.main.humidity}%`;
  windEl.textContent = `Wind Speed: ${data.wind.speed} m/s`;
  
  weatherInfo.classList.remove('hidden');
}

searchBtn.addEventListener('click', () => {
  const city = cityInput.value.trim();
  if (city) fetchWeatherByCity(city);
});

geoBtn.addEventListener('click', () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      fetchWeatherByLocation(lat, lon);
    });
  } else {
    alert("Geolocation is not supported by your browser.");
  }
});