/* eslint-disable react/prop-types */
import styles from "../../styles/Navbar.module.css";
import SixtLogo from "../../assets/SixtLogo";
import { IoMdMenu } from "react-icons/io";
import { MdLanguage } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { useState, useEffect } from "react";
// import { Link } from 'react-router-dom';
import LoginModal from "../../components/LoginModal"; // استدعاء المودال

export default function Navbar({ backgroundColor, text = "", icon = "" }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // هل المستخدم مسجل دخول
  const [user, setUser] = useState(null); // بيانات المستخدم بعد تسجيل الدخول.
  const [showModal, setShowModal] = useState(false); //عرض نافذة تسجيل الدخول
  // جلب بيانات المستخدم عند تحميل الصفحة
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setIsLoggedIn(true);
    }
  }, []);

  // تسجيل الخروج
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("storage")); // 🔥 ترسل تنبيه للصفحات الثانية (زي Review)

    setUser(null);
    setIsLoggedIn(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className={styles.navbar} style={{ backgroundColor: backgroundColor }}>
      <div className={styles.navLeft}>
        <IoMdMenu size={26} className={styles.menu} onClick={toggleMenu} />
        <SixtLogo />
      </div>
      <div className={styles.navRight}>
        <div className={styles.manageBookings}>
          {icon}
          <span>{text}</span>
        </div>
        <div className={styles.language}>
          <MdLanguage size={26} />
          <span>EN | $</span>
        </div>

        <div className={styles.register}>
          <div
            className={styles.clickableArea}
            onClick={() => {
              if (!isLoggedIn) setShowModal(true);
            }}
          >
            <FaUser size={26} />
            <span className={styles.userText}>
              {isLoggedIn ? user?.first_name : "Log in "}
            </span>
          </div>

          {isLoggedIn && (
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Logout
            </button>
          )}
        </div>
      </div>
      {isMenuOpen && (
        <div className={styles.sidebar}>
          <div className={styles.logo}>
            <div className={styles.close} onClick={closeMenu}>
              X
            </div>
            <div className={styles.logoText}>Logo</div>
          </div>
          <span onClick={closeMenu}>Rent</span>
          <span onClick={closeMenu}>Share</span>
          <span onClick={closeMenu}>Ride</span>
          <span onClick={closeMenu}>
            SIXT+
            <br />
            Car Subscription
          </span>
          <span onClick={closeMenu}>Business</span>
        </div>
      )}
      {showModal && (
        <LoginModal
          setShowModal={setShowModal}
          setUser={setUser}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}
    </div>
  );
}
