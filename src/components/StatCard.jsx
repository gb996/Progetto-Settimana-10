import { Card } from 'react-bootstrap';
import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

// Card di un valore (vento, pioggia, temperatura, umidità) con la variazione
// prevista rispetto alla prossima previsione (tra circa 3 ore).
const StatCard = ({ icon: Icon, label, value, unit, delta, hint }) => {
	const hasDelta = Number.isFinite(delta);
	const rounded = hasDelta ? Math.round(delta * 10) / 10 : 0;

	return (
		<Card className='h-100 bg-surface border-0 rounded-4'>
			<Card.Body className='d-flex align-items-center gap-4 p-4'>
				<Icon className='display-3 flex-shrink-0 text-primary' aria-hidden />
				<div className='flex-grow-1'>
					<Card.Subtitle className='fw-normal text-body-secondary mb-1'>{label}</Card.Subtitle>
					<strong className='fs-3 text-nowrap'>
						{Number.isFinite(value) ? value.toFixed(1) : '–'} {unit}
					</strong>
				</div>
				{hasDelta && (
					<span className='small text-body-secondary text-nowrap' title={hint}>
						{Math.abs(rounded)} {unit}{' '}
						{rounded > 0 && <FiArrowUp className='text-success' aria-label='in aumento' />}
						{rounded < 0 && <FiArrowDown className='text-danger' aria-label='in calo' />}
						{rounded === 0 && (
							<span className='text-primary fw-bold' aria-label='stabile'>
								=
							</span>
						)}
					</span>
				)}
			</Card.Body>
		</Card>
	);
};

export default StatCard;
