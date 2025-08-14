import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import courseth1 from "../assets/courseth1.jpg";
import courseth2 from "../assets/courseth2.jpg";
import courseth3 from "../assets/courseth3.jpg";
import courseth4 from "../assets/courseth4.jpg";

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const courseList = [
    {
      id: 1,
      img: courseth1,
      title: "Dropshipping Ad Creation & Poster Editing Bootcamp",
      description:
        "Master dropshipping ads and poster design to skyrocket your sales!",
      author: "Bikram Pal",
      level: "Beginner",
      duration: "16m 16s",
      lessons: "1 lessons",
      price: "₹599",
      originalPrice: "₹2999",
      lectures: [
    { title: "Ads & Posrter Edit ( For Dropshipping ) ", youtubeId: "utTXiimjo9Y" },
    
  ]
    },
    {
      id: 2,
      img: courseth2,
      title:
        "Facebook Ads Mastery in [Bengali] - ONESHOT",
      description:
        "Create powerful Facebook ads that drive real results and sales!",
      author: "Bikram Pal",
      level: "Beginner",
      duration: "24m 16s",
      lessons: "1 lessons",
      price: "₹999",
      originalPrice: "₹1999",
      lectures: [
    { title: "Facebook Ads Full Details ( Bengali ) ", youtubeId: "zTzIMAVRiik" },
    
  ]
    },
    {
      id: 3,
      img: courseth3,
      title: "The Ultimate Dropshipping Course - [BENGALI]",
      description:
        "Start and grow your dropshipping business with ease! - LEVEL UP",
      author: "Bikram Pal",
      level: "Intermediate",
      duration: "7h 15m",
      lessons: "12 lessons",
      price: "₹5999",
      originalPrice: "₹12999",
      lectures: [
    { title: "Lec 1 ", youtubeId: "KCy_Si14Bk8" },
    { title: "Lec 2 ", youtubeId: "w8PppMGnxPU" },
    { title: "Lec 3 ", youtubeId: "68m7o48w5Fc" },
    { title: "Lec 4 ", youtubeId: "HEnTlWu_zlQ" },
    { title: "Lec 5 ", youtubeId: "dwx2hqc_Sr8" },
    { title: "Lec 6 ", youtubeId: "20mUWFfcjq0" },
    { title: "Lec 7 ", youtubeId: "VBLAMx5ADUA" },
    { title: "Lec 8 ", youtubeId: "ZBDdvwU7dws" },
    { title: "Lec 9 ", youtubeId: "sMHvSMwdtKA" },
    { title: "Lec 10 ", youtubeId: "zTzIMAVRiik" },
    { title: "Lec 11 ", youtubeId: "utTXiimjo9Y" },
    { title: "Lec 12 ", youtubeId: "vNanXUYSV74" },
    
    
  ]
    },
    {
      id: 4,
      img: courseth4,
      title: "Dropshipping Advance Course [BENGALI]",
      description:
        "Master Dropshipping and Build your own Ecom Services",
      author: "Bikram Pal",
      level: "Advance",
      duration: "30m 52s",
      lessons: "1 lessons",
      price: "₹1599",
      originalPrice: "₹2700",
      lectures: [
    { title: "Lec 1", youtubeId: "68m7o48w5Fc" },
  ]
    },
  ];

  const course = courseList.find((c) => c.id === parseInt(id));

  // Check if logged-in user is enrolled
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const isEnrolled = loggedInUser?.enrolledCourses?.includes(parseInt(id));

  if (!course) {
    return (
      <div className="text-center text-light py-5" style={{ backgroundColor: "#0f1117" }}>
        <h2>Course Not Found</h2>
        <Link to="/courses" className="btn btn-warning mt-3">
          Back to Courses
        </Link>
      </div>
    );
  }

  const handleEnrollClick = () => {
    if (!loggedInUser) {
      navigate("/login");
    } else {
      navigate(`/payment/${id}`);
    }
  };

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117" }}>
      <div className="container text-light">
        <div className="row">
          <div className="col-md-6">
            <img src={course.img} alt={course.title} className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold">{course.title}</h2>
            <p className="text-secondary">{course.description}</p>
            <ul className="list-unstyled mb-4">
              <li>📚 Author: {course.author}</li>
              <li>🎯 Level: {course.level}</li>
              <li>⏱ Duration: {course.duration}</li>
              <li>📖 Lessons: {course.lessons}</li>
            </ul>
            <h4 className="text-warning">
              {course.price}{" "}
              <small className="text-danger text-decoration-line-through">{course.originalPrice}</small>
            </h4>

            {isEnrolled ? (
              <Link to={`/courses/${id}/player`} className="btn btn-primary btn-lg me-3">

                Watch Lectures
              </Link>
            ) : (
              <button onClick={handleEnrollClick} className="btn btn-success btn-lg me-3">
                Enroll Now
              </button>
            )}

            <Link to="/courses" className="btn btn-outline-light btn-lg">
              Back to Courses
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseDetails;
