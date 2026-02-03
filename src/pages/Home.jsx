import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination, Mousewheel, Keyboard } from 'swiper/modules';
import Pinfet from '../components/common/Pinfet'; //PinfetData
import Navbar from '../components/layout/Navbar';
import styles from '../styles/Home.module.css';
import { container } from '../styles/global.module.css';
import SaleBox from '../components/common/SaleBox';
import Footer from '../components/layout/Footer';
import RentForm from '../components/common/RentForm';
import MoreSixt from '../components/common/MoreSixt';
import { moreSixtData, PinfetData, qAndAData } from './constatnt/constant';
import { FaCar } from 'react-icons/fa6';

export default function Home() {
	return (
		<div className={styles.home}>
			<div className={styles.topBar}>
				112 years of SIXT. 112 years of tradition.
			</div>
			<div className={styles.RentCarForm}>
				<RentForm />
			</div>
			<div className={styles.bannerCars}>
				<div className={container}>
					<Navbar icon={<FaCar size={26} />} text={'Manage Bookings'} />
				</div>
			</div>
			<div className={styles.bannerMsg}>
				<h1>Don t rent a car.</h1>
				<h1>Rent THE car.</h1>
				<p>Premium car rental at affordable rates. Worldwide.</p>
			</div>
			<div className='pinfets'>
				<div className={styles.pinfetsBoxes}>
					{PinfetData.map((item, index) => (
						<Pinfet
							key={index}
							icon={item.icon}
							title={item.title}
							description={item.description}
						/>
					))}
				</div>
			</div>
			<div className={container}>
				<div className={styles.saleBoxes}>
					<SaleBox
						image='https://img.sixt.com/1600/d34f574e-b337-4eda-aca1-bb5679cbb11f.jpg'
						discount='25%'
						title='LOS ANGELES WILDFIRE RESPONSE'
						description='Discounted Long-term Rentals for People Impacted by the LA Wildfires'
						buttonText='Find out more'
					/>
					<SaleBox
						image='https://img.sixt.com/1600/067e1605-e03f-4b7e-8b0d-1bca166bf4f7.jpg'
						discount='15%'
						title='LUXURY AND LOOKS FOR LESS'
						description='Book now and save up to 15% on luxury vehicles.'
						buttonText='Get offer'
					/>
					<div>
						<SaleBox
							image='https://img.sixt.com/1200/f77b34fe-b837-4a74-81a0-ace8fde63bad.jpg'
							discount='15%'
							title='LUXURY AND LOOKS FOR LESS'
							description='Book now and save up to 15% on luxury vehicles.'
							buttonText='Get offer'
						/>
						<SaleBox
							image='https://img.sixt.com/1200/12315f78-1484-4294-a049-d0803a60c12f.jpg'
							discount='15%'
							title='LUXURY AND LOOKS FOR LESS'
							description='Book now and save up to 15% on luxury vehicles.'
							buttonText='Get offer'
						/>
					</div>
				</div>
			</div>
			<div className={styles.moreSixt}>
				<div className={styles.moreSixtTitle}>MORE SIXT</div>
				<Swiper
					slidesPerView={1}
					spaceBetween={20}
					initialSlide={2}
					pagination={{
						clickable: true,
					}}
					navigation={true}
					keyboard={true}
					breakpoints={{
						480: {
							slidesPerView: 1,
							spaceBetween: 20,
						},
						768: {
							slidesPerView: 2,
							spaceBetween: 20,
						},
						1024: {
							slidesPerView: 3,
							spaceBetween: 30,
						},
					}}
					modules={[Pagination, Navigation, Keyboard]}
					className='mySwiper'
				>
					{moreSixtData.map((item, index) => (
						<SwiperSlide key={index}>
							<MoreSixt {...item} />
						</SwiperSlide>
					))}
				</Swiper>
			</div>
			<div className={styles.qAndA}>
				<div className={container}>
					<Swiper
						cssMode={true}
						navigation={true}
						pagination={true}
						mousewheel={true}
						keyboard={true}
						modules={[Navigation, Pagination, Mousewheel, Keyboard]}
						className='mySwiper'
					>
						{qAndAData.map((item, index) => (
							<SwiperSlide key={index}>
								<div style={{ display: 'flex', flexDirection: 'column' }}>
									<p style={{ fontSize: '2rem' }}>{item.quote}</p>
									<b>{item.author}</b>
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
			<Footer />
		</div>
	);
}
