/* eslint-disable react/prop-types */

import { useState, useEffect, useMemo } from 'react';
import { useCarContext } from '../context/CarContext'; // نستخدم سياق السيارة لحفظ السيارة المحددة والسعر
import CarContainer from './CarContainer'; // مكون يعرض بطاقة السيارة
import CarDetils from '../pages/CarDetils'; // تفاصيل السيارة تظهر تحت البطاقة
import styles from '../styles/CarDetails.module.css'; // تصميم CSS
import { DateSelected } from '../context/DateContext'; // تواريخ الحجز
import { useContext } from 'react';

function CarGroup({ carsShowing, detailsRef }) {
	// جلب بيانات السيارة المختارة والسعر من السياق
	const { selectedCar, setSelectedCar, totalPrice, setTotalPrice } = useCarContext();

	// لتحديد الصف اللي فيه السيارة المختارة
	const [selectedRow, setSelectedRow] = useState(null);

	// عدد السيارات في كل صف (يتغير حسب حجم الشاشة)
	const [carsPerRow, setCarsPerRow] = useState(3);

	// جلب التواريخ من السياق
	const { selectedDate } = useContext(DateSelected);

	// نحسب السعر الكلي حسب عدد الأيام وسعر السيارة
	const calculateTotalPrice = (car) => {
		if (selectedDate.pickupDate && selectedDate.returnDate) {
			const start = new Date(selectedDate.pickupDate);
			const end = new Date(selectedDate.returnDate);
			if (!isNaN(start) && !isNaN(end)) {
				const daysDifference = Math.ceil((end - start) / (1000 * 3600 * 24));
				return daysDifference > 0 ? daysDifference * car.price : 0;
			}
		}
		return 0;
	};

	// نغير عدد السيارات في كل صف حسب حجم الشاشة
	useEffect(() => {
		const updateCarsPerRow = () => {
			if (window.innerWidth <= 768) setCarsPerRow(1);
			else if (window.innerWidth <= 1024) setCarsPerRow(2);
			else setCarsPerRow(3);
		};
		updateCarsPerRow(); // نشغلها أول مرة
		window.addEventListener('resize', updateCarsPerRow); // نتابع أي تغيير في حجم الشاشة

		return () => window.removeEventListener('resize', updateCarsPerRow); // تنظيف
	}, []);

	// نقسم السيارات لمجموعات حسب عدد السيارات في كل صف
	const groupedCars = useMemo(() => {
		let result = [];
		for (let i = 0; i < carsShowing.length; i += carsPerRow) {
			result.push(carsShowing.slice(i, i + carsPerRow));
		}
		return result;
	}, [carsShowing, carsPerRow]);

	return (
		<div style={{ width: '100%' }}>
			{/* نعرض كل صف من السيارات */}
			{groupedCars.map((rowCars, rowIndex) => (
				<div key={rowIndex} style={{ marginBottom: '20px' }}>
					{/* صف السيارات */}
					<div
						className={styles.carGrops}
						style={{ justifyContent: carsPerRow === 1 ? 'center' : '' }}
					>
						{/* نعرض كل سيارة داخل الصف */}
						{rowCars.map((car) => (
							<div
								key={car.id}
								style={{ width: carsPerRow === 1 ? '100%' : 'auto' }}
							>
								<CarContainer
									totalPrice={calculateTotalPrice} // نحسب السعر الكلي
									car={car} // نمرر بيانات السيارة
									selectedCar={selectedCar} // نحدد السيارة المختارة
									handleCarClick={() => {
										// لو ضغطنا على نفس السيارة نلغي التحديد
										if (selectedCar?.id === car.id) {
											setSelectedCar(null);
											setSelectedRow(null);
											setTotalPrice(0);
										} else {
											// نحدد السيارة الجديدة ونحسب السعر
											setSelectedCar(car);
											setSelectedRow(rowIndex);
											setTotalPrice(calculateTotalPrice(car));
										}
									}}
								/>

								{/* إذا الشاشة صغيرة والسيارة مختارة، نعرض التفاصيل تحتها */}
								{carsPerRow === 1 && selectedCar?.id === car.id && (
									<CarDetils
										car={car}
										totalPrice={totalPrice}
										detailsRef={detailsRef}
										selectedCar={selectedCar}
										setSelectedCar={setSelectedCar}
									/>
								)}
							</div>
						))}
					</div>

					{/* إذا الشاشة كبيرة، نعرض تفاصيل السيارة المختارة تحت الصف كامل */}
					{carsPerRow > 1 && selectedRow === rowIndex && selectedCar && (
						<div style={{ width: '100%', margin: 'auto' }}>
							<CarDetils
								totalPrice={totalPrice}
								detailsRef={detailsRef}
								selectedCar={selectedCar}
								setSelectedCar={setSelectedCar}
							/>
						</div>
					)}
				</div>
			))}
		</div>
	);
}

export default CarGroup;
