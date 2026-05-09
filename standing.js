 async function getData(){
    let res = await fetch(`https://apiv2.allsportsapi.com/football/?&met=Standings&leagueId=207&APIkey=47b31df6915c2b0a17f6e5c07aded85320b5af6d56d80640af883e10d2fe703c`)
    let result =  await res.json()
    let total = result.result.total
    console.log(total);
    const tableBody = document.getElementById('standings-body');
    tableBody.innerHTML = '';
    for (let index = 0; index < total.length; index++) {
        tableBody.innerHTML +=`
        
        <tr>
                <td class="text-muted">${index}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${total[index].team_logo}" alt="" style="width: 25px; height: 25px; margin-right: 10px;">
                        <span class="fw-bold">${total[index].standing_team}</span>
                    </div>
                </td>
                <td>${total[index].standing_P}</td>
                <td>${total[index].standing_W}</td>
                <td>${total[index].standing_D}</td>
                <td>${total[index].standing_L}</td>
                <td>${total[index].standing_F}</td>
                <td>${total[index].standing_A}</td>
                <td>${total[index].standing_GD}</td>
                <td class="fw-bold">${total[index].standing_PTS}</td>
            </tr>
        
        
        
        
        `
        
    }
    
}
getData()