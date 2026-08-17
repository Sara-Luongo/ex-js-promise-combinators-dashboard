/* In questo esercizio, utilizzerai Promise.all() per creare la funzione getDashboardData(query), che accetta una città come input e recupera simultaneamente:
Nome completo della città e paese da  /destinations?search=[query]
(result.name, result.country, nelle nuove proprietà city e country).
Il meteo attuale da /weathers?search={query}
(result.temperature e result.weather_description nella nuove proprietà temperature e weather).
Il nome dell’aeroporto principale da /airports?search={query}
(result.name nella nuova proprietà airport).
Utilizzerai Promise.all() per eseguire queste richieste in parallelo e poi restituirai un oggetto con i dati aggregati

Note del docente
Scrivi la funzione getDashboardData(query), che deve:
Essere asincrona (async).
Utilizzare Promise.all() per eseguire più richieste in parallelo.
Restituire una Promise che risolve un oggetto contenente i dati aggregati.
Stampare i dati in console in un messaggio ben formattato.
Testa la funzione con la query "london" */

const API_URL = "http://localhost:3333";


/*== fetch(`${API_URL}/destinations`)
    .then(res => res.json())
    .then(data => console.log(data)); == */



async function getDashboardData(query) {
    let newObj;
    try {
        const resDestination = fetch(`${API_URL}/destinations?search=${query}`).then(res => res.json());
        const resWeathers = fetch(`${API_URL}/weathers?search=${query}`).then(res => res.json());
        const resAirports = fetch(`${API_URL}/airports?search=${query}`).then(res => res.json());

        const promessa = await Promise.all([resDestination, resWeathers, resAirports]);
        newObj = [{
            city: promessa[0][0].name,
            country: promessa[0][0].country,
            temperature: promessa[1][0].temperature,
            weather: promessa[1][0].weather_description,
            airport: promessa[2][0].name
        }]
    }
    catch {
        throw new Error('errore nella fetch')
    }
    return newObj;
}

getDashboardData('london')
    .then(data => {
        console.log('Dasboard data:', data[0]);
        console.log(
            `${data[0].city} is in ${data[0].country}.\n` +
            `Today there are ${data[0].temperature} degrees and the weather is ${data[0].weather}.\n` +
            `The main airport is ${data[0].airport}.\n`
        );
    })
    .catch(error => console.error(error));


