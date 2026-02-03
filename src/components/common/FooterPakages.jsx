import styles from '../../styles/Footer.module.css';
function FooterPackages() {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.bottomSection}>
					<nav className={styles.bottomNav}>
						<li>
							<a href='#'>Contact</a>
						</li>
						<li>
							<a href='#'>Rental information</a>
						</li>
						<li>
							<a href='#'>Imprint</a>
						</li>
						<li>
							<a href='#'>Privacy Policy</a>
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

export default FooterPackages;
