import { Component } from 'react';
import { Container, Alert } from 'react-bootstrap';

// Rete di sicurezza: se un componente va in errore durante il render
// mostra un messaggio invece dello schermo bianco.
// Deve essere un class component: React non ha un hook equivalente.
class ErrorBoundary extends Component {
	state = {
		hasError: false,
	};

	static getDerivedStateFromError() {
		return { hasError: true };
	}

	componentDidCatch(error) {
		console.log(error.message);
	}

	render() {
		if (this.state.hasError) {
			return (
				<Container className='py-5'>
					<Alert variant='danger'>
						<Alert.Heading>Qualcosa è andato storto</Alert.Heading>
						<p>Si è verificato un errore imprevisto.</p>
						<a className='btn btn-primary rounded-pill' href='/'>
							Torna alla home
						</a>
					</Alert>
				</Container>
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
