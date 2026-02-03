/* eslint-disable react/prop-types */
// import { createContext, useContext, useEffect, useState } from 'react';
// import { useCarContext } from './CarContext';
// import { DateSelected } from './DateContext';

// const TotalPriceContext = createContext();

// export const TotalPriceProvider = ({ children }) => {
// 	const { selectedCar } = useCarContext();
// 	const { selectedDate } = useContext(DateSelected);

// 	const getStoredTotalPrice = () => {
// 		return localStorage.getItem('totalPrice')
// 			? JSON.parse(localStorage.getItem('totalPrice'))
// 			: 0;
// 	};

// 	const [totalPrice, setTotalPrice] = useState(getStoredTotalPrice);

// 	const calculateTotalPrice = (car, date) => {
// 		if (date.pickupDate && date.returnDate && car) {
// 			const start = new Date(date.pickupDate);
// 			const end = new Date(date.returnDate);

// 			if (!isNaN(start) && !isNaN(end)) {
// 				const timeDifference = end - start;
// 				const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

// 				return daysDifference > 0 ? daysDifference * car.price : 0;
// 			}
// 		}
// 		return 0;
// 	};

// 	useEffect(() => {
// 		if (selectedCar && selectedDate) {
// 			const price = calculateTotalPrice(selectedCar, selectedDate);
// 			setTotalPrice(price);
// 			localStorage.setItem('totalPrice', JSON.stringify(price));

// 			console.log('✅ تم تحديث السعر:', price);
// 		}
// 	}, [selectedCar, selectedDate]); // ✅ الآن لا يوجد تحذير لأن `calculateTotalPrice` ليست في `useEffect`

// 	return (
// 		<TotalPriceContext.Provider value={{ totalPrice }}>
// 			{children}
// 		</TotalPriceContext.Provider>
// 	);
// };

// export const useTotalPriceContext = () => useContext(TotalPriceContext);

import { createContext, useContext, useEffect, useState } from 'react';
import { useCarContext } from './CarContext';
import { DateSelected } from './DateContext';

const TotalPriceContext = createContext();

export const TotalPriceProvider = ({ children }) => {
	const { selectedCar } = useCarContext();
	const { selectedDate } = useContext(DateSelected);

	const getStoredValue = (key, defaultValue) => {
		const storedValue = localStorage.getItem(key);
		return storedValue ? parseFloat(storedValue) : defaultValue;
	};

	const [totalPrice, setTotalPrice] = useState(getStoredValue('totalPrice', 0));
	const [selectedPackagePrice, setSelectedPackagePrice] = useState(
		getStoredValue('selectedPackagePrice', 0)
	);

	const calculateTotalPrice = (car, date, packagePrice) => {
		if (date.pickupDate && date.returnDate && car) {
			const start = new Date(date.pickupDate);
			const end = new Date(date.returnDate);

			if (!isNaN(start) && !isNaN(end)) {
				const timeDifference = end - start;
				const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));

				return daysDifference > 0
					? daysDifference * car.price + packagePrice
					: packagePrice;
			}
		}
		return packagePrice;
	};

	useEffect(() => {
		if (selectedCar && selectedDate) {
			const price = calculateTotalPrice(
				selectedCar,
				selectedDate,
				selectedPackagePrice
			);
			setTotalPrice(price);
			localStorage.setItem(
				'totalPrice',
				parseFloat(price).toFixed(2).toString()
			);
		}
	}, [selectedCar, selectedDate, selectedPackagePrice]);

	const addPackagePrice = (newPackagePrice) => {
		setTotalPrice((prevTotal) => {
			const updatedTotal = prevTotal - selectedPackagePrice + newPackagePrice;
			localStorage.setItem('totalPrice', updatedTotal.toString());
			return updatedTotal;
		});
		setSelectedPackagePrice(newPackagePrice);
		localStorage.setItem('selectedPackagePrice', newPackagePrice.toString());
	};

	const addPackageToTotal = (packagePrice, isAdding) => {
		setTotalPrice((prevTotal) => {
			const newTotal = isAdding
				? prevTotal + packagePrice
				: prevTotal - packagePrice;
			localStorage.setItem('totalPrice', newTotal.toString());
			return newTotal;
		});
	};

	const updateTotalWithToggle = (togglePrice, isAdding) => {
		setTotalPrice((prevTotal) => {
			const newTotal = isAdding
				? prevTotal + togglePrice
				: prevTotal - togglePrice;
			localStorage.setItem('totalPrice', newTotal.toString());
			return newTotal;
		});
	};

	return (
		<TotalPriceContext.Provider
			value={{
				totalPrice,
				addPackagePrice,
				addPackageToTotal,
				updateTotalWithToggle,
			}}
		>
			{children}
		</TotalPriceContext.Provider>
	);
};

export const useTotalPriceContext = () => useContext(TotalPriceContext);
