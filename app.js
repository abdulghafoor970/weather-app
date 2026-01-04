const apiKey = "cf0f9a4eedc14fa6b9c81022260301";
   const form = document.querySelector("#weather-form");
    const cityInput = document.querySelector("#city");
const weatherInfo = document.querySelector("#weather-info");

      form.addEventListener("submit", function (e) {
  e.preventDefault();

          const city = cityInput.value.trim();

     if (city === "") {
     alert("Please enter a city name");
              return;
   }
 
  fetch(
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`
  )
          .then((response) => response.json())
            .then((data) => {
             if (data.error) {
               weatherInfo.innerHTML = `<p>City not found </p>`;
        return;
      }

      weatherInfo.innerHTML = `
        <h2>Weather in ${data.location.name}</h2>
        <p>Temperature: ${data.current.temp_c} °C</p>
        <p>Condition: ${data.current.condition.text}</p>
        <img src="https:${data.current.condition.icon}" alt="Weather icon">
      `;
    })
    .catch((error) => {
      console.error("Error fetching weather data:", error);
      weatherInfo.innerHTML = `<p>Something went wrong ⚠️</p>`;
    });
});
