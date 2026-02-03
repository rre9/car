/* eslint-disable react/prop-types */
import Button from './Button';
import { RadioCheck, RadioCheckTop } from './RadioCheck';
import styles from '../styles/CarDetails.module.css';
import PriceButton from './PriceButton';
function FormmDetails({ selectedCar, totalPrice }) {
	return (
		<form className={styles.form}>
			<div className={styles.formDetails}>
				{/* خيار Best Price */}

				<RadioCheckTop
					selectedCar={selectedCar}
					description={'Pay now, cancel and rebook for a fee'}
				>
					Best price
				</RadioCheckTop>

				{/* خيار Stay Flexible */}

				<RadioCheck
					selectedCar={selectedCar}
					description={'+' + ' ' + totalPrice + ' / for every additional km'}
				>
					700 km
				</RadioCheck>

				<div className={styles.formBottom}>
					<div className={styles.formBottomPrice}>
						<div className={styles.formBottomPriceTop}>
							<div className={styles.formBottomPrice}>
								<div className={styles.formBottomPriceTopRight}>
									<span style={{ fontSize: '24px' }}>
										$ {selectedCar.price}
									</span>
									<span>/day </span>
								</div>
								<span className={styles.finalPrice}>Total: $ {totalPrice}</span>
							</div>
							<PriceButton text={'Price details'} />
						</div>
					</div>
					<Button name={'Next'} to={'/packages'} />
				</div>
			</div>
		</form>
	);
}

export default FormmDetails;
