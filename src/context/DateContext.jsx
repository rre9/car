/* eslint-disable react/prop-types */
import { createContext, useState, useEffect } from 'react';

export const DateSelected = createContext(null);

export default function DateContextProvider({ children }) {
	// localStorage
	const getStoredDates = () => {
		const storedDates = localStorage.getItem('selectedDate');
		return storedDates
			? JSON.parse(storedDates)
			: { pickupDate: '', returnDate: '' };
	};

	const [selectedDate, setSelectedDate] = useState(getStoredDates);

	useEffect(() => {
		localStorage.setItem('selectedDate', JSON.stringify(selectedDate));
	}, [selectedDate]);

	return (
		<DateSelected.Provider value={{ selectedDate, setSelectedDate }}>
			{children}
		</DateSelected.Provider>
	);
}
