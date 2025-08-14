import React from "react";
import { Link } from "react-router-dom"; // ✅ add this
import courseth1 from "../assets/courseth1.jpg";
import courseth2 from "../assets/courseth2.jpg";
import courseth3 from "../assets/courseth3.jpg";
import courseth4 from "../assets/courseth4.jpg";

const Courses = () => {
  const courseList = [
    {
      id: 1,
      img: courseth1,
      discount: "80% OFF",
      featured: true,
      title: "Dropshipping Ad Creation & Poster Editing Bootcamp",
      description:
        "Master dropshipping ads and poster design to skyrocket your sales!",
      author: "Bikram Pal",
      level: "Beginner",
      duration: "16m 16s",
      lessons: "1 lessons",
      price: "₹599",
      originalPrice: "₹2999",
    },
    {
      id: 2,
      img: courseth2,
      discount: "51% OFF",
      featured: false,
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
    },
    {
      id: 3,
      img: courseth3,
      discount: "53% OFF",
      featured: false,
      title: "The Ultimate Dropshipping Course - [BENGALI]",
      description:
        "Start and grow your dropshipping business with ease! - LEVEL UP",
      author: "Bikram Pal",
      level: "Intermediate",
      duration: "7h 15m",
      lessons: "12 lessons",
      price: "₹5999",
      originalPrice: "₹12999",
    },
    {
      id: 4,
      img: courseth4,
      discount: "40% OFF",
      featured: true,
      title: "Dropshipping Advance Course [BENGALI]",
      description:
        "Master Dropshipping and Build your own Ecom Services",
      author: "Bikram Pal",
      level: "Advance",
      duration: "30m 52s",
      lessons: "1 lessons",
      price: "₹1599",
      originalPrice: "₹2700",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117", marginTop: 0 }}>
      <div className="container">
        <h2 className="text-center text-light mb-4 fw-bold">Premium Courses</h2>
        <div className="row g-4">
          {courseList.map((course) => (
            <div className="col-md-4 col-sm-6" key={course.id}>
              <div
                className="card h-100 shadow border-0"
                style={{ backgroundColor: "#161b22", color: "white" }}
              >
                {/* Image & Badges */}
                <div className="position-relative">
                  <img src={course.img} className="card-img-top" alt={course.title} />
                  <span className="position-absolute top-0 start-0 m-2 px-2 py-1 bg-danger text-white rounded small fw-bold" style={{ fontSize: "0.75rem" }}>
                    {course.discount}
                  </span>
                  {course.featured && (
                    <span className="position-absolute top-0 end-0 m-2 px-2 py-1 bg-warning text-dark rounded small fw-bold" style={{ fontSize: "0.75rem" }}>
                      Featured
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="card-body">
                  <h5 className="card-title fw-bold">{course.title}</h5>
                  <p className="card-text text-secondary">{course.description}</p>
                  <div className="small text-secondary mb-3">
                    📚 {course.author} &nbsp; 🎯 {course.level} <br />⏱ {course.duration} &nbsp; 📖 {course.lessons}
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <span className="fw-bold fs-5 me-2">{course.price}</span>
                    <span
                      style={{
                        color: "#ff6b6b",
                        fontWeight: "500",
                        textDecoration: "line-through",
                      }}
                    >
                      {course.originalPrice}
                    </span>
                  </div>
                  <Link to={`/courses/${course.id}`} className="btn btn-light w-100 fw-semibold">
                    View Course
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
