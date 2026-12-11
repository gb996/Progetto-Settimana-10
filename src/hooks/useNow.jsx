import { useState, useEffect } from 'react';

// Ora attuale (ms) che si aggiorna da sola: tiene vivi orologio e "tra X ore".
// Il return con clearInterval evita che resti in memoria il timer precedente.
export const useNow = (intervalMs = 30000) => {
	const [now, setNow] = useState(() => Date.now());

	useEffect(() => {
		const intervalId = setInterval(() => {
			setNow(Date.now());
		}, intervalMs);
		return () => clearInterval(intervalId);
	}, [intervalMs]);

	return now;
};
