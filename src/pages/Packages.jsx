import Layout from './Layout';
import styles from '../styles/Packages.module.css';
import BookingOverview from '../components/BookingOverview';
import SubNav from '../components/SubNav';
import Constrain from '../components/Constrain';
import PackagGroup from '../components/PackagGroup';
import { useState } from 'react';

function Packages() {
	const [isActive, setIsActive] = useState(null);
	const [addPkgPrice, setAddPkgPrice] = useState(0);

	return (
		<div style={{ position: 'relative', overflow: 'visible' }}>
			<Layout>
				<SubNav
					addPkgPrice={addPkgPrice}
					isActive={isActive}
					link={'/cars'}
					text={'WHICH DEDUCTIBLE DO YOU WANT ?'}
					to={'/bookings'}
				/>
				<Constrain />

				<PackagGroup
					isActive={isActive}
					setIsActive={setIsActive}
					setAddPkgPrice={setAddPkgPrice}
				/>
				<div className={styles.book}>
					<BookingOverview />
				</div>
			</Layout>
		</div>
	);
}

export default Packages;
