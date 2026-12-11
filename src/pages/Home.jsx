import { Container, Row, Col } from 'react-bootstrap';
import Header from '../components/Header';
import FavoriteCityCard from '../components/FavoriteCityCard';
import { FAVORITE_CITIES } from '../utils/constants';

const Home = () => {
	return (
		<Container fluid className='p-4 d-flex flex-column gap-4'>
			<Header />

			<section>
				<h1 className='display-5 fw-bold'>Che tempo fa oggi?</h1>
				<p className='text-body-secondary mb-0'>
					Cerca una città in tutto il mondo o scegline una tra le preferite.
				</p>
			</section>

			<section aria-labelledby='favorites-title'>
				<h2 id='favorites-title' className='h5 mb-3'>
					Città preferite
				</h2>
				<Row xs={1} sm={2} lg={3} xl={5} className='g-3'>
					{FAVORITE_CITIES.map((city) => (
						<Col key={city}>
							<FavoriteCityCard city={city} />
						</Col>
					))}
				</Row>
			</section>
		</Container>
	);
};

export default Home;
