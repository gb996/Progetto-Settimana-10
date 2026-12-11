import { NOT_FOUND_ERROR } from '../utils/constants';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const FETCH_URL = 'https://api.openweathermap.org/data/2.5/';

const request = async (endpoint, city, signal) => {
	if (!API_KEY)
		throw new Error(
			'Chiave API mancante: aggiungi VITE_WEATHER_API_KEY nel file .env e riavvia il server.',
		);

	const params = new URLSearchParams({
		q: city,
		units: 'metric',
		lang: 'it',
		appid: API_KEY,
	});

	let response;
	try {
		response = await fetch(`${FETCH_URL}${endpoint}?${params}`, { signal });
	} catch (err) {
		// La richiesta annullata (cambio pagina) non è un errore da mostrare
		if (err.name === 'AbortError') throw err;
		throw new Error('Problema di connessione. Controlla la rete e riprova.');
	}

	if (response.status === 404) throw new Error(NOT_FOUND_ERROR);
	if (response.status === 401)
		throw new Error(
			'Chiave API non valida o non ancora attiva (le nuove chiavi possono richiedere qualche ora).',
		);
	if (!response.ok)
		throw new Error(
			`Errore fetch ${response.status}: il servizio meteo non risponde, riprova tra poco.`,
		);

	return await response.json();
};

// Meteo attuale di una città
export const getCurrentWeather = (city, signal) => request('weather', city, signal);

// Previsioni a 5 giorni (una ogni 3 ore)
export const getForecast = (city, signal) => request('forecast', city, signal);

// Meteo attuale + previsioni insieme, per la pagina di dettaglio
export const getCityWeather = async (city, signal) => {
	const [current, forecast] = await Promise.all([
		getCurrentWeather(city, signal),
		getForecast(city, signal),
	]);
	return { current, forecast };
};
