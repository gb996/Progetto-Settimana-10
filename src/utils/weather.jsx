// Funzioni di supporto per formattare i dati di OpenWeather.
// OpenWeather fornisce i tempi in secondi UNIX (UTC) e il fuso della città
// come scostamento in secondi: sommandoli otteniamo l'ora locale della città,
// che leggiamo poi con i metodi getUTC*.

const pad = (n) => String(n).padStart(2, '0');

// Date "spostata" sull'ora locale della città (da leggere con getUTC*)
export const toCityDate = (unix, offset = 0) => new Date((unix + offset) * 1000);

// "15:04" nell'ora locale della città
export const formatCityTime = (unix, offset = 0) => {
	const d = toCityDate(unix, offset);
	return `${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
};

// "12/12"
export const formatShortDate = (unix, offset = 0) => {
	const d = toCityDate(unix, offset);
	return `${pad(d.getUTCDate())}/${pad(d.getUTCMonth() + 1)}`;
};

// "ven"
export const formatWeekday = (unix, offset = 0) =>
	new Intl.DateTimeFormat('it-IT', { weekday: 'short', timeZone: 'UTC' }).format(
		toCityDate(unix, offset),
	);

// "venerdì 11 dicembre 2026"
export const formatFullDate = (date) =>
	new Intl.DateTimeFormat('it-IT', {
		weekday: 'long',
		day: 'numeric',
		month: 'long',
		year: 'numeric',
	}).format(date);

// "tra 2 ore", "7 ore fa", "tra 25 min"
export const relativeTime = (targetUnix, nowUnix) => {
	const diffMin = Math.round((targetUnix - nowUnix) / 60);
	const abs = Math.abs(diffMin);
	if (abs < 1) return 'adesso';
	if (abs < 60) return diffMin > 0 ? `tra ${abs} min` : `${abs} min fa`;
	const hours = Math.round(abs / 60);
	const unit = hours === 1 ? 'ora' : 'ore';
	return diffMin > 0 ? `tra ${hours} ${unit}` : `${hours} ${unit} fa`;
};

// Codice paese ISO ("IT") → nome in italiano ("Italia")
export const countryName = (code) => {
	if (!code) return '';
	try {
		return new Intl.DisplayNames(['it'], { type: 'region' }).of(code) ?? code;
	} catch {
		return code;
	}
};

// Velocità del vento: OpenWeather (metric) usa m/s → km/h
export const msToKmh = (ms) => ms * 3.6;

// --- Previsioni -------------------------------------------------------------

const dayKey = (unix, offset) => toCityDate(unix, offset).toISOString().slice(0, 10);

const localHour = (unix, offset) => {
	const d = toCityDate(unix, offset);
	return d.getUTCHours() + d.getUTCMinutes() / 60;
};

// Raggruppa le previsioni per giorno (ora locale), escludendo oggi
const groupNextDays = (list = [], offset, nowUnix) => {
	const today = dayKey(nowUnix, offset);
	const groups = new Map();
	list.forEach((item) => {
		const key = dayKey(item.dt, offset);
		if (key === today) return;
		if (!groups.has(key)) groups.set(key, []);
		groups.get(key).push(item);
	});
	return [...groups.entries()].slice(0, 5);
};

const closestToHour = (items, hour, offset) =>
	items.reduce((best, item) =>
		Math.abs(localHour(item.dt, offset) - hour) <
		Math.abs(localHour(best.dt, offset) - hour)
			? item
			: best,
	);

// Una card per giorno: min/max, icona e descrizione di metà giornata, probabilità di pioggia
export const getDailyForecast = (list, offset, nowUnix) =>
	groupNextDays(list, offset, nowUnix).map(([key, items]) => {
		const midday = closestToHour(items, 12, offset);
		return {
			key,
			dt: midday.dt,
			min: Math.min(...items.map((i) => i.main.temp_min)),
			max: Math.max(...items.map((i) => i.main.temp_max)),
			icon: midday.weather?.[0]?.icon,
			description: midday.weather?.[0]?.description ?? '',
			pop: Math.max(...items.map((i) => i.pop ?? 0)),
		};
	});

// --- Tabella ora per ora ----------------------------------------------------

const DIRECTIONS = [
	'N',
	'NNE',
	'NE',
	'ENE',
	'E',
	'ESE',
	'SE',
	'SSE',
	'S',
	'SSO',
	'SO',
	'OSO',
	'O',
	'ONO',
	'NO',
	'NNO',
];

// Gradi del vento (da dove soffia) → punto cardinale: 0° = "N", 200° = "SSO"
export const windDirection = (deg = 0) => DIRECTIONS[Math.round(deg / 22.5) % 16];

// Visibilità in metri → { label: ">10 km", quality: "buona" }
export const formatVisibility = (meters) => {
	if (!Number.isFinite(meters)) return { label: '–', quality: '' };
	const km = meters / 1000;
	let quality = 'scarsa';
	if (km >= 10) quality = 'buona';
	else if (km >= 4) quality = 'discreta';
	return { label: km >= 10 ? '>10 km' : `${km.toFixed(1)} km`, quality };
};

// Trasforma meteo attuale + previsioni in righe uguali per la tabella
export const getHourlyRows = (current, list, offset, count = 8) => {
	const toRow = (item, isNow) => ({
		key: isNow ? 'now' : item.dt,
		isNow,
		day: dayKey(item.dt, offset),
		time: formatCityTime(item.dt, offset),
		weekday: formatWeekday(item.dt, offset),
		icon: item.weather?.[0]?.icon,
		description: item.weather?.[0]?.description ?? '',
		temp: item.main.temp,
		feelsLike: item.main.feels_like,
		// meteo attuale: mm dell'ultima ora, previsioni: mm nelle 3 ore
		rain: isNow
			? (item.rain?.['1h'] ?? item.snow?.['1h'] ?? 0)
			: (item.rain?.['3h'] ?? item.snow?.['3h'] ?? 0),
		pop: isNow ? null : (item.pop ?? 0),
		windSpeed: msToKmh(item.wind?.speed ?? 0),
		windGust: item.wind?.gust ? msToKmh(item.wind.gust) : null,
		windDeg: item.wind?.deg ?? 0,
		visibility: item.visibility,
	});

	return [toRow(current, true), ...list.slice(0, count).map((item) => toRow(item, false))];
};
