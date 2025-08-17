const apiKey = "800a4f3ec0d236b35b2a447b5bd66cf9";  // <-- apna OpenWeather ka actual API key

document.getElementById("searchbtn").addEventListener("click", () => {
    const city = document.getElementById("city").value;
    getWeather(city);
});

async function getWeather(city) {
    if (!city) {
        document.getElementById("result").innerHTML = "⚠ Please enter a city name";
        return;
    }

    try {
        const response = await fetch(
            https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("result").innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            🌡 Temp: ${data.main.temp} °C <br>
            🌥 Weather: ${data.weather[0].description} <br>
            💨 Wind: ${data.wind.speed} m/s
        `;
    } catch (error) {
        document.getElementById("result").innerHTML = "❌ " + error.message;
    }
}