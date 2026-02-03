import { HiMiniExclamationCircle } from 'react-icons/hi2';
import styles from '../styles/Packages.module.css';
function Constrain() {
	return (
		<div className={styles.constrain}>
			<HiMiniExclamationCircle
				style={{ transform: 'rotate(180deg)' }}
				fontSize={26}
			/>
			<span>
				Drivers must have held their driver&apos;s license for at least 1
				year(s) for this vehicle
			</span>
		</div>
	);
}

export default Constrain;
