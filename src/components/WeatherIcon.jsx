import {
	WiCloud,
	WiCloudy,
	WiDayCloudy,
	WiDayRain,
	WiDaySunny,
	WiFog,
	WiNa,
	WiNightAltCloudy,
	WiNightAltRain,
	WiNightClear,
	WiShowers,
	WiSnow,
	WiThunderstorm,
} from 'react-icons/wi';

// Codici icona di OpenWeather → icone react-icons
const ICONS = {
	'01d': WiDaySunny,
	'01n': WiNightClear,
	'02d': WiDayCloudy,
	'02n': WiNightAltCloudy,
	'03d': WiCloud,
	'03n': WiCloud,
	'04d': WiCloudy,
	'04n': WiCloudy,
	'09d': WiShowers,
	'09n': WiShowers,
	'10d': WiDayRain,
	'10n': WiNightAltRain,
	'11d': WiThunderstorm,
	'11n': WiThunderstorm,
	'13d': WiSnow,
	'13n': WiSnow,
	'50d': WiFog,
	'50n': WiFog,
};

const WeatherIcon = ({ code, label, size = 48, className }) => {
	const Icon = ICONS[code] ?? WiNa;
	// Sole (sereno o poco nuvoloso di giorno) colorato con l'accento giallo
	const isSun = code === '01d' || code === '02d';

	return (
		<Icon
			size={size}
			className={[className, isSun && 'text-accent'].filter(Boolean).join(' ')}
			role={label ? 'img' : undefined}
			aria-label={label}
			aria-hidden={label ? undefined : true}
		/>
	);
};

export default WeatherIcon;
