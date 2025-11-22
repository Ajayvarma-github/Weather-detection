const apiKey = "f0468c59a8e0360e8ceca87ed08b1023";

async function getWeather() {
    const city = document.getElementById("city-input").value;
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.cod === "404") {
        alert("City not found!");
        return;
    }

    document.getElementById("weather-result").classList.remove("hide");

    document.getElementById("city-name").textContent = data.name;
    document.getElementById("temp").textContent = `Temperature: ${data.main.temp}°C`;
    document.getElementById("desc").textContent = data.weather[0].description;

    document.getElementById("humidity").textContent = data.main.humidity;
    document.getElementById("wind").textContent = data.wind.speed;

    const icon = data.weather[0].icon;
    document.getElementById("weather-icon").src =
        `https://openweathermap.org/img/wn/${icon}@2x.png`;
}
