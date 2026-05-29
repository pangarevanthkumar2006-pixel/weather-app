const apiKey = "b044d3573dd56317291ad7a068980201";

const searchBtn = document.querySelector(".search-btn");
const cityInput = document.querySelector(".city-input");
const weatherInfo = document.querySelector(".weather-info");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);

        const data = await response.json();
        console.log(data);

        if (data.cod == "404") {

            weatherInfo.innerHTML = `
                <p>City not found</p>
            `;

            return;
        }

        weatherInfo.innerHTML = `
            <h2>${data.name}</h2>
            <h1>${data.main.temp}°C</h1>
            <p>${data.weather[0].main}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} km/h</p>
        `;

    } catch (error) {

        console.log(error);

        weatherInfo.innerHTML = `
            <p>Error fetching weather</p>
        `;
    }
}