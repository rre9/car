/* eslint-disable react/prop-types */
import styles from '../styles/CarDetails.module.css';

function PriceButton({ text }) {
	return (
		<div className={styles.priceDetail}>
			{' '}
			<a>{text}</a>
		</div>
	);
}

export default PriceButton;
