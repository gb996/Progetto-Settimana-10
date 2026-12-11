import { useEffect } from 'react';
import { Link, useParams } from 'react-router';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { WiHumidity, WiRaindrops, WiStrongWind, WiThermometer } from 'react-icons/wi';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import HourlyForecast from '../components/HourlyForecast';
import ForecastList from '../components/ForecastList';
import CurrentWeatherPanel from '../components/CurrentWeatherPanel';
import StatusMessage from '../components/StatusMessage';
import { useWeather } from '../hooks/useWeather';
import { useNow } from '../hooks/useNow';
import { NOT_FOUND_ERROR } from '../utils/constants';
import { getDailyForecast, getHourlyRows, msToKmh } from '../utils/weather';

const HINT = 'Variazione prevista nelle prossime 3 ore';

const CityDetail = () => {
	const { cityName = '' } = useParams();
	const { data, isLoading, fetchError, retry } = useWeather(cityName);
	const now = Math.floor(useNow() / 1000); // secondi UNIX, come OpenWeather

	useEffect(() => {
		document.title = `Meteo ${cityName}`;
	}, [cityName]);

	// Città inesistente (es. URL scritto a mano): messaggio + link di ritorno
	if (fetchError === NOT_FOUND_ERROR) {
		return (
			<Container fluid className='p-4 d-flex flex-column gap-4'>
				<Header cityName={cityName} />
				<StatusMessage
					variant='warning'
					title='Città non trovata'
					message={`Non abbiamo trovato «${cityName}». Controlla il nome e riprova.`}
				>
					<Link to='/' className='btn btn-primary rounded-pill'>
						Torna alla home
					</Link>
				</StatusMessage>
			</Container>
		);
	}

	// Primo caricamento o errore senza dati da mostrare
	if (!data) {
		return (
			<Container fluid className='p-4 d-flex flex-column gap-4'>
				<Header cityName={cityName} />
				{fetchError ? (
					<StatusMessage
						variant='error'
						title='Meteo non disponibile'
						message={fetchError}
						onRetry={retry}
					/>
				) : (
					<div className='text-center py-5'>
						<Spinner animation='border' role='status' />
						<p className='mt-2'>Caricamento del meteo di {cityName}...</p>
					</div>
				)}
			</Container>
		);
	}

	const { current, forecast } = data;
	const offset = current.timezone ?? 0;
	const list = forecast?.list ?? [];
	const next = list[0];
	const afterNext = list[1];

	const wind = msToKmh(current.wind?.speed ?? 0);
	const rain = (next?.pop ?? 0) * 100;
	const temp = current.main.temp;
	const humidity = current.main.humidity;

	return (
		<Container fluid className='flex-grow-1 d-flex flex-column'>
			<Row className='flex-grow-1'>
				<Col lg={7} xl={8} className='p-4 d-flex flex-column gap-4 order-2 order-lg-1'>
					<Header cityName={cityName} />

					{isLoading && (
						<p className='small text-body-secondary mb-0'>
							<Spinner animation='border' size='sm' className='me-2' />
							Aggiornamento in corso...
						</p>
					)}
					{fetchError && (
						<StatusMessage
							variant='error'
							message={`${fetchError} Stai vedendo l'ultimo dato disponibile.`}
							onRetry={retry}
						/>
					)}

					<Row xs={1} md={2} className='g-3'>
						<Col>
							<StatCard
								icon={WiStrongWind}
								label='Vento'
								value={wind}
								unit='km/h'
								delta={next ? msToKmh(next.wind.speed) - wind : undefined}
								hint={HINT}
							/>
						</Col>
						<Col>
							<StatCard
								icon={WiRaindrops}
								label='Probabilità di pioggia'
								value={rain}
								unit='%'
								delta={afterNext ? afterNext.pop * 100 - rain : undefined}
								hint={HINT}
							/>
						</Col>
						<Col>
							<StatCard
								icon={WiThermometer}
								label='Temperatura'
								value={temp}
								unit='°C'
								delta={next ? next.main.temp - temp : undefined}
								hint={HINT}
							/>
						</Col>
						<Col>
							<StatCard
								icon={WiHumidity}
								label='Umidità'
								value={humidity}
								unit='%'
								delta={next ? next.main.humidity - humidity : undefined}
								hint={HINT}
							/>
						</Col>
					</Row>

					<HourlyForecast rows={getHourlyRows(current, list, offset)} />
					<ForecastList days={getDailyForecast(list, offset, now)} offset={offset} />
				</Col>

				<Col lg={5} xl={4} className='p-0 order-1 order-lg-2'>
					<CurrentWeatherPanel current={current} now={now} />
				</Col>
			</Row>
		</Container>
	);
};

export default CityDetail;
