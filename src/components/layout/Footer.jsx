import SixtLogo from '../../assets/SixtLogo.jsx';
import styles from '../../styles/Footer.module.css';
import { FaInstagram } from 'react-icons/fa6';
import { FaLinkedin } from 'react-icons/fa';

const Footer = () => {
	return (
		<footer className={styles.footer}>
			<div className={styles.container}>
				<div className={styles.topSection}>
					<SixtLogo />
					<div className={styles.socialIcons}>
						<a href='#' className={styles.socialLink}>
							<FaInstagram size={30} />
						</a>
						<a href='#' className={styles.socialLink}>
							<FaLinkedin size={30} />
						</a>
					</div>
				</div>

				<div className={styles.linksSection}>
					<div className={styles.column}>
						<h3 className={styles.columnTitle}>Our programs</h3>
						<ul className={styles.linksList}>
							<li>
								<a href='#'>SIXT+ Car Subscription</a>
							</li>
							<li>
								<a href='#'>SIXT ride</a>
							</li>
							<li>
								<a href='#'>Car rental deals</a>
							</li>
							<li>
								<a href='#'>SIXT status program</a>
							</li>
							<li>
								<a href='#'>SIXT app</a>
							</li>
						</ul>
					</div>

					<div className={styles.column}>
						<h3 className={styles.columnTitle}>SIXT for business</h3>
						<ul className={styles.linksList}>
							<li>
								<a href='#'>Register my business</a>
							</li>
							<li>
								<a href='#'>Mobility for Business Travel</a>
							</li>
							<li>
								<a href='#'>Business car alternatives</a>
							</li>
							<li>
								<a href='#'>Travel agencies</a>
							</li>
						</ul>
					</div>

					<div className={styles.column}>
						<h3 className={styles.columnTitle}>About us</h3>
						<ul className={styles.linksList}>
							<li>
								<a href='#'>SIXT group</a>
							</li>
							<li>
								<a href='#'>SIXT News</a>
							</li>
							<li>
								<a href='#'>Investor Relations</a>
							</li>
							<li>
								<a href='#'>Careers</a>
							</li>
							<li>
								<a href='#'>Regine Sixt Children&apos;s Aid Foundation</a>
							</li>
						</ul>
					</div>
				</div>

				<div className={styles.appStoreSection}>
					<a href='#' className={styles.appStoreLink}>
						<img
							src='https://www.sixt.com/shared/icons/store-badges/app_store_black_en.svg'
							alt='Download on the App Store'
						/>
					</a>
					<a href='#' className={styles.appStoreLink}>
						<img
							src='https://www.sixt.com/shared/icons/store-badges/google_play_en.svg'
							alt='Get it on Google Play'
						/>
					</a>
				</div>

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
};

export default Footer;
