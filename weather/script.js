"use strict";

const button = document.querySelector(".button");
const inputValue = document.querySelector(".inputValue");
const temp = document.querySelector(".temp");
const desc = document.querySelector(".desc");
const cityEl = document.querySelector(".city");
const icon = document.querySelector(".icon i");
const error = document.querySelector(".error");

// Replace with your real OpenWeather API key
const apiKey = "108dd9a67c96f23039937fe6f3c91963";

// Weather icons mapping
const weatherIcons = {
    Clear: "fa-sun",
    Clouds: "fa-cloud",
    Rain: "fa-cloud-rain",
    Drizzle: "fa-cloud-showers-heavy",
    Thunderstorm: "fa-bolt",
    Snow: "fa-snowflake",
    Mist: "fa-smog",
    Fog: "fa-smog",
    Haze: "fa-smog"
};

// Event listeners
button.addEventListener("click", search);
inputValue.addEventListener("keyup", e => {
    if (e.key === "Enter") search();
});

// Function to fetch weather
function search() {
    const city = inputValue.value.trim();
    if (!city) {
        error.innerText = "Please enter a city name!";
        return;
    }

    error.innerText = "";
    desc.innerText = "Loading...";
    temp.innerText = "--°C";
    cityEl.innerText = "";

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
        .then(res => {
            if (!res.ok) throw new Error();
            return res.json();
        })
        .then(updateUI)
        .catch(() => {
            error.innerText = "❌ City not found";
            desc.innerText = "Weather description";
            temp.innerText = "--°C";
            cityEl.innerText = "";
            icon.className = "fas fa-cloud";
        });
}

// Update the UI with weather data
function updateUI(data) {
    const type = data.weather[0].main;

    temp.innerText = `${Math.round(data.main.temp)}°C`;
    desc.innerText = data.weather[0].description;
    cityEl.innerText = data.name;

    icon.className = `fas ${weatherIcons[type] || "fa-cloud"}`;
}
