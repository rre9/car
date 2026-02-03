/* eslint-disable react/prop-types */
import { useState } from 'react';
import BookingOverview from '../components/BookingOverview';
import Constrain from '../components/Constrain';
import PriceButton from '../components/PriceButton';
import ToggleButton from '../components/ToggleButton';
import Layout from './Layout';
import styles from '../styles/BookingOptions.module.css';
import { MdOutlinePeopleAlt } from 'react-icons/md';
import SubNav from '../components/SubNav';
import { useTotalPriceContext } from '../context/TotalContext';

function BookingOptions() {
	const [activeOptions, setActiveOptions] = useState(null);

	return (
		<Layout>
			<SubNav
				text={'WHICH ADD-ONE DO YOU NEED?'}
				link={'/packages'}
				to={'/reviews'}
			/>
			<Constrain />
			<div className={styles.container}>
				<GroupOptions isActive={activeOptions} setIsActive={setActiveOptions} />
				<div className={styles.booking}>
					{' '}
					<BookingOverview />
				</div>
			</div>
		</Layout>
	);
}

const GroupOptions = ({ isActive, setIsActive }) => {
	const { updateTotalWithToggle } = useTotalPriceContext();
	const [selectedToggles, setSelectedToggles] = useState({});

	const handleToggleChange = (id, price) => {
		setSelectedToggles((prev) => {
			const isCurrentlyActive = prev[id] || false;
			const updatedToggles = { ...prev, [id]: !isCurrentlyActive };

			setTimeout(() => {
				updateTotalWithToggle(price, !isCurrentlyActive);
			}, 0);

			return updatedToggles;
		});
	};
	return (
		<div className={styles.options}>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Additional driver'}
				pricee={'15.94'}
				price={15.94}
				option={'1'}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Refuelling/reacharging service'}
				pricee={'15.33'}
				price={15.33}
				option={'2'}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Personal Accident Protection'}
				pricee={'9.20'}
				price={9.2}
				option={'3'}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Interior Protection'}
				pricee={'7.67'}
				price={7.67}
				option={'4'}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Infant seat (0-13 kg / Group 0+)'}
				pricee={'7.67'}
				option={'5'}
				price={7.67}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
			<InputOption
				icon={<MdOutlinePeopleAlt />}
				text={'Child seat ( 0-10 kg, 9-18 kg / Group 0/1)'}
				pricee={'4.60'}
				price={4.6}
				option={'6'}
				isActive={isActive}
				setIsActive={setIsActive}
				selectedToggles={selectedToggles}
				handleToggleChange={handleToggleChange}
			/>
		</div>
	);
};

const InputOption = ({
	icon,
	text,
	price,
	pricee,
	// isActive,
	// setIsActive,
	handleToggleChange,
	selectedToggles,
	option,
}) => {
	return (
		<label
			className={styles.label}
			style={{
				border: selectedToggles[option]
					? '2px solid #000'
					: '2px solid lightgrey',
			}}
		>
			<div className={styles.section}>
				<div className={styles.sectionLeft}>
					<div>
						{' '}
						<span className={styles.icon}>{icon}</span>
						<span className={styles.text}>{text}</span>
					</div>
				</div>
				<div className={styles.sectionRight}>
					<ToggleButton
						selectedToggles={selectedToggles[option] || false} // ✅ التحكم في حالة التوجل
						handleToggleChange={() =>
							handleToggleChange(option, parseFloat(price))
						}
					/>
				</div>
			</div>
			<span className={styles.price}>$ {pricee} / day</span>
			<span className={styles.price}>
				<PriceButton text={'Details'} />
			</span>
			{console.log(price)}
			{/* {Children} */}
		</label>
	);
};

export default BookingOptions;
