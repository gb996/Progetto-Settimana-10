import { Alert, Button } from 'react-bootstrap';
import { FiRefreshCw } from 'react-icons/fi';

// Messaggio di stato (errore, avviso) con eventuale pulsante «Riprova»
const StatusMessage = ({ title, message, onRetry, children, variant = 'info' }) => {
	return (
		<Alert variant={variant === 'error' ? 'danger' : variant} className='rounded-4 mb-0'>
			{title && <Alert.Heading as='h2' className='h5'>{title}</Alert.Heading>}
			{message && <p className='mb-0'>{message}</p>}
			{(onRetry || children) && (
				<div className='d-flex flex-wrap gap-2 mt-3'>
					{onRetry && (
						<Button variant='primary' className='rounded-pill' onClick={onRetry}>
							<FiRefreshCw className='me-2' aria-hidden />
							Riprova
						</Button>
					)}
					{children}
				</div>
			)}
		</Alert>
	);
};

export default StatusMessage;
