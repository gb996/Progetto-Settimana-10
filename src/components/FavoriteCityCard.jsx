import { Link } from 'react-router';
import { Card, Spinner } from 'react-bootstrap';
import { useCurrentWeather } from '../hooks/useWeather';
import WeatherIcon from './WeatherIcon';

// Card cliccabile di una città preferita con un'anteprima del meteo
const FavoriteCityCard = ({ city }) => {
	const { data, fetchError } = useCurrentWeather(city);
	const weather = data?.weather?.[0];

	return (
		<Card
			as={Link}
			to={`/meteo/${city}`}
			className='fav-card h-100 bg-surface border-0 rounded-4 text-decoration-none'
		>
			<Card.Body className='d-flex flex-column p-4'>
				<div className='d-flex justify-content-between align-items-start'>
					<Card.Title as='h3' className='h4 mb-0'>
						{city}
					</Card.Title>
					{data && (
						<WeatherIcon code={weather?.icon} size={60} label={weather?.description} />
					)}
				</div>
				{data && (
					<>
						<Card.Text className='display-6 fw-bold mb-0'>
							{Math.round(data.main.temp)} °C
						</Card.Text>
						<Card.Text className='text-body-secondary text-capitalize'>
							{weather?.description}
						</Card.Text>
					</>
				)}
				{!data && fetchError && (
					<Card.Text className='text-body-secondary mt-3'>Meteo non disponibile</Card.Text>
				)}
				{!data && !fetchError && (
					<Spinner animation='border' size='sm' role='status' className='mt-3'>
						<span className='visually-hidden'>Caricamento...</span>
					</Spinner>
				)}
				<span className='mt-auto pt-2 small fw-semibold'>Vedi dettagli →</span>
			</Card.Body>
		</Card>
	);
};

export default FavoriteCityCard;
