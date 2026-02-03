import { useContext, useState } from "react";
import { useDispatch } from "react-redux"; // استخدام useDispatch للتفاعل مع الـ Redux
import { setSelectedCities } from "../../redux/citiesSlice"; // استيراد الـ action لتحديث المدن المختارة في Redux
import { useNavigate } from "react-router-dom"; // استخدام useNavigate للتنقل بين الصفحات
import Select from "react-select"; // استيراد مكتبة react-select لإنشاء قائمة منسدلة متعددة الخيارات
import styles from "../../styles/RentForm.module.css"; // استيراد ملف CSS للتنسيق الخاص بالنموذج
import { FaCar, FaTruck } from "react-icons/fa"; // استيراد أيقونات السيارات والشاحنات والتقويم من react-icons
import { DateSelected } from "../../context/DateContext";
import { FaPlaneArrival, FaMapMarkerAlt } from "react-icons/fa";

const cityOptions = [
  {
    value: "Dammam",
    label: "Dammam Airport",
    icon: <FaPlaneArrival />,
  },
  {
    value: "Dubai Int. Airport Terminal 1",
    label: "Dubai Int. Airport Terminal 1",
    icon: <FaMapMarkerAlt />,
  },
  {
    value: "Riyadh Airport Terminal 5",
    label: "Riyadh Airport Terminal 5",
    icon: <FaPlaneArrival />,
  },
];

const RentForm = () => {
  const dispatch = useDispatch(); // عشان ترسل البيانات لريدكس
  const navigate = useNavigate();
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [vehicleType, setVehicleType] = useState("cars");
  const [isError, setIsError] = useState({
    pickup: false,
    return: false,
    pickupDate: false,
    returnDate: false,
    pickupTime: false,
    returnTime: false,
  });

  const [errorMessage, setErrorMessage] = useState({}); //الرساله الحمراء
  //  //حقت الشو كار

  const DateContext = useContext(DateSelected);
  const setSelectedDate = DateContext.setSelectedDate;

  const today = new Date().toISOString().split("T")[0]; // Get today's date in YYYY-MM-DD format

  const handleSearch = () => {
    let hasError = false; // متغير عشان نعرف هل فيه خطأ أو لا

    if (selectedLocations.length === 0) {
      setIsError((prev) => ({ ...prev, pickup: true }));
      setErrorMessage((prev) => ({
        ...prev,
        pickup: "Please select at least one location",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, pickup: false }));
      setErrorMessage((prev) => ({ ...prev, pickup: "" }));
    }

    const pickupDate = document.getElementById("pickupDate").value;
    const pickupTime = document.getElementById("pickupTime").value;
    if (!pickupDate) {
      setIsError((prev) => ({ ...prev, pickupDate: true }));
      setErrorMessage((prev) => ({
        ...prev,
        pickupDate: "Please select ",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, pickupDate: false }));
      setErrorMessage((prev) => ({ ...prev, pickupDate: "" }));
    }

    if (!pickupTime) {
      setIsError((prev) => ({ ...prev, pickupTime: true }));
      setErrorMessage((prev) => ({
        ...prev,
        pickupTime: "Please select ",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, pickupTime: false }));
      setErrorMessage((prev) => ({ ...prev, pickupTime: "" }));
    }

    const returnDate = document.getElementById("returnDate").value;
    const returnTime = document.getElementById("returnTime").value;
    if (!returnDate) {
      setIsError((prev) => ({ ...prev, returnDate: true }));
      setErrorMessage((prev) => ({
        ...prev,
        returnDate: "Please select ",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, returnDate: false }));
      setErrorMessage((prev) => ({ ...prev, returnDate: "" }));
    }

    if (!returnTime) {
      setIsError((prev) => ({ ...prev, returnTime: true }));
      setErrorMessage((prev) => ({
        ...prev,
        returnTime: "Please select a return time",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, returnTime: false }));
      setErrorMessage((prev) => ({ ...prev, returnTime: "" }));
    }

    if (pickupDate < Date.now()) {
      setIsError((prev) => ({ ...prev, pickupDate: true }));
      setErrorMessage((prev) => ({
        ...prev,
        pickupDate: "pickupDate must not be older than current date!",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({ ...prev, pickupDate: false }));
      setErrorMessage((prev) => ({ ...prev, pickupDate: "" }));
    }

    if (pickupDate === returnDate) {
      if (pickupTime >= returnTime) {
        setIsError((prev) => ({ ...prev, returnTime: true }));
        setErrorMessage((prev) => ({
          ...prev,
          returnTime: "Return time must be after pickup time!",
        }));
        hasError = true;
      } else {
        setIsError((prev) => ({ ...prev, returnTime: false }));
        setErrorMessage((prev) => ({ ...prev, returnTime: "" }));
      }
    } else if (pickupDate > returnDate) {
      setIsError((prev) => ({ ...prev, returnDate: true }));
      setErrorMessage((prev) => ({
        ...prev,
        returnDate: "Return date must be after pickup date!",
      }));
      hasError = true;
    } else {
      setIsError((prev) => ({
        ...prev,
        returnDate: false,
        returnTime: false,
      }));
      setErrorMessage((prev) => ({
        ...prev,
        returnDate: "",
        returnTime: "",
      }));
    }

    if (hasError) {
      return;
    }
    // تحديث حاله ريدكس

    dispatch(
      setSelectedCities(selectedLocations.map((location) => location.value))
    );

    setSelectedDate({
      pickupDate: pickupDate,
      returnDate: returnDate,
    });

    navigate("/cars");
  };

  return (
    <div className={styles.rentForm}>
      <div className={styles.toggleGroup}>
        <button
          className={`${styles.toggleButton} ${
            vehicleType === "cars" ? styles.active : ""
          }`}
          onClick={() => setVehicleType("cars")}
        >
          <FaCar /> Cars
        </button>
        <button
          className={`${styles.toggleButton} ${
            vehicleType === "trucks" ? styles.active : ""
          }`}
          onClick={() => setVehicleType("trucks")}
        >
          <FaTruck /> Trucks
        </button>
      </div>

      <div className={styles.formContent}>
        <div className={styles.locationSection}>
          <div className={styles.formGroup}>
            <div className={styles.inputGroup}>
              <Select
                isMulti
                options={cityOptions}
                className={`${styles.locationSelect} ${
                  isError.pickup ? styles.error : ""
                }`}
                value={selectedLocations}
                onChange={setSelectedLocations}
                placeholder="Select cities..."
              />
              {isError.pickup && (
                <span className={styles.errorMessage}>
                  {errorMessage.pickup}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className={styles.dateTimeSection}>
          <div className={styles.dateGroup}>
            <div className={styles.dateField}>
              <label className={styles.label}>Pick-up date</label>
              <div className={styles.dateTimeWrapper}>
                <div
                  className={`${styles.dateInput} ${
                    isError.pickupDate ? styles.error : ""
                  }`}
                >
                  <input
                    type="date"
                    id="pickupDate"
                    className={styles.dateValue}
                    min={today} // Prevent selecting past dates
                  />
                </div>
                <label className={styles.label}></label>
                <input
                  type="time"
                  id="pickupTime"
                  className={`${styles.timeValue} ${
                    isError.pickupTime ? styles.error : ""
                  }`}
                />
              </div>
            </div>
            <div className={styles.dateField}>
              <label className={styles.label}>Return date</label>
              <div className={styles.dateTimeWrapper}>
                <div
                  className={`${styles.dateInput} ${
                    isError.returnDate ? styles.error : ""
                  }`}
                >
                  <input
                    type="date"
                    id="returnDate"
                    className={styles.dateValue}
                    min={today} // Prevent selecting past dates
                  />
                </div>
                <label className={styles.label}></label>
                <input
                  type="time"
                  id="returnTime"
                  className={`${styles.timeValue} ${
                    isError.returnTime ? styles.error : ""
                  }`}
                />
              </div>
              {isError.returnDate && (
                <span className={styles.errorMessage}>
                  {errorMessage.returnDate}
                </span>
              )}
              <br />
              {isError.returnTime && (
                <span className={styles.errorMessage}>
                  {errorMessage.returnTime}
                </span>
              )}
            </div>
          </div>
          <button className={styles.showCarsButton} onClick={handleSearch}>
            Show cars
          </button>
        </div>
        <a href="#" className={styles.corporateLink}>
          Apply corporate rate
        </a>
      </div>
    </div>
  );
};

export default RentForm;
