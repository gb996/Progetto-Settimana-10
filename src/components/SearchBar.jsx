import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Form, InputGroup, Button, Spinner, Alert } from 'react-bootstrap';
import { FiSearch } from 'react-icons/fi';
import { getCurrentWeather } from '../API/weatherApi';

// Campo di ricerca: la ricerca parte solo al submit (Invio o «Cerca»).
// Prima di cambiare pagina verifica che la città esista: se non esiste
// mostra un messaggio e lascia visibile la vista attuale.
const SearchBar = ({ initialValue = '' }) => {
	const [query, setQuery] = useState(initialValue);
	const [isLoading, setIsLoading] = useState(false);
	const [fetchError, setFetchError] = useState(null);
	const navigate = useNavigate();

	const handleChange = (e) => {
		setQuery(e.target.value);
		setFetchError(null);
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const city = query.trim();
		if (!city) return; // campo vuoto: nessuna azione

		setIsLoading(true);
		setFetchError(null);

		try {
			await getCurrentWeather(city);
			navigate(`/meteo/${encodeURIComponent(city)}`);
		} catch (err) {
			setFetchError(err.message);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<Form onSubmit={handleSubmit} role='search' style={{ width: 'min(340px, 100%)' }}>
			<InputGroup>
				<InputGroup.Text className='bg-surface border-0 rounded-start-pill ps-3'>
					<FiSearch aria-hidden />
				</InputGroup.Text>
				<Form.Control
					type='text'
					className='bg-surface border-0 shadow-none'
					placeholder='Cerca una città…'
					aria-label='Nome della città'
					value={query}
					onChange={handleChange}
				/>
				<Button type='submit' variant='accent' className='rounded-end-pill px-3' disabled={isLoading}>
					{isLoading ? (
						<Spinner animation='border' size='sm' role='status'>
							<span className='visually-hidden'>Caricamento...</span>
						</Spinner>
					) : (
						'Cerca'
					)}
				</Button>
			</InputGroup>
			{fetchError && (
				<Alert variant='danger' className='small py-1 px-3 mt-2 mb-0 rounded-pill'>
					{fetchError}
				</Alert>
			)}
		</Form>
	);
};

export default SearchBar;
