/**
 * @description
 * In this section of the code I create constants of all the html elements i am gonna need 
 * in the later parts of this file/in other functions
 */
const cityInput = document.getElementById('city');
const countryOption = document.getElementById('country');
const getDataBtn = document.getElementById("submit-btn");
const longitude = document.getElementById('longitude');
const latitude = document.getElementById('latitude');
const population = document.getElementById('population');
const sunrise = document.getElementById('sunrise');
const sunset = document.getElementById('sunset');
const bottomSection = document.getElementById('bottom-section');
/**
 * @description
 * In this section of th ecode i create all the variables that i will be modifying and 
 * dynamically changing in later functions in this file
 */
let cityName;
let city;
let country;
let allCities = null;
let weatherData = null;
let url1;
let url2;
let option;

init();
/**
 * @description -createMyElement(tag, parent)
 * This function creates dynamically an html element.
 * It first creates the element and appends it to the paret element that was 
 * passed in the parameters
 * @param {HTMLElement} tag  
 * The function creates an html element with this paramenter as a tag name
 * @param {HTMLElement} parent 
 * this function then appends the former created html element to the input in this 
 * parameter
 * @returns e
 * What is returned is the newly created HTMLElment
 * 
 */
function createMyElement(tag, parent){
  let e = document.createElement(tag);
  parent.append(e);
  return e;
}

/**
 * @description -getURL1()
 * this function reassigns the url with the user input each time it is called
 */
function getURL1(){
  url1 = `https://api.openweathermap.org/geo/1.0/direct?q=${cityName},,${country}&limit=5&appid=7f43c48cacd4b77873bfced953dfdbab`;
}

/**
 * @description -getURL2()
 * this function reassigns the url with the user input each time it is called
 */
function getURL2(){
  url2 = `https://api.openweathermap.org/data/2.5/forecast?lat=${latitude.value}&lon=${longitude.value}&appid=7f43c48cacd4b77873bfced953dfdbab`;
}

/**
 * @description -getCoouontries()
 * When this function is called the url sent to be fetched will be refreshed with the user
 * input for city and country
 * then it will call a function to retreive the data obtained by the fetch
 * and then call a function to populate the longitude and latitude fields in the 
 * userDisplay 
 */
function getCountries(){
  getURL1();
  getAllCitiesInfo().then(cities => allCities = cities);
  setTimeout(populateCountriesOptions, 300);
}

/**
 * @description -populateCountriesOptions()
 * This function checks if the city the user intered is unique or not
 * if not it will populate the select input with the other cities that share the same name
 */
function populateCountriesOptions(){
  city = allCities[0];
  while(countryOption.children[0] != null){
    countryOption.removeChild(countryOption.children[0]);
  }
  for(let i = 0; i < allCities.length; i++){
    option = createMyElement("option", countryOption);
    option.value = allCities[i].lon;
    option.textContent = allCities[i].country;
  }
}

/**
 * @description -getAllCitiesInfo()
 * this function sends a fetch request to the previously rendered url using the 
 * information the user entered
 * It fetches geo information using url1 – and update the GUI accordingly.
 * @returns 
 * the promise containing the data obtained from the fetch
 */
function getAllCitiesInfo(){
  getURL1();
  return fetch(url1)
    .then(response => {
      if(response.status != 200) {
        alert(`Network error: ${response.status}`);
      }
      return response.json();
    })
    .catch(error => console.log(error.message))
}

/**
 * @description -getWeatherInfo()
 * this function sends a fetch request to hte previously rendered url using the information 
 * aquired froom the previous fetch more precisely the longitude and latitude
 * It fetches weather information using url2– and update the GUI accordingly.
 * @returns 
 * returns the promise containing the parsed data from the link provided
 */
function getWeatherInfo(){
  latitude.value = city.lat;
  longitude.value = city.lon;
  getURL2();
  return fetch(url2)
    .then(response => {
      if(response.status != 200){
        alert(`Network error: ${response.status}`)
      }
      return response.json()
    })
    .then(data => {weatherData = data})
    .catch(err => console.log(err.message));
}

/**
 * @description -setInfo()
 * this function checks if the user enetered a valid city and 
 * updates the values of the longitude and latitude in the user display
 * if the city is invalid the get info button will be disabled and 
 * if the information provided is valid the button will be enabled again
 */
function setInfo(){
  if(allCities.length != 0){
    getDataBtn.disabled = false;
    for(let i = 0; i< allCities.length; i++){
      if(allCities[i].lon == countryOption.value){
        city = allCities[i]
      }
    }
    longitude.value = city.lon;
    latitude.value = city.lat;

  }
  else{
  alert('You have entered a city name that does not exixst');
  getDataBtn.disabled = true;
  }
}

/**
 * @description -populateWeatherInfo()
 * This function populates basically the rest of the interface it places 
 * the values of the population sunrise and sunset to the user interface
 * and then calls a function which creates the tiles with the information 
 * about the weather for the current day and the two next upcomming days
 */
function populateWeatherInfo(){
  population.value = weatherData.city.population;
  sunrise.value = weatherData.city.sunrise
  sunset.value = weatherData.city.sunset;
  showData();
}

/**
 * @description -createTiles()
 * This function creates the three tiles which the information will be shown on
 */
function createTiles(){
  while(bottomSection.children[0] != null){
    bottomSection.removeChild(bottomSection.children[0]);
  }
  for(let i = 0; i < 3; i ++){
    tile = createMyElement("section", document.getElementById('bottom-section'));
    tile.classList.add("tiles");
    for(let j = 0; j < 7; j++){
      infoDiv = createMyElement("div", tile);
      infoDiv.classList.add("info-content");
    }
  }
}

/**
 * @description -showData()
 * This function only displays the data which was retrieved from the fetch promise
 * and populated the three newly created tiles which information like temperature
 * and icon regarding hte weather, humidity etc..
 */
function showData(){
  createTiles();
  let allInfoContent = document.getElementsByClassName('info-content');
  let incrementTable = 0;
  let incrementData = 0;
  for(let k = 0; k < 3; k++){
    allInfoContent[incrementTable].textContent = weatherData.list[incrementData].dt_txt;
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 1;
  incrementData = 0;
  for(let k = 0; k < 3; k++){
    let img = createMyElement("img", allInfoContent[incrementTable]);
    img.src = `https://openweathermap.org/img/wn/${weatherData.list[incrementData].weather[0].icon}@2x.png`;
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 2;
  incrementData = 0;
  for(let k = 0; k < 3; k ++){
    let par = createMyElement("p", allInfoContent[incrementTable]);
    createMyElement("span", allInfoContent[incrementTable]);
    par.textContent = "Description";
    allInfoContent[incrementTable].children[1].textContent = weatherData.list[incrementData].weather[0].description;
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 3;
  incrementData = 0;
  for(let k = 0; k < 3; k ++){
    let par = createMyElement("p", allInfoContent[incrementTable]);
    let span = createMyElement("span", allInfoContent[incrementTable]);
    par.textContent = "Temp";
    allInfoContent[incrementTable].children[1].textContent = (weatherData.list[incrementData].main.temp - 273.15).toFixed(2);
    span.style.backgroundColor = "lightBlue";
    span.style.color = "white";
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 4;
  incrementData = 0;
  for(let k = 0; k < 3; k ++){
    let par = createMyElement("p", allInfoContent[incrementTable]);
    let span = createMyElement("span", allInfoContent[incrementTable]);
    par.textContent = "Feels-Like";
    allInfoContent[incrementTable].children[1].textContent = (weatherData.list[incrementData].main.feels_like - 273.15).toFixed(2);
    span.style.backgroundColor = "lightBlue";
    span.style.color = "white";
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 5;
  incrementData = 0;
  for(let k = 0; k < 3; k ++){
    let par = createMyElement("p", allInfoContent[incrementTable]);
    createMyElement("span", allInfoContent[incrementTable]);
    par.textContent = "Humidity";
    allInfoContent[incrementTable].children[1].textContent = weatherData.list[incrementData].main.humidity + "%";
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }
  incrementTable = 6;
  incrementData = 0;
  for(let k = 0; k < 3; k ++){
    let par = createMyElement("p", allInfoContent[incrementTable]);
    createMyElement("span", allInfoContent[incrementTable]);
    par.textContent = "Wind";
    allInfoContent[incrementTable].children[1].textContent = weatherData.list[incrementData].wind.speed;
    incrementTable = incrementTable + 7;
    incrementData = incrementData + 8;
  }

}

/**
 * @description init()
 * This function initialises and sets all the eventlisteners in this javascript file
 */
function init(){
  longitude.disabled = true;
  latitude.disabled = true;
  sunrise.disabled = true;
  sunset.disabled = true;
  population.disabled = true;
  getDataBtn.disabled =true;
  cityInput.addEventListener("blur", func => {  
    cityName = cityInput.value;
    getCountries();
    setTimeout(setInfo, 300);
  })
  countryOption.addEventListener("click", setInfo)
  getDataBtn.addEventListener("click", () => {
    getWeatherInfo();
    setTimeout(populateWeatherInfo, 200);
  });

}