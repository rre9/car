/* eslint-disable react/prop-types */
import { useState } from 'react';
import { TfiInfoAlt } from 'react-icons/tfi';
import { FiX } from 'react-icons/fi';
import styles from '../styles/CarDetails.module.css';

export function RadioCheck({ selectedCar, children, description }) {
	const [isActive, setIsActive] = useState('option1');

	return (
		<div className={styles.formItems}>
			<span className={styles.Item}>Milege</span>
			<label
				onClick={() => setIsActive('option1')}
				className={styles.lableCol}
				style={{
					borderRadius: '5px 5px 0px 0px ',
					border: `2px solid ${isActive === 'option1' ? '#000' : 'lightgrey'}`,
				}}
			>
				<div className={styles.lRow}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						<div className={styles.formInputs}>
							<input
								type='radio'
								name='option'
								checked={isActive === 'option1'}
								onChange={() => setIsActive('option1')}
								className={styles.formInput}
							/>
							<div>
								<span className={styles.formSpanText}>{children}</span>
								<p className={styles.formPText}>{description}</p>
							</div>
						</div>
					</div>

					<span className={styles.formSpanText2}>Included</span>
				</div>
			</label>
			<label
				onClick={() => setIsActive('option2')}
				className={styles.lableCol}
				style={{
					border: `2px solid ${isActive === 'option2' ? '#000' : 'lightgrey'}`,
				}}
			>
				<div className={styles.lRow}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						<div className={styles.formInputs}>
							<input
								type='radio'
								name='option'
								checked={isActive === 'option2'}
								onChange={() => setIsActive('option2')}
								className={styles.formInput}
							/>
							<div>
								<span className={styles.formSpanText}>
									{selectedCar?.Shewalked
										? selectedCar.Shewalked.split(' ').slice(0, -1).join(' ')
										: 'null'}
								</span>
								<p className={styles.formPText}>
									All kilometers are included in the price
								</p>
							</div>
						</div>
					</div>

					<span className={styles.formSpanText2}>
						$ + {selectedCar.price} / day
					</span>
				</div>
			</label>
		</div>
	);
}

export function RadioCheckTop({
	selectedCar,
	children,
	description,
	setSelectedCar,
}) {
	const [isActive, setIsActive] = useState('option3');
	if (!selectedCar) return null;
	const handelClick = () => {
		setSelectedCar(null);
	};
	return (
		<div className={styles.formItems}>
			<div className={styles.options}>
				<span>Booking option</span>
				<CancelBtn handelClick={handelClick} />
			</div>

			<label
				onClick={() => setIsActive('option1')}
				className={styles.lableCol}
				style={{
					borderRadius: '5px 5px 0px 0px ',
					position: 'relative',
					border: `2px solid ${isActive === 'option3' ? '#000' : 'lightgrey'}`,
				}}
			>
				<div className={styles.lRow}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						<div className={styles.formInputs}>
							<input
								type='radio'
								name='option3'
								checked={isActive === 'option3'}
								onChange={() => setIsActive('option3')}
								className={styles.formInput}
							/>
							<div>
								<span className={styles.formSpanText}>{children}</span>
								<p className={styles.formPText}>{description}</p>
							</div>
						</div>
					</div>

					<span
						className={styles.formSpanText2}
						style={{ width: '80px', display: 'flex' }}
					>
						Included
					</span>
					<div className={styles.icon}>
						{' '}
						<TfiInfoAlt fontSize={15} color='#000' />
					</div>
				</div>
			</label>

			<label
				onClick={() => setIsActive('option4')}
				className={styles.lableCol}
				style={{
					borderRadius: ' 0px 0px 5px 5px ',
					position: 'relative',
					border: `2px solid ${isActive === 'option4' ? '#000' : 'lightgrey'}`,
				}}
			>
				<div className={styles.lRow}>
					<div
						style={{
							display: 'flex',
							flexDirection: 'column',
						}}
					>
						<div className={styles.formInputs}>
							<input
								type='radio'
								name='option4'
								checked={isActive === 'option4'}
								onChange={() => setIsActive('option4')}
								className={styles.formInput}
							/>
							<div>
								<span className={styles.formSpanText}>Stay flexible</span>
								<p className={styles.formPText}>
									Pay at pick-up, free cancellation and rebooking any time
									before pick-up time
								</p>
							</div>
						</div>
					</div>

					<span
						className={styles.formSpanText2}
						style={{ width: '100px', display: 'flex' }}
					>
						$ + {selectedCar.price} / day
					</span>
					<div className={styles.icon}>
						{' '}
						<TfiInfoAlt fontSize={15} color='#000' />
					</div>
				</div>
			</label>
		</div>
	);
}

const CancelBtn = ({ handelClick }) => {
	return (
		<div className={styles.cancelBtnDEv}>
			<button className={styles.cancelBtn} onClick={handelClick}>
				<FiX />
			</button>
		</div>
	);
};
