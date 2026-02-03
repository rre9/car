/* eslint-disable react/prop-types */
import styles from '../styles/CarDetails.module.css';
import FormmDetails from '../components/FormmDetails';
import ImgDetails from '../components/ImgDetails';

function CarDetils({
	selectedCar,
	// setSelectedCar,
	totalPrice,
	detailsRef,
	car,
}) {
	return (
		<div ref={detailsRef} className={styles.container}>
			<div className={styles.selectedCar}>
				<ImgDetails
					totalPrice={totalPrice}
					car={car}
					selectedCar={selectedCar}
				/>
				<FormmDetails
					car={car}
					selectedCar={selectedCar}
					totalPrice={totalPrice}
					// setSelectedCar={setSelectedCar}
				/>
			</div>
		</div>
	);
}

export default CarDetils;
