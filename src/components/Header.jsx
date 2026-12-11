import { Link } from 'react-router';
import { Nav } from 'react-bootstrap';
import SearchBar from './SearchBar';
import { useNow } from '../hooks/useNow';
import { FAVORITE_CITIES } from '../utils/constants';
import { formatFullDate } from '../utils/weather';

// Barra in alto: data, ricerca e scorciatoie alle città preferite
const Header = ({ cityName = '' }) => {
	const today = new Date(useNow(60000));
	const active = cityName.toLowerCase();

	return (
		<header className='d-flex flex-wrap align-items-start gap-4 column-gap-5'>
			<Link to='/' className='text-decoration-none text-reset' title='Torna alla home'>
				<span className='d-block fs-4 fw-bold'>EpiMeteo</span>
				<span className='d-block small text-body-secondary'>{formatFullDate(today)}</span>
			</Link>

			{/* key: quando cambia città il campo riparte dal nuovo nome */}
			<SearchBar key={cityName} initialValue={cityName} />

			<Nav as='nav' variant='pills' className='align-self-center gap-1' aria-label='Città preferite'>
				{FAVORITE_CITIES.map((city) => (
					<Nav.Link
						key={city}
						as={Link}
						to={`/meteo/${city}`}
						className='rounded-pill py-1'
						active={city.toLowerCase() === active}
					>
						{city}
					</Nav.Link>
				))}
			</Nav>
		</header>
	);
};

export default Header;
