const apiKey = "22e4d34da9780617495283c46797a42a"; // OpenWeatherMap API key
const weatherInfo = document.getElementById("weatherInfo");

/* Fetch weather by city */
function getWeatherByCity() {
    const city = document.getElementById("cityInput").value;
    if (city === "") {
        weatherInfo.innerHTML = "<p>Please enter a city name</p>";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => displayWeather(data))
        .catch(() => {
            weatherInfo.innerHTML = "<p>City not found</p>";
        });
}

/* Fetch weather using user's location */
function getWeatherByLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`)
                .then(response => response.json())
                .then(data => displayWeather(data));
        });
    } else {
        weatherInfo.innerHTML = "<p>Geolocation not supported</p>";
    }
}

/* Display weather data */
function displayWeather(data) {
    weatherInfo.innerHTML = `
        <p><strong>Location:</strong> ${data.name}</p>
        <p><strong>Temperature:</strong> ${data.main.temp} °C</p>
        <p><strong>Condition:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
        <p><strong>Wind Speed:</strong> ${data.wind.speed} m/s</p>
    `;
}
