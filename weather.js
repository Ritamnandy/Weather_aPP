const userinput = document.getElementById('input');
const enter = document.getElementById('enter');
const currentweather = document.querySelector('.current-weather');
const humidity = document.querySelector('#humidity');
const wind = document.querySelector('#wind');
const API_KEY = "1d1bc7b439b8618acabdb97721415dff";

userinput.addEventListener('keydown',(e) =>{
    if(e.key === "Enter")
    {
      const cityname = userinput.value.trim();
      if(userinput.value.trim() == ''){
          alert("Please Enter city name.");
           return;
      }
      weatherdetails(cityname);
      userinput.value = '';   
    }
})
enter.addEventListener('click',(e) =>{
  const cityname = userinput.value.trim();
    if(userinput.value.trim() == ''){
      alert("Please Enter city name.");
      return;
  }
    weatherdetails(cityname);
    userinput.value = '';   
})

const weatherdetails =  async(cityname) =>{
  const ApI_URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${API_KEY}`;
  fetch(ApI_URL)
  .then(response => response.json())
  .then((data) =>{
     console.log(data);
     if(data.cod==200)
     {
        currentweather.querySelector(".name").innerHTML = `City: ${data.name}`;
        currentweather.querySelector("#img").src= `https://flagsapi.com/${data.sys.country}/shiny/32.png`;
        currentweather.querySelector("#weather-item").src =`http://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
        currentweather.querySelector(".tem").innerHTML = `${((data.main.temp)/10).toFixed(2)} °C`;
        currentweather.querySelector(".text").innerHTML = `${data.weather[0].description}`;
        humidity.innerHTML = `${data.main.humidity} %`;
        wind.innerHTML = `${data.wind.speed} Km/h`
     }
     if(data.cod==404)
     {
        alert(`please enter vaild city name`);
        return;
     }
    })
  .catch((error) => {
    console.error('Error:', error);
    alert(`City name not found`);
  });
   
}







      