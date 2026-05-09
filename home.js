 
  async function getNews(category,containerId){
    let res = await fetch(`https://gnews.io/api/v4/top-headlines?category=${category}&lang=en&max=3&apikey=487d57cb5b2c06af427df0a39a791fab`)
    let news = await res.json()
    let articals = news.articles
    console.log(articals);
        let container = document.getElementById(containerId);
        container.innerHTML = "";


for(let article of articals){

let shortText = article.content ? article.content.substring(0,100) : ""

container.innerHTML += `
<div class="col-md-4 mb-4">
  <div class="card h-100 shadow rounded-4">

    <img src="${article.image}" class="card-img-top" style="height:200px; object-fit:cover;">

    <div class="card-body d-flex flex-column">

      <h5 class="card-title">${article.title}</h5>

      <p class="card-text">${shortText}...</p>

      <a href="${article.url}" target="_blank" class="btn btn-success mt-auto">
        Read More
      </a>

    </div>

  </div>
</div>
`

}

    
}
getNews('sports','sports')
getNews('general','general')
getNews('technology','technology')



async function getWeather(){
   let res=  await fetch('https://api.weatherapi.com/v1/current.json?key=13101e5ea6ca4e0792d190640260803&q=Cairo')
   let waether =  await res.json()
   console.log(waether.current);

   
document.getElementById('weather').innerHTML = `
<div class="card shadow-lg border-0 rounded-4 text-center p-4 m-auto weather-card" style="max-width:300px; background:linear-gradient(135deg,#1e3c72,#2a5298);">

  <h5 class="text-white mb-3">
  ${waether.location.name}, ${waether.location.country}
  </h5>

  <img src="${waether.current.condition.icon}" width="70" class="m-auto">

  <h2 class="text-white fw-bold mt-2">
  ${waether.current.temp_c}°C
  </h2>

  <p class="text-light mb-4">
  ${waether.current.condition.text}
  </p>

  <div class="row text-white">

    <div class="col-6">
      <i class="bi bi-droplet fs-4"></i>
      <p class="mb-0">${waether.current.humidity}%</p>
      <small>Humidity</small>
    </div>

    <div class="col-6">
      <i class="bi bi-wind fs-4"></i>
      <p class="mb-0">${waether.current.wind_mph}</p>
      <small>Wind</small>
    </div>

  </div>

</div>
`
    
}
getWeather()




//-------------------live matches---------------------------------------------------------------
async function liveMatches() {

  let res = await fetch('https://apiv2.allsportsapi.com/football/?met=Livescore&APIkey=47b31df6915c2b0a17f6e5c07aded85320b5af6d56d80640af883e10d2fe703c');
  let data = await res.json();
  let result = data.result;

  if (!result || result.length === 0) return;

  let match = result[0];

  document.getElementById('live').innerHTML = `

  <div class="card shadow-lg border-0 rounded-4 p-4 text-center m-auto" style="max-width:300px;">

    <div class="d-flex justify-content-between align-items-center mb-3">
      <span class="badge bg-danger">${match.event_live === "1" ? "LIVE" : "FT"}</span>
      <small class="text-muted">${match.league_name}</small>
    </div>

    <div class="row text-center align-items-center">

      <div class="col-4">
        <img src="${match.home_team_logo}" class ="match-log">
        <p class="mb-0 fw-semibold small">${match.event_home_team}</p>
      </div>

      <div class="col-4">
        <h4 class="fw-bold mb-0">${match.event_final_result}</h4>
        <small class="text-danger">${match.event_status}'</small>
      </div>

      <div class="col-4">
        <img src="${match.away_team_logo}" class ="match-log">
        <p class="mb-0 fw-semibold small">${match.event_away_team}</p>
      </div>

    </div>

  </div>

  `;
}


liveMatches();

setInterval(liveMatches, 30000);


 //----------------------------------------------------------------------------------------------exchange rate-----------------------


async function exchangeRate(){

let res = await fetch('https://v6.exchangerate-api.com/v6/dd2965b1f2e6101e01453dfc/latest/USD')

let data = await res.json()

let rates = data.conversion_rates

document.getElementById('exchange').innerHTML = `

<div class="m-auto" style="max-width:300px">

<div class="card shadow-lg border-0 rounded-4 p-4 text-center">

<i class="bi bi-currency-exchange fs-1 text-primary mb-3"></i>

<h5 class="fw-bold mb-3">Currency Converter</h5>

<input type="number" id="amount" class="form-control mb-3" placeholder="Enter amount">

<select id="fromCurrency" class="form-select mb-3">
<option value="USD">USD</option>
<option value="EUR">EUR</option>
<option value="EGP">EGP</option>
<option value="SAR">SAR</option>
</select>

<select id="toCurrency" class="form-select mb-3">
<option value="EGP">EGP</option>
<option value="USD">USD</option>
<option value="EUR">EUR</option>
<option value="SAR">SAR</option>
</select>

<button class="btn btn-success w-100 mb-3" onclick="convertCurrency()">Convert</button>

<h5 id="result" class="text-success"></h5>

</div>

</div>
`

window.rates = rates

}

function convertCurrency(){

let amount = document.getElementById("amount").value

let from = document.getElementById("fromCurrency").value

let to = document.getElementById("toCurrency").value

let result = (amount / rates[from]) * rates[to]

document.getElementById("result").innerText = result.toFixed(2) + " " + to

}
exchangeRate()