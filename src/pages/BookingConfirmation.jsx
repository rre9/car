import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Overview } from "./ReviewBookings";

const BookingConfirmation = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  }, []);

  return (
    <div
      style={{
        backgroundImage:
          'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://img.sixt.com/2800/a1d32aef-c392-481a-b9f4-90ec46d8cee3.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "20px",
          padding: "40px",
          maxWidth: "700px",
          width: "100%",
          textAlign: "center",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.2)",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", color: "#FF7A00", marginBottom: "20px" }}>
          Booking Confirmed{user ? `, ${user.first_name}` : ""}
        </h1>

        <p style={{ fontSize: "1.1rem", color: "#444", marginBottom: "10px" }}>
          Your booking has been successfully submitted.
        </p>

        <p style={{ fontSize: "1rem", color: "#777", marginBottom: "30px" }}>
          Thank you for choosing our service! We hope you enjoy your ride.
        </p>

        <div style={{ marginBottom: "40px" }}>
          <Overview width="100%" />
        </div>

        <Link to="/">
          <button
            style={{
              backgroundColor: "#FF7A00",
              color: "#fff",
              border: "none",
              padding: "14px 36px",
              borderRadius: "10px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.3s ease",
              boxShadow: "0 6px 16px rgba(255, 122, 0, 0.4)",
            }}
            onMouseOver={(e) =>
              (e.target.style.backgroundColor = "#e06900")
            }
            onMouseOut={(e) =>
              (e.target.style.backgroundColor = "#FF7A00")
            }
          >
             to Homepage
          </button>
        </Link>
      </div>
    </div>
  );
};

export default BookingConfirmation;
