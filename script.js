async function getWeather() {

    let city = document.getElementById("city").value;

    let apiKey = "7a2a16e30afb817b4db455022f4127c1";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try {

        let response = await fetch(url);
        let data = await response.json();

        if (data.cod != 200) {
            document.getElementById("result").innerHTML =
                `<p>${data.message}</p>`;
            return;
        }

        document.getElementById("result").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp} °C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
        `;

    } catch (error) {
        document.getElementById("result").innerHTML =
            "<p>Error fetching weather data.</p>";
    }
}