let inp = document.getElementById("inp");
let btn = document.getElementById("btn");
let card = document.getElementById("card");

btn.addEventListener("click", async () => {

  let city = inp.value.trim();
  if(!city) {
    card.innerHTML = "<p>Enter a city name</p>";
    return;
  }

  const url = `https://api.weatherapi.com/v1/current.json?key=83ef80c1315345e1b65192729261602&q=${city}&aqi=no`;

  try {
    card.innerHTML = "<p>Loading...</p>";

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);

    // Extract values
    let temp = (data.current.temp_c).toFixed();
    let humidity = data.current.humidity;
    let wind = data.current.wind_kph;
    let desc = data.current.condition.text;
    let icon = data.current.condition.icon; // weather icon from API

    card.style.display="block"
    card.innerHTML = `
      <h2 class="city">${data.location.name}</h2>
      <p class="temp">${temp}°C</p>
<img src="https:${icon}" class="icon" alt="${desc}">
      <p class="desc"> ${desc}</p>

      <div class="info">
        <div>
          <span>Humidity</span>
          <p>${humidity}%</p>
        </div>

        <div>
          <span>Wind</span>
          <p>${wind} km/h</p>
        </div>
      </div>
    `;

  } catch (error) {
    card.innerHTML = "<p>City not found ❌</p>";
    console.error(error);
  }

});