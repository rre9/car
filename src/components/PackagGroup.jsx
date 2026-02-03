/* eslint-disable react/prop-types */
import Package from '../components/Pckage';
import styles from '../styles/Packages.module.css';
import { MdDone } from 'react-icons/md';
import { GoX } from 'react-icons/go';
import { IoStar } from 'react-icons/io5';
import { IoStarOutline } from 'react-icons/io5';
import { useTotalPriceContext } from '../context/TotalContext';
import { useNavigate } from 'react-router-dom';

function PackagGroup({ isActive, setIsActive }) {
	const { addPackagePrice } = useTotalPriceContext();
	const navigate = useNavigate();
	const selectedPackage = (price) => {
		addPackagePrice(price);
		navigate('');
	};
	return (
		<div className={styles.packageGroup}>
			<Package
				title={'Basic Protection'}
				addtionalPrice={'Deductible: up to $613.25'}
				icon1={<MdDone fontSize={18} />}
				icon2={<MdDone fontSize={18} />}
				icon3={<GoX />}
				icon4={<GoX />}
				icon5={<GoX />}
				icon6={<GoX />}
				icon7={<GoX />}
				color3={'lightgray'}
				color4={'lightgray'}
				color5={'lightgray'}
				color6={'lightgray'}
				color7={'lightgray'}
				option={'option1'}
				rating={
					<>
						<IoStar fontSize={15} />
						<IoStarOutline fontSize={15} />
						<IoStarOutline fontSize={15} />
					</>
				}
				discount={'Included'}
				addPackagePrice={0}
				selectedPackage={selectedPackage}
				isActive={isActive}
				setIsActive={setIsActive}
			/>
			<Package
				title={'Smart Ptotection'}
				addtionalPrice={'No deductible'}
				icon1={<MdDone fontSize={18} />}
				icon2={<MdDone fontSize={18} />}
				icon3={<MdDone fontSize={18} />}
				icon4={<MdDone fontSize={18} />}
				icon5={<GoX />}
				icon6={<GoX />}
				icon7={<GoX />}
				color5={'lightgray'}
				color6={'lightgray'}
				color7={'lightgray'}
				option={'option2'}
				rating={
					<>
						<IoStar fontSize={15} />
						<IoStar fontSize={15} />
						<IoStarOutline fontSize={15} />
					</>
				}
				discount={'$19.55 /day'}
				addPackagePrice={19.55}
				selectedPackage={selectedPackage}
				isActive={isActive}
				setIsActive={setIsActive}
				dedcolor={'green'}
			/>
			<Package
				title={'All Inclusive Protection'}
				addtionalPrice={'No deductible'}
				icon1={<MdDone fontSize={18} />}
				icon2={<MdDone fontSize={18} />}
				icon3={<MdDone fontSize={18} />}
				icon4={<MdDone fontSize={18} />}
				icon5={<MdDone fontSize={18} />}
				icon6={<MdDone fontSize={18} />}
				icon7={<MdDone fontSize={18} />}
				option={'option3'}
				rating={
					<>
						<IoStar fontSize={15} />
						<IoStar fontSize={15} />
						<IoStar fontSize={15} />
					</>
				}
				addPackagePrice={28.98}
				selectedPackage={selectedPackage}
				discount={'$28.98 /day'}
				isActive={isActive}
				setIsActive={setIsActive}
				dedcolor={'green'}
			/>
		</div>
	);
}

export default PackagGroup;
