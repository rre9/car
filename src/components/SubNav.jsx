/* eslint-disable react/prop-types */

import { Link } from 'react-router-dom';
import styles from '../styles/Packages.module.css';
import { IoChevronBackOutline } from 'react-icons/io5';
import { useTotalPriceContext } from '../context/TotalContext';
import ContinueBtn from './subnav/ContinueBtn';
import PriceButton from './PriceButton';

function SubNav({ isActive = true, text, link, to }) {
	const { totalPrice } = useTotalPriceContext();

	return (
		<div className={styles.subNav}>
			<div className={styles.subNavDiv}>
				<div style={{ display: 'flex' }}>
					<Link to={link} className={styles.subNavDivIcon}>
						<IoChevronBackOutline fontSize={40} />
					</Link>
					<h2>{text}</h2>
				</div>
				<div className={styles.subNavDiv2}>
					<div>
						<span className={styles.total}>
							Total :{' '}
							<span className={styles.totalValue}>
								{' '}
								{totalPrice.toFixed(2)}
							</span>
							<span></span> $
						</span>
						<div className={styles.priceDetail}>
							<PriceButton text={'Price details'} />
						</div>
					</div>
					<ContinueBtn isActive={isActive} to={to} />
				</div>
			</div>
		</div>
	);
}

export default SubNav;
