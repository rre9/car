/* eslint-disable react/prop-types */ // عشان ما يطلع تحذير لو ما كتبنا أنواع الخصائص (Props)

import { useState } from 'react'; // نستخدمه عشان نخزن حالة الـ hover
import { FaUser, FaTag } from 'react-icons/fa'; // أيقونات المستخدم والموديل
import { FaAngular } from 'react-icons/fa'; // أيقونة نوع القيادة
import { IoMdCheckmark } from 'react-icons/io'; // أيقونة صح ✅
import styles from '../styles/CarContainer.module.css'; // تصميم البطاقة من ملف CSS

// هذا مكون بطاقة سيارة وحدة
function CarContainer({ handleCarClick, selectedCar, car, totalPrice }) {
	const [isHovered, setIsHovered] = useState(null); // نخزن إذا الماوس مر على البطاقة

	return (
		<div className={styles.container}> {/* الحاوية الأساسية للبطاقة */}
			<div
				onClick={() => handleCarClick(car)} // لما المستخدم يضغط، نرسل السيارة المختارة
				onMouseEnter={() => setIsHovered(car.id)} // لما يمر الماوس، نخزن id السيارة
				onMouseLeave={() => setIsHovered(null)} // إذا طلع الماوس، نرجّع القيمة فاضية
				style={{
					// إذا السيارة محددة نحط إطار أحمر، وإذا Hover نحط رمادي، والباقي بدون
					border:
						selectedCar?.id === car.id
							? '4px solid red'
							: isHovered === car.id
							? '4px solid grey'
							: '5px solid transparent',
					borderRadius: '15px',
					padding: '4px',
					transition: 'border-color 0.3s ease', // نعومة تغيير اللون
					cursor: 'pointer', // شكل اليد عند الماوس
				}}
			>
				{/* صورة السيارة */}
				<div className={styles.carImage}>
					<img src={car.image} alt={car.name} />
				</div>

				{/* معلومات السيارة: الاسم والتفاصيل */}
				<div className={styles.carInfo}>
					<div style={{ color: '#fff' }}>
						<span style={{ fontSize: '24px', fontWeight: '600' }}>
							{car.name}{' '}
						</span>
						{/* نقسم تفاصيل السيارة لسطرين */}
						<span style={{ fontSize: '13px' }}>
							{car.deatel.split(' ').slice(0, 2).join(' ')}
						</span>
						<br />
						<span style={{ fontSize: '13px' }}>
							{car.deatel.split(' ').slice(2).join(' ')}
						</span>
					</div>

					{/* الأيقونات اللي تحت الاسم */}
					<div className={styles.icons}>
						<div className={styles.icon}>
							<FaUser size={12} /> {/* أيقونة راكب */}
							<span className={styles.span}>{car.countuser}</span>
						</div>
						<div className={styles.icon}>
							<FaTag size={12} /> {/* أيقونة الموديل */}
							<span className={styles.span}>{car.model}</span>
						</div>
						<div className={styles.icon}>
							<FaAngular size={15} /> {/* أيقونة النوع */}
							<span className={styles.span}>{car.type}</span>
						</div>
					</div>
				</div>

				{/* الجزء السفلي فيه السعر وحالة السيارة */}
				<div className={styles.cardbootom}>
					<div
						style={{
							display: 'flex',
							alignItems: 'center',
							gap: '5px',
						}}
					>
						<IoMdCheckmark size={18} color='lightgreen' /> {/* علامة صح */}
						<span style={{ color: 'white', fontSize: '13px' }}>
							{car.Shewalked} {/* كم مشت السيارة مثلاً */}
						</span>
					</div>

					<div style={{ display: 'flex', alignItems: 'center' }}>
						<div className={styles.price}>
							{/* السعر باليوم */}
							<span style={{ fontSize: '20px', fontWeight: '500' }}>
								{car.price}$
							</span>
							<span> /day </span>{' '}
							{/* السعر الإجمالي المحسوب */}
							<span style={{ fontSize: '14px' }}>
								Total Price: {totalPrice(car)}$
								<p style={{ color: 'white' }}></p>
							</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default CarContainer; 
