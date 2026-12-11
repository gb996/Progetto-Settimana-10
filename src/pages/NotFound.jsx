import { Link, useLocation } from 'react-router';
import { Container } from 'react-bootstrap';
import { WiCloudy } from 'react-icons/wi';
import { DEFAULT_CITY } from '../utils/constants';

const NotFound = () => {
	const location = useLocation();

	return (
		<Container className='flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center py-5'>
			<WiCloudy size={140} className='text-sky' aria-hidden />
			<h1 className='display-1 fw-bold'>404</h1>
			<p className='text-body-secondary'>
				La pagina <code>{location.pathname}</code> si è persa tra le nuvole.
			</p>
			<div className='d-flex flex-wrap justify-content-center gap-2'>
				<Link to='/' className='btn btn-primary rounded-pill px-4'>
					Torna alla home
				</Link>
				<Link to={`/meteo/${DEFAULT_CITY}`} className='btn btn-accent rounded-pill px-4'>
					Meteo di {DEFAULT_CITY}
				</Link>
			</div>
		</Container>
	);
};

export default NotFound;
