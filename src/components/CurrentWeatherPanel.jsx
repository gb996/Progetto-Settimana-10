import WeatherIcon from './WeatherIcon';
import SunCard from './SunCard';
import { countryName, formatCityTime, relativeTime } from '../utils/weather';

// Colonna laterale: città, ora locale, temperatura, condizioni, alba e tramonto
const CurrentWeatherPanel = ({ current, now }) => {
	const offset = current.timezone ?? 0;
	const weather = current.weather?.[0];
	const sunrise = current.sys?.sunrise;
	const sunset = current.sys?.sunset;

	return (
		<aside className='side h-100 d-flex flex-column gap-4 p-4 p-xl-5'>
			<div className='d-flex justify-content-between align-items-start gap-3'>
				<div>
					<h1 className='display-5 fw-medium mb-1'>{current.name}</h1>
					<p className='fs-2 text-body-secondary mb-0'>{countryName(current.sys?.country)}</p>
				</div>
				<time className='fs-2'>{formatCityTime(now, offset)}</time>
			</div>

			<div className='position-relative py-4 border-bottom border-secondary'>
				<WeatherIcon code={weather?.icon} className='side__bg-icon' size={300} />
				<div className='position-relative'>
					<p className='display-4 fw-bold mb-0'>{Math.round(current.main.temp)} °C</p>
					<p className='fs-5 text-capitalize mb-2'>{weather?.description}</p>
					<p className='small text-body-secondary mb-0'>
						Min <strong>{Math.round(current.main.temp_min)}°</strong> · Max{' '}
						<strong>{Math.round(current.main.temp_max)}°</strong> · Percepita{' '}
						<strong>{Math.round(current.main.feels_like)}°</strong>
					</p>
				</div>
			</div>

			{sunrise && sunset && (
				<div className='d-flex flex-column gap-3'>
					<h2 className='fs-2 fw-normal'>Alba e tramonto</h2>
					<SunCard
						type='sunrise'
						time={formatCityTime(sunrise, offset)}
						relative={relativeTime(sunrise, now)}
					/>
					<SunCard
						type='sunset'
						time={formatCityTime(sunset, offset)}
						relative={relativeTime(sunset, now)}
					/>
				</div>
			)}
		</aside>
	);
};

export default CurrentWeatherPanel;
