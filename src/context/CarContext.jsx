/* eslint-disable react/prop-types */
// /* eslint-disable react/prop-types */
// import { createContext, useContext, useState } from 'react';

// const CarContext = createContext();

// export const CarProvider = ({ children }) => {
// 	const [selectedCar, setSelectedCar] = useState(null);

// 	return (
// 		<CarContext.Provider value={{ selectedCar, setSelectedCar }}>
// 			{children}
// 		</CarContext.Provider>
// 	);
// };

// export const useCarContext = () => {
// 	return useContext(CarContext);
// };

// 2
// import { createContext, useContext, useState } from 'react';

// const CarContext = createContext();

// export const CarProvider = ({ children }) => {
// 	const [selectedCar, setSelectedCar] = useState(null);
// 	const [totalPrice, setTotalPrice] = useState(0);

// 	return (
// 		<CarContext.Provider
// 			value={{ selectedCar, setSelectedCar, totalPrice, setTotalPrice }}
// 		>
// 			{children}
// 		</CarContext.Provider>
// 	);
// };

// export const useCarContext = () => useContext(CarContext);

import { createContext, useContext, useState, useEffect } from 'react';

const CarContext = createContext();

export const CarProvider = ({ children }) => {
	const [selectedCar, setSelectedCar] = useState(() => {
		// ✅ تحميل السيارة المختارة من LocalStorage عند بداية تشغيل الموقع
		const savedCar = localStorage.getItem('selectedCar');
		return savedCar ? JSON.parse(savedCar) : null;
	});

	const [totalPrice, setTotalPrice] = useState(0);

	// ✅ تحديث LocalStorage عند تغيير السيارة المختارة
	useEffect(() => {
		if (selectedCar) {
			localStorage.setItem('selectedCar', JSON.stringify(selectedCar));
		}
	}, [selectedCar]);

	return (
		<CarContext.Provider
			value={{ selectedCar, setSelectedCar, totalPrice, setTotalPrice }}
		>
			{children}
		</CarContext.Provider>
	);
};

export const useCarContext = () => useContext(CarContext);
