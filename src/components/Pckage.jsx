/* eslint-disable react/prop-types */
import { TfiInfoAlt } from 'react-icons/tfi';
import styles from '../styles/Packages.module.css';

function Package({
	title,
	addtionalPrice,
	icon1,
	icon2,
	icon3,
	icon4,
	icon5,
	icon6,
	icon7,
	color3,
	color4,
	color5,
	color6,
	color7,
	rating,
	discount,
	isActive,
	setIsActive,
	option,
	dedcolor,
	selectedPackage,
	addPackagePrice,
}) {
	return (
		<div className={styles.package}>
			<label
				style={{
					border: `2px solid ${isActive === option ? '#000' : 'lightgrey'}`,
				}}
				onClick={() => {
					setIsActive(option);
					selectedPackage(addPackagePrice);
					console.log(addPackagePrice);
				}}
			>
				<div className={styles.packageTop}>
					<div className={styles.packageTopLeft}>
						<span className={styles.title}>{title}</span>
						<input
							type='radio'
							name='option'
							style={{
								transform: 'scale(1.2)',
								accentColor: '#000',
								width: '5%',
							}}
							checked={isActive === option}
							onChange={() => setIsActive(option)}
						/>
					</div>
					<div className={styles.rating}>{rating}</div>
					<span className={styles.packageTopBottom} style={{ color: dedcolor }}>
						{addtionalPrice}
					</span>
				</div>

				<div className={styles.packges}>
					<OnePackage icon={icon1} text={'Collision Damage Wiaver'} />
					<OnePackage icon={icon2} text={'Theft Protection'} />
					<OnePackage
						icon={icon3}
						text={'Extended Protection'}
						color={color3}
					/>
					<OnePackage
						icon={icon4}
						text={'Tire and Windshineid Protection'}
						color={color4}
					/>
					<OnePackage
						icon={icon5}
						text={'Interior Protection'}
						color={color5}
					/>
					<OnePackage
						icon={icon6}
						text={'Personal Accident Protection'}
						color={color6}
					/>
					<OnePackage
						icon={icon7}
						text={'Roadside Protection'}
						color={color7}
					/>
					<span className={styles.discount}>{discount}</span>
				</div>
			</label>
		</div>
	);
}

const OnePackage = ({ text, icon, color }) => {
	return (
		<div className={styles.onePackge}>
			<div style={{ color: color }}>
				{icon}
				<span>{text}</span>
			</div>
			<TfiInfoAlt color='#000' fontSize={14} />
		</div>
	);
};
export default Package;
