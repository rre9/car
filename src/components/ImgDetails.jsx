/* eslint-disable react/prop-types */
import styles from '../styles/CarDetails.module.css';
import { FaUser, FaTag } from 'react-icons/fa';
import { IoMdCheckmark } from 'react-icons/io';
import { FaAngular } from 'react-icons/fa';

function ImgDetails({ selectedCar, totalPrice }) {
	return (
		<>
			<img
				src={selectedCar.image}
				alt={selectedCar.name}
				className={styles.selectCarImg}
			/>

			<div className={styles.detailsInfo}>
				<div className={styles.pTitle}>
					<span className={styles.title}>{selectedCar.name} </span>
					<span style={{ fontSize: '13px' }}>
						{selectedCar.deatel.split(' ').slice(0, 2).join(' ')}
					</span>
					<br />
					<span style={{ fontSize: '13px' }}>
						{selectedCar.deatel.split(' ').slice(2).join(' ')}
					</span>
				</div>

				<div className={styles.detailsDown}>
					<div className={styles.detailsDownIcons}>
						<div>
							<FaUser fontSize={18} /> {selectedCar.countuser} Seats
						</div>{' '}
						<div>
							<FaTag fontSize={18} /> {selectedCar.model} Bag(s)
						</div>{' '}
						<div>
							<FaAngular fontSize={20} /> {selectedCar.type}
						</div>
					</div>
					<div className={styles.showWalked}>
						<IoMdCheckmark color='green' /> {selectedCar.Shewalked}
					</div>
					<div>
						<span className={styles.price}>${selectedCar.price}/day </span>
						<span>Final Price: ${totalPrice}</span>
					</div>
				</div>
			</div>
		</>
	);
}

export default ImgDetails;
