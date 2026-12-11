import { Card } from 'react-bootstrap';
import { WiSunrise, WiSunset } from 'react-icons/wi';

// Card di alba o tramonto
const SunCard = ({ type, time, relative }) => {
	const isSunrise = type === 'sunrise';
	const Icon = isSunrise ? WiSunrise : WiSunset;

	return (
		<Card className='border-0 rounded-4 bg-secondary bg-opacity-25'>
			<Card.Body className='d-flex align-items-center gap-3 p-4'>
				<Icon className='display-4 flex-shrink-0' aria-hidden />
				<div className='flex-grow-1'>
					<span className='d-block fs-5'>{isSunrise ? 'Alba' : 'Tramonto'}</span>
					<strong className='fs-2'>{time}</strong>
				</div>
				<span className='fs-6 text-nowrap'>{relative}</span>
			</Card.Body>
		</Card>
	);
};

export default SunCard;
