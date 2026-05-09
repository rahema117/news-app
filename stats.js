const API_KEY = '47b31df6915c2b0a17f6e5c07aded85320b5af6d56d80640af883e10d2fe703c';
const TEAM_ID = '96';
const URL = `https://apiv2.allsportsapi.com/football/?&met=Teams&teamId=${TEAM_ID}&APIkey=${API_KEY}`;

async function getData() {
    try {
        let response = await fetch(URL);
        let data = await response.json();
        
        let players = data.result[0].players;

        let scorers = [...players].sort((a, b) => (parseInt(b.player_goals) || 0) - (parseInt(a.player_goals) || 0));
        let cardedPlayers = [...players].sort((a, b) => (parseInt(b.player_yellow_cards) || 0) - (parseInt(a.player_yellow_cards) || 0));

        renderScorers(scorers);
        renderCards(cardedPlayers);

    } catch (error) {
        console.error("Error fetching football data:", error);
    }
}

function renderScorers(players) {
    const table = document.getElementById('scorers-table');
    table.innerHTML = players.map(p => `
        <tr>
            <td>
                <img src="${p.player_image || 'https://via.placeholder.com/35'}" class="player-img me-2" >
                <span class="small fw-semibold">${p.player_name}</span>
            </td>
            <td class="text-center fw-bold text-success">${p.player_goals || 0}</td>
            <td class="text-center text-muted">${p.player_assists || 0}</td>
        </tr>
    `).join('');
}

function renderCards(players) {
    const table = document.getElementById('cards-table');
    table.innerHTML = players.map(p => `
        <tr>
            <td>
                <img src="${p.player_image || 'https://via.placeholder.com/35'}" class="player-img me-2" >
                <span class="small fw-semibold">${p.player_name}</span>
            </td>
            <td class="text-center">
                <span class="badge bg-warning text-dark px-2">${p.player_yellow_cards || 0}</span>
            </td>
            <td class="text-center">
                <span class="badge bg-danger px-2">${p.player_red_cards || 0}</span>
            </td>
        </tr>
    `).join('');
}

// Start the app
getData();