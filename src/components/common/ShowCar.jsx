/* eslint-disable react/prop-types */
import styles from '../../styles/ShowCar.module.css';
import { MdLanguage } from 'react-icons/md';
import { FaUser } from 'react-icons/fa';
import SixtLogo from '../../assets/SixtLogo';
import { useEffect, useState } from 'react';

export default function Header2({ selectCity }) {
	const [user, setUser] = useState(null);
	useEffect(() => {
		const storedUser = JSON.parse(localStorage.getItem('user'));
		if (storedUser) {
			setUser(storedUser);
		}
	}, []);

	return (
		<div>
			<div className={styles.navbar1}>
				<div>
					<SixtLogo className={styles.logo} />
				</div>
				<div className={styles.inputContainer}>
					<input
						type='text'
						className={styles.inputField}
						value={selectCity}
						placeholder=''
					/>
				</div>

				<div className={styles.register1}>
					<FaUser size={15} />
					<span>{user ? user.first_name : 'Log in '}</span>
					<div className={styles.language1}>
						<MdLanguage size={20} />
						<span>EN | $</span>
					</div>
				</div>
			</div>
			<div className={styles.do11}>
				<h1>Which car do you want to drive?</h1>
			</div>
		</div>
	);
}
