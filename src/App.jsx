import './styles/global.css';
import { Routes, Route } from 'react-router';
import { Container } from 'react-bootstrap';
import ErrorBoundary from './components/ErrorBoundary';
import Home from './pages/Home';
import CityDetail from './pages/CityDetail';
import NotFound from './pages/NotFound';

function App() {
	return (
		<ErrorBoundary>
			<div className='d-flex flex-column min-vh-100'>
				<main className='flex-grow-1 d-flex flex-column'>
					<Routes>
						<Route path='/' element={<Home />} />
						<Route path='/meteo/:cityName' element={<CityDetail />} />
						<Route path='*' element={<NotFound />} />
					</Routes>
				</main>
				<Container as='footer' fluid className='text-body-secondary small py-2 px-4'>
					Dati meteo forniti da{' '}
					<a href='https://openweathermap.org/' target='_blank' rel='noreferrer'>
						OpenWeather
					</a>
				</Container>
			</div>
		</ErrorBoundary>
	);
}

export default App;
