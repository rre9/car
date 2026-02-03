import { MdDone } from 'react-icons/md';
import { TfiInfoAlt } from 'react-icons/tfi';
import styles from '../styles/Packages.module.css';

function BookingOverview() {
	return (
		<div className={styles.container}>
			<div className={styles.bookingOverview}>
				<span className={styles.BookingOverviewTitle}>
					Your booking overview:
				</span>
				<div className={styles.bookingOverviewOptions}>
					<div className={styles.right}>
						<MdDone fontSize={18} />
						<span className={styles.fontSize}>Third party insurance</span>
					</div>
					<TfiInfoAlt color='#000' fontSize={14} />
				</div>
				<div className={styles.bookingOverviewOptions}>
					<div className={styles.right}>
						<MdDone fontSize={18} />
						<span className={styles.fontSize}>
							9.369 km are included, each additional kilometer costs $0.14
						</span>
					</div>
				</div>
				<div className={styles.bookingOverviewOptions}>
					<div className={styles.right}>
						<MdDone fontSize={18} />
						<span className={styles.fontSize}>
							Smart Protection - No deductible
						</span>
					</div>
					<TfiInfoAlt color='#000' fontSize={14} />
				</div>
				<div className={styles.bookingOverviewOptions}>
					<div className={styles.right}>
						<MdDone fontSize={18} />
						<span className={styles.fontSize}>
							Booking option: Stay flexible - Pay at pick-up, free canceliation
							and rebooking any time before pick-up time
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}

export default BookingOverview;
