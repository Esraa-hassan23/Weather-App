// today

let todayName = document.querySelector('#today-dayName');
let todayNumber = document.querySelector('#today-dayNumber');
let todayMonth = document.querySelector('#today-month');
let todayLocation = document.querySelector('#today-location');
let todayTemp = document.querySelector('#today-temp');
let todayImg = document.querySelector('#today-cond-img');
let todayText = document.querySelector('#today-cond-text');
let humidity = document.querySelector('#humidity');
let wind = document.querySelector('#wind');
let windDirection = document.querySelector('#wind-direction');


// otherDays

let otherDay = document.getElementsByClassName('other-day');
let otherdays_cond_img = document.getElementsByClassName('otherDay-cond-img');
let otherdays_cond_text = document.getElementsByClassName('otherDay-cond-text');
let otherdays_min_temp = document.getElementsByClassName('otherDay-min-temp');
let otherdays_max_temp = document.getElementsByClassName('otherDay-max-temp');


// search

let searchInput = document.querySelector('#search')



async function getWeatherData(countryName) {
    let weatherResponse = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=e8a8fc4e4c01444eb71175529253006&q=${countryName}&days=3`)
    let weatherData = await weatherResponse.json();
    return weatherData;
}



// display today weather
function todayWeatherDisplay(data) {

    let todayDate = new Date();

    todayName.innerHTML = todayDate.toLocaleDateString('en-US', { weekday: 'long' });
    todayNumber.innerHTML = todayDate.getDate();
    todayMonth.innerHTML = todayDate.toLocaleDateString('en-US', { month: 'long' });
    todayLocation.innerHTML = data.location.name;
    todayTemp.innerHTML = data.current.temp_c + 'c';
    todayImg.setAttribute("src", 'https:'+data.current.condition.icon);
    todayText.innerHTML = data.current.condition.text;
    humidity.innerHTML = data.current.humidity + '%';
    wind.innerHTML = data.current.wind_kph + 'km/h';
    windDirection.innerHTML = data.current.wind_dir;

}


// display otherdays waether 

function otherdayWeatherDisplay(data) {
    let forecastData = data.forecast.forecastday;
 
    for (let i = 0; i < 2; i++) {
        let nextdate = new Date(forecastData[i + 1].date)
        otherDay[i].innerHTML = nextdate.toLocaleDateString('en-US', { weekday: 'long' });
        otherdays_cond_img[i].setAttribute('src', 'https:'+forecastData[i + 1].day.condition.icon);
        otherdays_cond_text[i].innerHTML = forecastData[i + 1].day.condition.text;
        otherdays_min_temp[i].innerHTML = forecastData[i + 1].day.mintemp_c + 'c';
        otherdays_max_temp[i].innerHTML = forecastData[i + 1].day.maxtemp_c + 'c';
    }
}

// run app
async function runWeatherApp(countryName) {
    let weatherData = await getWeatherData(countryName);
    if (!weatherData.error) {
        todayWeatherDisplay(weatherData);
        otherdayWeatherDisplay(weatherData);
    }
}

searchInput.addEventListener('input', function () {
    runWeatherApp(searchInput.value)
})



