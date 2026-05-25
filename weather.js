const cityInput = document.getElementById("cityInput");
const sendButton = document.getElementById("sendButton");
const welcomer = document.getElementById("welcomer");
const container_welcomer = document.querySelector(".container_welcomer");

const weatherTemp = document.querySelector(".weather-temp");
const cityName = document.querySelector(".city-name");
const humidity = document.querySelector(".humidity");
const observed = document.querySelector(".observed");
const wind = document.querySelector(".wind");
const weatherPic = document.querySelector(".weather-pic");
const weatherContainer = document.querySelector(".weather-container");

sendButton.addEventListener("click", () => {
  weatherForecast(cityInput.value);
});

async function weatherForecast(city) {
  try {
    const promiseWeatherData = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=ru&units=metric&appid=7c8d259359c87cc7aef46418fa14504d`
    );
    if (!promiseWeatherData.ok) {
      throw new Error(`Ошибка HTTP! Статус: ${promiseWeatherData.status}`);
    }
    const weatherData = await promiseWeatherData.json();
    cityInput.value = "";
    weatherContainer.style.display = "none";
    weatherContainer.style.opacity = "0";
    weatherContainer.style.opacity = "1";
    weatherContainer.style.display = "flex";
    switch (weatherData.weather[0].description) {
      case "пасмурно":
        weatherPic.src = "img/cloudy.svg";
        break;
      case "облачно с прояснениями":
        weatherPic.src = "img/cloudySun.svg";
        break;
      case "переменная облачность":
        weatherPic.src = "img/cloudy.svg";
        break;
      default:
        break;
    }
    weatherTemp.innerHTML = `${Math.round(weatherData.main.temp)}°C`;
    cityName.textContent = city;
    humidity.innerHTML = `<span>${weatherData.main.humidity}%</span> Влажность`;
    wind.innerHTML = `<span>${
      Math.ceil(weatherData.wind.speed * 10) / 10
    } м/с</span> Ветер`;
    console.log(`Прогноз погоды для города ${city}:`);
    console.log(`Температура: ${Math.round(weatherData.main.temp)}°C`);
    console.log(`Влажность: ${weatherData.main.humidity}%`);
    console.log(`Наблюдается: ${weatherData.weather[0].description}`);
    console.log(
      `Скорость ветра: ${Math.ceil(weatherData.wind.speed * 10) / 10} м/c`
    );
    console.log(``);
  } catch (error) {
    console.error(error.message);
  }
}
