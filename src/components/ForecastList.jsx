import { Card, Row, Col } from 'react-bootstrap';
import WeatherIcon from './WeatherIcon';
import { formatShortDate, formatWeekday } from '../utils/weather';

// Previsioni dei prossimi giorni in card
const ForecastList = ({ days, offset }) => {
	if (days.length === 0) return null;

	return (
		<Card className='bg-surface border-0 rounded-4'>
			<Card.Body className='p-4'>
				<Card.Title as='h2' className='fs-6 fw-normal mb-3'>
					Previsioni dei prossimi giorni
				</Card.Title>
				<Row as='ul' xs={2} sm={3} md={5} className='g-3 list-unstyled mb-0'>
					{days.map((day) => (
						<Col as='li' key={day.key}>
							<Card className='h-100 border-0 rounded-4 text-center bg-body'>
								<Card.Body className='d-flex flex-column align-items-center p-3'>
									<span className='fw-semibold text-capitalize'>
										{formatWeekday(day.dt, offset)}
									</span>
									<span className='small text-body-secondary'>
										{formatShortDate(day.dt, offset)}
									</span>
									<WeatherIcon code={day.icon} size={52} label={day.description} />
									<span className='small text-capitalize mb-1'>{day.description}</span>
									<span>
										<span className='badge rounded-pill bg-accent text-dark fs-6'>{Math.round(day.max)}°</span>{' '}
										<span className='text-body-secondary'>{Math.round(day.min)}°</span>
									</span>
									<span className='small text-body-secondary'>
										💧 {Math.round(day.pop * 100)} %
									</span>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			</Card.Body>
		</Card>
	);
};

export default ForecastList;
