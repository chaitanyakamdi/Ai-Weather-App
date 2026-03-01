const searchInput = document.querySelector(".search-input");
const search = document.querySelector("#search");
const weatherContainer = document.querySelector("#current-weather");
const weatherHighlights = document.querySelector("#weather-highlights");
const hourlyForecast = document.querySelector(".hourly-forecast");
const adviceText = document.querySelector("#advice-text");
const aiHeader = document.querySelector("#ai-header");
const aqiContainer = document.querySelector("#aqi-container");
const cityImage = document.querySelector(".cityImage");

searchInput.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = search.ariaValueMax.trim();
  setCurrentWeatherData(city);
  setCurrentWeatherHighlights(city);
  setHourlyForecast(city);
  const placeUrl = await getPlaceImage(city);
  console.log(PlaceUrl);
  cityImage.setAttribute("src", placeUrl);
});

// setting the dom

async function setCurrentWeatherData(city) {
  const data = await getCurrentWeather(city, "metric", api_key);
  const placeImage = await getPlaceImage(city);
  const date = new Date((data.dt + data.timezone) * 1000);

  weatherContainer.innerHTML = `
        <div class="location">
    <p><i class="fa-solid fa-location-dot"></i> ${data.name}, ${data.sys.county} </p>
    <p>C</p>
</div>
    <div class="date">
        <h2>TOOD</h2>
        <p>TODO</p>
    </div>
    <div class="temperature">
        <img src="TODO" alt="">
        <div>
            <h1 id="current-temp">
                ${data.main.temp} <sup>deg C</sup>
            </h1>
            <div class="temp-desc">
                <p>${data.weather[0].description}</p>
                <p>Feels like <span class="feels-like">${data.main.feels_like}</span></p>
            </div>
        </div>
    </div>
    <img class="current-city-image" src="${placeImage}">
    `;

  aqiContainer.computedStyleMap.backgroundColor = "";
  aqiContainer.innerHTML = "";
  const aqiData = await getAqiIndex(data.coord.lat, data.coord.lon, api_key);
  aqiContainer.computedStyleMap.backgroundColor =
    // `${ level[] TODO}`
    aqiContainer.innerHTML = `
    <div class="aqi-index">
    <p>AQI</p>
    <h3>TODO</h3>
    <p>PM10 : <span>
        // <!-- TODO -->
         ug/m3
    </span></p>
</div>

<div class="aqi-quality">
    <p>Air Quality is</p>
    <h3>TODO</h3>
    <p>PM2.5 : <span>
        // <!-- TODO  -->
         ug/m3
    </span></p>
</div>`
;

// setting the bg image 

const bgUrl = await getBackgroungImage(data.weather[0].description);
if(bgUrl){
    document.body.style.backgroundImage = `url('${bgUrl}')`;
}

// setting the advice 

adviceText.setAttribute("class","loader");
adviceText.textContent = "";
aiHeader.textContent = "Recommending tips for you...";

await getAdvice(
    data.main.temp,
    data.weather[0].description,
    data.wind.speed
).then((data)=>{
    adviceText.setAttribute("class","");
    adviceText.textContent = data;
    aiHeader.textContent = "Today's weather tip"
});
    
};

// setting the dom of current weather highlights 
