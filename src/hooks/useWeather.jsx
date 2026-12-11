import { useState, useEffect } from 'react';
import { getCityWeather, getCurrentWeather } from '../API/weatherApi';

// Hook generico: esegue fetcher(city) ogni volta che cambia la città o si preme «Riprova».
// data non viene azzerato durante un nuovo caricamento o dopo un errore,
// così resta visibile l'ultima vista valida.
const useCityData = (fetcher, city) => {
	const [data, setData] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [fetchError, setFetchError] = useState(null);
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		const controller = new AbortController();

		const loadData = async () => {
			setIsLoading(true);
			setFetchError(null);

			try {
				setData(await fetcher(city, controller.signal));
			} catch (err) {
				if (err.name !== 'AbortError') setFetchError(err.message);
			} finally {
				if (!controller.signal.aborted) setIsLoading(false);
			}
		};
		loadData();
		return () => controller.abort();
	}, [fetcher, city, attempt]);

	const retry = () => {
		setAttempt((n) => n + 1);
	};

	return { data, isLoading, fetchError, retry };
};

// Meteo attuale + previsioni (pagina di dettaglio)
export const useWeather = (city) => useCityData(getCityWeather, city);

// Solo meteo attuale (card delle città preferite)
export const useCurrentWeather = (city) => useCityData(getCurrentWeather, city);
