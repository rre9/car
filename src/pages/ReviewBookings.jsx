/* eslint-disable react/prop-types */
import { useContext, useEffect, useState } from "react";
import Input from "../components/Input";
import Layout from "./Layout";
import { HiMiniExclamationCircle } from "react-icons/hi2";
import PriceButton from "../components/PriceButton";
import { Link } from "react-router-dom";
import BookingOverview from "../components/BookingOverview";
import styles from "../styles/BookingReview.module.css";
import { IoChevronBackOutline } from "react-icons/io5";
import { useCarContext } from "../context/CarContext";
import { useTotalPriceContext } from "../context/TotalContext";
import { DateSelected } from "../context/DateContext";
import { selectCities } from "../redux/citiesSlice";
import { useSelector } from "react-redux";
import LoginModal from "../components/LoginModal";
import { useNavigate } from "react-router-dom";


function ReviewBookings() {
  const [isChecked, setIsChecked] = useState(true);
  const [birthDate, setBirthDate] = useState({ day: "", month: "", year: "" });
  const [message, setMessage] = useState("");
  const [, setIsLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const checkLoginStatus = () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser) {
        setShowModal(true);
      }
    };

    // أول مرة
    checkLoginStatus();

    // نراقب أي تغيير على localStorage باستخدام event
    const handleStorageChange = () => {
      checkLoginStatus();
    };

    window.addEventListener("storage", handleStorageChange);

    // تنظيف
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      setShowModal(true); // يفتح المودال إذا ما سجل
      return;
    }

    navigate("/confirmation"); // إذا مسجل دخول يكمل عادي
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const currentYear = new Date().getFullYear();
  const years = Array.from(
    { length: currentYear - 1900 + 1 },
    (_, i) => currentYear - i
  );

  const { totalPrice } = useTotalPriceContext();
  const calculateAge = () => {
    const { DD, MM, YY } = birthDate;
    if (!DD || !MM || !YY) return null; // إذا لم يتم إدخال جميع القيم

    const birthDateObj = new Date(YY, MM - 1, DD);
    const today = new Date();
    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDateObj.getDate())
    ) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    const age = calculateAge();
    if (age === null) {
      setMessage("");
      return;
    }

    if (!isChecked) {
      setMessage(
        "Sorry, you are too young to rent a vehicle in the selected country. The age requirements of the selected rental country can be found in the Rental Information."
      );
      return;
    }

    if (age < 21) {
      setMessage(
        "Sorry, you are too young to rent a vehicle in the selected country. The age requirements of the selected rental country can be found in the Rental Information."
      );
    } else {
      setMessage("✅ Welcome! You are old enough to proceed.");
    }
  }, [birthDate, isChecked]);

  const handleInputChange = (e) => {
    setBirthDate({ ...birthDate, [e.target.name]: e.target.value });
  };

  return (
    <>
      {showModal ? (
        <LoginModal
          setShowModal={setShowModal}
          setUser={setUser}
          setIsLoggedIn={setIsLoggedIn}
          isBookingPage={true}
        />
      ) : (
        <div style={{ height: "100vh" }}>
          <Layout>
            {/* subnav */}
            <SubNav text={"Review your booking"} link={"/bookings"} />
            {/* conatiner */}
            <div className={styles.container}>
              {/* form */}
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formDiv}>
                  <h3>Who will drive?</h3>
                  <div className={styles.formInputs}>
                    <Input
                      type={"text"}
                      title={"Company"}
                      optional={"(optional)"}
                      isrequired={false}
                    />
                    <div className={styles.formSubInputs}>
                      <Input width={"49%"} type={"text"} title={"First name"} />
                      <Input type={"text"} width={"49%"} title={"Last name"} />
                    </div>
                    <Input title={"Email"} />
                    <div style={{ display: "flex", gap: "50px" }}>
                      <div className={styles.formSubInputss}>
                        <div className={styles.country}>
                          <label>Country</label>
                          <select>
                            <option value="+966"> (+966)</option>
                            <option value="+1">(+1)</option>
                            <option value="+44">(+44)</option>
                            <option value="+971">🇦🇪 UAE (+971)</option>
                          </select>
                        </div>

                        <Input
                          width={"80%"}
                          type={"text"}
                          title={"Phone number"}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className={styles.checkRow}>
                  <label className={styles.check}>
                    {" "}
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => setIsChecked(!isChecked)}
                    />
                    <span>I am 21 years of age or older </span>
                  </label>
                  {!isChecked && (
                    <div>
                      <h3>What’s your birthday?</h3>
                      <div className={styles.birthday}>
                        <label>
                          DD
                          <select
                            name="day"
                            value={birthDate.day}
                            onChange={handleInputChange}
                          >
                            <option value="">Day</option>
                            {days.map((day) => (
                              <option key={day} value={day}>
                                {day}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label>
                          MM
                          <select
                            name="month"
                            value={birthDate.month}
                            onChange={handleInputChange}
                          >
                            <option value="">Month</option>
                            {months.map((month) => (
                              <option key={month} value={month}>
                                {month}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label>
                          YY
                          <select
                            name="year"
                            value={birthDate.year}
                            onChange={handleInputChange}
                          >
                            <option value="">Year</option>
                            {years.map((year) => (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      {/*  result */}
                      {message && (
                        <div className={styles.message}>{message}</div>
                      )}
                    </div>
                  )}
                  <div className={styles.constrain}>
                    <HiMiniExclamationCircle
                      style={{ transform: "rotate(180deg)" }}
                      fontSize={26}
                    />
                    <span>
                      Drivers must have held their driver&apos;s license for at
                      least 1 year(s) for this vehicle
                    </span>
                  </div>
                </div>
                {/* payment */}
                <div className={styles.payment}>
                  <h2>How would you like to pay?</h2>
                  <Input
                    title={"Card number"}
                    placeholder={"1234 1234 1234 1234 "}
                  />
                  <Input title={"Cardholder name"} />
                  <div>
                    <Input
                      width={"49%"}
                      title={"Expiration date"}
                      placeholder={"MM/YY"}
                    />
                    <Input width={"49%"} title={"CVV"} placeholder={"123"} />
                  </div>
                  <p>
                    The credit card used for payment must be under the
                    driver&apos;s name and presented during pickup. Please be
                    aware that debit cards may not be accepted at all locations
                    or for all car categories.
                  </p>
                </div>
                {/* invoice address */}
                <div className={styles.inoviceAddress}>
                  <h2>What is your invoice address?</h2>

                  <select title="Country">
                    <option value="ksa">Saudi Arabia</option>
                  </select>

                  <Input title="Street address" />

                  <div>
                    <Input width="30%" title="Zip" />

                    <select title="City" style={{ width: "68%" }}>
                      <option value="chicago">ksa</option>
                    </select>
                  </div>
                </div>
                {/* flight number */}
                <div className={styles.flightNumber}>
                  <h2>Enter flight number</h2>
                  <span>
                    This is used to see whether your flight is delayed, so we
                    can prepare a car for you.
                  </span>
                  <Input
                    title={"Flight number"}
                    optional={"(optional)"}
                    isrequired={false}
                  />
                </div>
                {/* <div className={styles.voucher}>
									<h3>Voucher and bouns program</h3>
									<PriceButton text={'Add bonus program'} />
									<PriceButton text={'Add details'} />
								</div> */}

                <div className={styles.total}>
                  <div>
                    <h3>Total</h3>
                    <span>Amount you will pay</span>
                    <PriceButton text={"Price details"} />
                  </div>
                  <div className={styles.price}>
                    <div>
                      {" "}
                      <span>$</span>
                      <h4>{totalPrice}</h4>
                    </div>
                  </div>
                </div>

                <p className={styles.p}>
                  Refundable deposit: An additional SSR 2,000 security deposit
                  will be blocked on your card at the pickup counter and
                  released within a few days of the vehicle’s return.
                </p>
                <p className={styles.p}>
                  I have read and accept the{" "}
                  <Link to={""} className={styles.link}>
                    Rental Information,
                  </Link>{" "}
                  the{" "}
                  <Link to={""} className={styles.link}>
                    Terms and Conditions
                  </Link>
                  , and the{" "}
                  <Link to={""} className={styles.link}>
                    Privacy Policy
                  </Link>
                </p>

                <button
                  className={styles.book}
                  disabled={!localStorage.getItem("user")} // ⛔ ما يقدر يضغط إذا ما هو مسجل
                >
                  Book
                </button>
              </form>
              <Overview width={"30%"} />
            </div>
          </Layout>
        </div>
      )}
    </>
  );
}

export const Overview = () => {
  const selectedCity = useSelector(selectCities);

  const { selectedCar } = useCarContext();
  const { selectedDate } = useContext(DateSelected);
  return (
    <div className={styles.bookOverview}>
      <div className={styles.all}>
        <div className={styles.topContainer}>
          <img
            src={selectedCar.image}
            alt="selected car"
            className={styles.img}
          />
          <div className={styles.details}>
            <span className={styles.name}>{selectedCar.name}</span>
            <br />
            <span className={styles.text}>or similar</span>
            <span>rental days</span>
          </div>
        </div>
        <div className={styles.info}>
          <h6>Pickup</h6>
          <span>{selectedCity}</span>
          <p>{selectedDate.pickupDate}</p>
          <h6>Return</h6>
          <span>{selectedCity}</span>
          <p>{selectedDate.returnDate}</p>
        </div>
        <BookingOverview />
      </div>
    </div>
  );
};

const SubNav = ({ link, text }) => {
  const { totalPrice } = useTotalPriceContext();
  useEffect(() => {
    console.log("Updated Total Price:", totalPrice);
  }, [totalPrice]);
  return (
    <div className={styles.subNav}>
      <div className={styles.subNavDiv}>
        <div style={{ display: "flex" }}>
          <Link to={link} className={styles.subNavDivIcon}>
            <IoChevronBackOutline fontSize={40} />
          </Link>
          <h2>{text}</h2>
        </div>
        <div className={styles.subNavDiv2}>
          <div>
            <span className={styles.totalOne}>
              Total : <span className={styles.totalValue}> {totalPrice}</span>
              <span></span> $
            </span>
            <div className={styles.priceDetail}>
              <PriceButton text={"Price details"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ReviewBookings;
