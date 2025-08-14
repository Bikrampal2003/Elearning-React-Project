import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import qr1 from "../assets/qr1.png"; // Your QR image

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handlePaymentDone = () => {
    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    if (user) {
      user.enrolledCourses = user.enrolledCourses || [];
      if (!user.enrolledCourses.includes(parseInt(id))) {
        user.enrolledCourses.push(parseInt(id));
      }

      // Save back to localStorage
      localStorage.setItem("loggedInUser", JSON.stringify(user));

      // Update in all users array too
      const allUsers = JSON.parse(localStorage.getItem("users")) || [];
      const updatedUsers = allUsers.map((u) =>
        u.email === user.email ? user : u
      );
      localStorage.setItem("users", JSON.stringify(updatedUsers));

      navigate(`/courses/${id}`);
    }
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="container text-center py-5">
      <h2>Complete Your Payment</h2>
      <img src={qr1} alt="QR Code" style={{ width: "250px" }} className="my-3" />
      <p>Scan the QR code to pay</p>
      <h4>Time Left: {timeLeft}s</h4>
      <div className="mt-4">
        <button
          className="btn btn-success me-3"
          onClick={handlePaymentDone}
          disabled={timeLeft === 0}
        >
          Payment Done
        </button>
        <button className="btn btn-danger" onClick={handleCancel}>
          Cancel Payment
        </button>
      </div>
    </div>
  );
}
