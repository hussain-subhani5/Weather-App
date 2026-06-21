const apiKey = "c54b2b9608454ccfd483a626cd868bbc";
const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const locationText = document.querySelector(".location");

async function checkWeather(city) {
    if (city.trim() === "") {
        document.querySelector(".error").innerHTML =
            "<p>Please enter a valid city name.</p>";

        document.querySelector(".error").style.display = "block";
        return;
    }

    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (response.status == 404) {

        document.querySelector(".error").innerHTML =
            "<p>City not found. Please enter a valid city name.</p>";

        document.querySelector(".error").style.display = "block";
        return;
    }

    const data = await response.json();
    console.log(data);
    document.querySelector(".city").innerHTML = data.name;
    locationText.innerHTML = data.sys.country;
    document.querySelector(".temp").innerHTML =
        Math.round(data.main.temp) + "°C";

    document.querySelector(".humidity").innerHTML =
        data.main.humidity + "%";

    document.querySelector(".wind").innerHTML =
        data.wind.speed + " km/h";

    const condition = data.weather[0].main;

    if (condition === "Clouds") {
        weatherIcon.src = "images/clouds.png";
    }
    else if (condition === "Clear") {
        weatherIcon.src = "images/clear.png";
    }
    else if (condition === "Rain") {
        weatherIcon.src = "images/rain.png";
    }
    else if (condition === "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
    }
    else if (condition === "Mist") {
        weatherIcon.src = "images/mist.png";
    }
    else if (condition === "Snow") {
        weatherIcon.src = "images/snow.png";
    }

    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
}

searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        checkWeather(searchBox.value);
    }
});