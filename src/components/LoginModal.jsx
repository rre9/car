/* eslint-disable react/prop-types */ // هذا يخلي ESLint ما يعطيك تحذير بخصوص عدم كتابة PropTypes

import { useState } from "react"; // استخدام useState لإدارة الحالات
import axios from "axios"; // مكتبة Axios لإرسال طلب API
import styles from "../styles/LoginModal.module.css"; // استيراد تصميم المودال

// تعريف مكون LoginModal ويستقبل 4 خصائص (props)
const LoginModal = ({
  setShowModal, // دالة لإغلاق المودال
  setUser, // دالة لتخزين بيانات المستخدم بعد تسجيل الدخول
  setIsLoggedIn, // دالة لتحديث حالة تسجيل الدخول
  isBookingPage, // خاصية اختيارية، تحدد إذا كنتِ داخل صفحة حجز أو لا
}) => {
  // تعريف الحالات الخاصة بالنموذج
  const [step, setStep] = useState(1); // نستخدمها للتنقل بين الخطوتين (البريد، ثم الاسم وكلمة المرور)
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // لتخزين أي رسالة خطأ
  const handleContinue = () => {
    if (!email.includes("@")) {
      setError("Please enter invalid email ⛔"); // يظهر خطأ إذا الإيميل غير صحيح
      return;
    }
    setError("");
    setStep(2); // ننتقل للخطوة 2
  };
  const handleLogin = async (e) => {
    e.preventDefault();
  
    try {
      const response = await axios.post("https://reqres.in/api/login", {
        email,
        password,
      });
  
      if (response.status === 200 && response.data.token) {
        // إذا نجح تسجيل الدخول
        const userResponse = await axios.get("https://reqres.in/api/users/2");
  
        if (userResponse.status === 200 && userResponse.data.data) {
          const userInfo = userResponse.data.data;
  
          localStorage.setItem("user", JSON.stringify(userInfo));
          setUser(userInfo);
          setIsLoggedIn(true);
          setShowModal(false);
        } else {
          setError("Failed to fetch user details ⛔");
        }
      } else {
        setError("Invalid email or password ⛔");
      }
    } catch (error) {
      if (error.response && error.response.data.error) {
        setError(`Login failed: ${error.response.data.error} ⛔`);
      } else {
        setError("Something went wrong, please try again ⛔");
      }
    }
  };
  

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        {/* زر الإغلاق إذا مو بداخل صفحة الحجز */}
        {!isBookingPage && (
          <button
            onClick={() => setShowModal(false)}
            className={styles.closeButton}
          >
            ✖
          </button>
        )}

        {/* عرض الخطوة الأولى: إدخال الإيميل */}
        {step === 1 ? (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "20px" }}
          >
            <div>
              <h1 style={{ fontWeight: "bold" }}>LOG IN</h1>
              <p>Enter your email to enjoy the best SIXT experience.</p>
            </div>

            {/* عرض رسالة الخطأ إذا فيه خطأ */}
            {error && <p className="text-red-500">{error}</p>}

            {/* حقل إدخال الإيميل */}
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* زر المتابعة للخطوة 2 */}
            <button onClick={handleContinue} className={styles.submit}>
              Continue with email
            </button>
          </div>
        ) : (
          // الخطوة الثانية: إدخال الاسم وكلمة المرور
          <div style={{ display: "flex", flexDirection: "column" }}>
            <h1 style={{ fontWeight: "bold" }}>Complete your account</h1>
            <p>
              Having an account provides more convenience for all your bookings.
            </p>

            {/* عرض الخطأ إذا فيه */}
            {error && <p className="text-red-500">{error}</p>}

            {/* نموذج تسجيل المستخدم */}
            <form onSubmit={handleLogin} className={styles.form}>
              <div>
                <label>Your Password</label>
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {/* زر إنشاء الحساب */}
              <button type="submit" className={styles.submit}>
                Create account
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoginModal;
