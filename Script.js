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

async function setCurrentWeatherHighlights(city){
    const data = await getCurrentWeather(city, 'metric', api_key);

    const sunRise = new Date((data.sys.sunrise + data.timezone) * 1000);
    const sunSet = new Date((data.sys.sunrise + data.timezone) * 1000);

    let sunRiseHour = sunRise.getUTCHours();
    if(sunRiseHours > 12){
        sunRiseHour = SunRiseHour - 12;
    }

    let sunSetHour = sunSet.getUTCHours();
    if(sunSetHours > 12){
        sunSetHour = SunSetHour - 12;
    }

    const sunrise_ampm = sunRise.getUTCHours() >= 12 ? "PM" : "AM";
    const sunset_ampm = sunSet.getUTCHours() >= 12 ? "PM" : "AM";

    weatherHighlights.innerHTML = `
    <h2>Today's Highlights</h2>
    // weather highlights

    <div class="highlights">
    <div class="windspeed">
        <header>
            <i class="fa-solid fa-wind"></i>
            <p>Wind Speed</p>
        </header>
        <h4> ${data.wind.speed} <span>km/hr</span></h4>
    </div>
    <div>
        <header>
            <i class="fa-solid fa-droplet"></i>
            <p>Humidity</p>
        </header>
        <h4> ${data.wind.humidity} <span>%</span></h4>
    </div>
    <div>
    <div class="sunrise">
        <div><img src="" alt=""></div>
    </div>
    <div>
        <header>
            <p>sunrise</p>
        </header>
        <h4>${sunRiseHour} : ${sunRise.getUTCMinutes().toString().padStart(2,"0")} ${sunrise_ampm}</h4>
    </div>
</div>
<div>
    <header>
        <p>Pressure</p>
    </header>
    <h4>${data.main.pressure} <span>mb</span></h4>
</div>
<div>
    <header>
        <i class="fa-solid fa-smog"></i>
        <pVisibility</p>
    </header>
    <h4>${data.main.visibility} <span>m</span></h4>
</div>

<div class="sunset">
    <div>
        <img src="" alt="">
    </div>
    <div>
        <header>
            <p>Sunset</p>
        </header>
        <h4>${sunSetHours} : ${sunSet.getUTCMinutes().toString().padStart(2,"0")} ${sunset_ampm}</h4>
    </div>
</div>
</div>

    `
}

// setting the hourly forecast 

async function setHourlyForecast(city){
    const data = await getHourlyForecast(city, 'metric', api_key);
    hourlyForecast.innerHTML = "";
    data.forEach((ele) =>{
        const response = `
        <div class="hourly-forecast-card">
    <p>TODO</p>
    <img src="" alt="">
    <p>${ele.main.temp} C</p>
</div>
        `;
        hourlyForecast.insertAdjacentHTML("beforeend,response");
    })
}