import { Card, Table } from 'react-bootstrap';
import { FiNavigation2 } from 'react-icons/fi';
import WeatherIcon from './WeatherIcon';
import { formatVisibility, windDirection } from '../utils/weather';

// Tabella "ora per ora": rilevazione attuale + prossime previsioni (ogni 3 ore)
const HourlyForecast = ({ rows }) => {
	if (rows.length === 0) return null;

	return (
		<Card className='bg-surface border-0 rounded-4'>
			<Card.Body className='p-4'>
				<Card.Title as='h2' className='fs-6 fw-normal mb-3'>
					Previsioni ora per ora (ogni 3 ore)
				</Card.Title>
				<Table responsive hover className='align-middle text-center mb-0 rounded-4 overflow-hidden'>
					<thead>
						<tr>
							<th>Ora</th>
							<th>Tempo</th>
							<th>°C</th>
							<th>Precipitazioni</th>
							<th>
								Vento <small className='fw-normal text-body-secondary'>km/h</small>
							</th>
							<th>
								T<sub>perc</sub> <small className='fw-normal text-body-secondary'>°C</small>
							</th>
							<th>Visibilità</th>
						</tr>
					</thead>
					<tbody>
						{rows.map((row, index) => {
							const newDay = index > 0 && row.day !== rows[index - 1].day;
							const visibility = formatVisibility(row.visibility);

							return (
								<tr key={row.key} className={row.isNow ? 'row-now' : ''}>
									<td className='text-nowrap'>
										<strong className='fs-5'>{row.isNow ? 'Ora' : row.time}</strong>
										{row.isNow && (
											<small className='d-block text-body-secondary'>
												rilevazione delle {row.time}
											</small>
										)}
										{newDay && (
											<small className='d-block text-body-secondary text-capitalize'>
												{row.weekday}
											</small>
										)}
									</td>
									<td>
										<WeatherIcon code={row.icon} size={44} label={row.description} />
										<small className='d-block text-capitalize'>{row.description}</small>
									</td>
									<td className='fs-5'>{row.temp.toFixed(1)}</td>
									<td>
										{row.rain > 0 ? (
											<strong>{row.rain.toFixed(1)} mm</strong>
										) : (
											<span className='text-body-secondary'>- assenti -</span>
										)}
										{row.pop > 0 && (
											<small className='d-block text-body-secondary'>
												probabilità {Math.round(row.pop * 100)} %
											</small>
										)}
									</td>
									<td className='text-nowrap'>
										{/* La freccia indica dove va il vento: direzione di provenienza + 180° */}
										<FiNavigation2
											className='text-sky me-2'
											fill='currentColor'
											style={{ transform: `rotate(${row.windDeg + 180}deg)` }}
											aria-hidden
										/>
										<span className='text-decoration-underline'>
											{windDirection(row.windDeg)} {Math.round(row.windSpeed)}
										</span>
										{row.windGust && (
											<small className='ms-1'>max{Math.round(row.windGust)}</small>
										)}
									</td>
									<td className='fs-5'>{row.feelsLike.toFixed(1)}</td>
									<td>
										{visibility.label}
										<small className='d-block text-body-secondary'>{visibility.quality}</small>
									</td>
								</tr>
							);
						})}
					</tbody>
				</Table>
			</Card.Body>
		</Card>
	);
};

export default HourlyForecast;
