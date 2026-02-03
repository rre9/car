/* eslint-disable react/prop-types */ // تعطيل تحذير ESLint بخصوص عدم كتابة PropTypes

import { Link } from 'react-router-dom'; // لاستعمال روابط التنقل بين الصفحات بدون تحديث الصفحة
import styles from '../../styles/Packages.module.css'; // استيراد تصميم الزر من ملف CSS

// تعريف مكون الزر ContinueBtn ويأخذ 3 قيم (props)
function ContinueBtn({ isActive, to, handleContinue }) {
	return (
		<div> {/* حاوية للزر */}
			<Link to={to}> {/* عند الضغط، يذهب إلى الرابط الموجود في "to" */}
				<button
					onClick={handleContinue} // عند الضغط على الزر، ينفذ الدالة handleContinue
					className={styles.subNavBtn} // تطبيق تصميم الزر من CSS
					disabled={!isActive} // إذا isActive = false، الزر يتعطل
					style={{ cursor: isActive ? 'pointer' : 'not-allowed' }} // تغيير شكل المؤشر حسب حالة الزر
				>
					Continue {/* النص اللي يظهر داخل الزر */}
				</button>
			</Link>
		</div>
	);
}

export default ContinueBtn; // تصدير المكون لاستخدامه في ملفات ثانية
