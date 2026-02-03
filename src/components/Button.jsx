/* eslint-disable react/prop-types */
import { Link } from 'react-router-dom';
import styles from '../styles/CarDetails.module.css';
function Button({ name, to }) {
	return (
		<Link to={to} className={styles.btn}>
			<button className={styles.nextBtn}>{name}</button>
		</Link>
	);
}

export default Button;
