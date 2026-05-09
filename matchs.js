
// async function getMatches(){
//     let res = await fetch('https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=47b31df6915c2b0a17f6e5c07aded85320b5af6d56d80640af883e10d2fe703c&from=2021-05-18&to=2021-05-18')
// let data = await res.json()
// let matches = data.result
// console.log(matches);
// let container = document.getElementById('matches')
// for(let match of matches){
//     container.innerHTML +=`
//    <div class="col-md-4 mb-4">
//   <div class="card shadow rounded-4 text-center p-3 h-100">

//     <h6 class="text-muted">${match.league_name}</h6>

//     <div class="row text-center align-items-center mt-3">

//       <!-- Home Team -->
//       <div class="col-4">
//         <img src="${match.home_team_logo}" class="img-fluid" width="50">
//         <p class="mt-2 mb-0">${match.event_home_team}</p>
//       </div>

//       <!-- Score -->
//       <div class="col-4">
//         <h4>${match.event_final_result}</h4>
//         <small class="text-danger">${match.event_status}</small>
//       </div>

//       <!-- Away Team -->
//       <div class="col-4">
//         <img src="${match.away_team_logo}" class="img-fluid" width="50">
//         <p class="mt-2 mb-0">${match.event_away_team}</p>
//       </div>

//     </div>

//     <p class="text-muted mt-3">${match.event_time}</p>

//   </div>
// </div>

    
//     `

// }

// }
// getMatches()


async function getMatches(){

let res = await fetch('https://apiv2.allsportsapi.com/football/?met=Fixtures&APIkey=47b31df6915c2b0a17f6e5c07aded85320b5af6d56d80640af883e10d2fe703c&from=2021-05-18&to=2021-05-18')

let data = await res.json()
let matches = data.result

let container = document.getElementById('matches')
container.innerHTML = ""

for(let match of matches){

let statusText = ""
let score = ""

if(match.event_status == "Finished"){
    
    score = match.event_final_result
    statusText = `<span class="badge bg-secondary">Finished</span>`

}

else if(match.event_live == "1"){

    score = match.event_final_result
    statusText = `<span class="badge bg-danger">LIVE</span>`

}

else{

    score = `${match.event_date} <br> ${match.event_time}`
    statusText = `<span class="badge bg-primary">UPCOMING</span>`

}


container.innerHTML +=`

<div class="col-md-4 mb-4">

<div class="card shadow rounded-4 text-center p-3 h-100">

<h6 class="text-muted">${match.league_name}</h6>

${statusText}

<div class="row text-center align-items-center mt-3">

<div class="col-4">
<img src="${match.home_team_logo}" class="img-fluid" width="50">
<p class="mt-2 mb-0">${match.event_home_team}</p>
</div>

<div class="col-4">
<h5>${score}</h5>
</div>

<div class="col-4">
<img src="${match.away_team_logo}" class="img-fluid" width="50">
<p class="mt-2 mb-0">${match.event_away_team}</p>
</div>

</div>

</div>

</div>

`

}

}

getMatches()