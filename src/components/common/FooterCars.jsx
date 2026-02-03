import styles from '../../styles/Footer.module.css';
function FooterCars() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.bottomSection}>
					<nav className={styles.bottomNav}>
						<li>
							<a href='#'>Help</a>
						</li>
						<li>
							<a href='#'>Rental information</a>
						</li>
						<li>
							<a href='#'>SIXT for business</a>
						</li>
						<li>
							<a href='#'>SIXT partners</a>
						</li>
						<li>
							<a href='#'>SIXT Magazine</a>
						</li>
						<li>
							<a href='#'>Imprint & privacy</a>
						</li>
						<li>
							<a href='#'>Do not share or sell my personal information</a>
						</li>
						<li>
							<a href='#'>Terms & conditions</a>
						</li>
						<li>
							<a href='#'>Cookie-Settings</a>
						</li>
					</nav>
					<span className={styles.copyright}>© Sixt 2025</span>
				</div>
			</div>
		</footer>
	);
}

export default FooterCars;
