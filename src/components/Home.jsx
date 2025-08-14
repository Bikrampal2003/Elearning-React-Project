import React from "react";
import { Link } from "react-router-dom";
import { FaStar, FaRegStar, FaCheckCircle } from "react-icons/fa";


// Images
import heroBg from "../assets/back.jpg";
import course1 from "../assets/courseth1.jpg";
import course2 from "../assets/courseth2.jpg";
import course3 from "../assets/courseth3.jpg";
import bgImg from "../assets/your-bg.jpg"; // background for Popular Courses section
import ebook1 from "../assets/ebook1.jpg";
import ebook2 from "../assets/ebook2.jpg";
import ebook3 from "../assets/ebook3.jpg";
import ebook4 from "../assets/ebook4.jpg";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section
        className="text-center text-white d-flex flex-column justify-content-center align-items-center"
        style={{
          height: "90vh",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <p className="lead bg-dark px-3 py-1 rounded-pill mb-5">
          The more you learn, the more you earn
        </p>
        <h1 className="display-4 fw-bold mb-5">Welcome to ScienceWorld</h1>
        <p className="w-75 mx-auto">
          <strong className="text-success">Not sure where to start?</strong> At
          Science World, we’ve got you covered! Explore our wide range of free
          courses, insightful eBooks, and engaging blogs — all designed to help
          you learn faster and smarter. What took us years to master, we’re
          giving you for free so you can level up in no time!
        </p>
        <div>
          <Link to="/courses" className="btn btn-light me-2">
            Explore Courses
          </Link>
          <Link to="/blogs" className="btn btn-dark me-2">
            Read Articles
          </Link>
        </div>
        <div className="d-flex justify-content-center bg-dark px-3 py-1 rounded gap-5 mt-5">
          <div>
            <h1>10+</h1>
            <p>Courses</p>
          </div>
          <div>
            <h1>111K+</h1>
            <p>Students</p>
          </div>
          <div>
            <h1>4.8</h1>
            <p>Rating</p>
          </div>
        </div>
      </section>

      {/* Popular Courses Preview */}
      <section
        className="py-5"
        style={{
          background: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${bgImg}) center/cover no-repeat`,
          marginTop: 0,
        }}
      >
        <div className="container">
          <h2 className="text-center text-light mb-4">Popular Courses</h2>

          <div className="row g-4">
            {/* Course Card 1 */}
            <div className="col-md-4">
              <div
                className="card h-100 shadow"
                style={{ cursor: "pointer" }}
                data-bs-toggle="modal"
                data-bs-target="#courseModal1"
              >
                <img src={course1} className="card-img-top" alt="Course 1" />
                <div className="card-body">
                  <h5 className="card-title">Dropshipping Ad Creation & Poster Editing Bootcamp</h5>
                  <p className="card-text">
                    Master dropshipping ads and poster design to skyrocket your sales!
                  </p>
                </div>
              </div>
            </div>

            {/* Course Card 2 */}
            <div className="col-md-4">
              <div
                className="card h-100 shadow"
                style={{ cursor: "pointer" }}
                data-bs-toggle="modal"
                data-bs-target="#courseModal2"
              >
                <img src={course2} className="card-img-top" alt="Course 2" />
                <div className="card-body">
                  <h5 className="card-title">Facebook Ads Mastery</h5>
                  <p className="card-text">
                    Create powerful Facebook ads that drive real results and sales!
                  </p>
                </div>
              </div>
            </div>

            {/* Course Card 3 */}
            <div className="col-md-4">
              <div
                className="card h-100 shadow"
                style={{ cursor: "pointer" }}
                data-bs-toggle="modal"
                data-bs-target="#courseModal3"
              >
                <img src={course3} className="card-img-top" alt="Course 3" />
                <div className="card-body">
                  <h5 className="card-title">The Ultimate Dropshipping Course</h5>
                  <p className="card-text">
                    Start and grow your dropshipping business with ease!
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link to="/courses" className="btn btn-success">
              See More
            </Link>
          </div>
        </div>
      </section>
      <section
        className="py-5"
        style={{
          backgroundColor: "#121212", // very dark gray / black
          color: "white", // make text white for contrast
        }}
      >
        <div className="container">
          <h2 className="text-center mb-4">Popular eBooks</h2>

          <div className="row g-4 justify-content-center">
            {/* Ebook Card 1 */}
            <div className="col-md-3">
              <div className="card h-100 shadow">
                <img src={ebook1} className="card-img-top" alt="eBook 1" />
                <div className="card-body">
                  <h5 className="card-title">Ebook1</h5>
                  <p className="card-text">
                    A comprehensive guide to eBook1 fundamentals.
                  </p>
                </div>
              </div>
            </div>

            {/* Ebook Card 2 */}
            <div className="col-md-3">
              <div className="card h-100 shadow">
                <img src={ebook2} className="card-img-top" alt="eBook 2" />
                <div className="card-body">
                  <h5 className="card-title">Ebook2</h5>
                  <p className="card-text">
                    A comprehensive guide to eBook2 fundamentals.
                  </p>
                </div>
              </div>
            </div>

            {/* Ebook Card 3 */}
            <div className="col-md-3">
              <div className="card h-100 shadow">
                <img src={ebook3} className="card-img-top" alt="eBook 3" />
                <div className="card-body">
                  <h5 className="card-title">Ebook3</h5>
                  <p className="card-text">
                    A comprehensive guide to eBook3 fundamentals.
                  </p>
                </div>
              </div>
            </div>

            {/* Ebook Card 4 */}
            {/* <div className="col-md-3">
              <div className="card h-100 shadow">
                <img src={ebook4} className="card-img-top" alt="eBook 4" />
                <div className="card-body">
                  <h5 className="card-title">CSS Mastery</h5>
                  <p className="card-text">
                    Tips and tricks to style modern web pages.
                  </p>
                </div>
              </div>
            </div> */}
          </div>

          <div className="text-center mt-4">
            <Link to="/ebooks" className="btn btn-success">
              See More
            </Link>
          </div>
        </div>
      </section>
      <section className="py-5 text-center bg-dark text-light">
        <h2 className="mb-5 fw-bold">
          Empowering Ambitious Entrepreneurs to Master Bussiness and Unlock
          Financial Freedom!
        </h2>

        <div className="container">
          <div className="row justify-content-center text-center gy-4">
            {/* Stat 1 */}
            <div className="col-md-3">
              <p className="mb-1 text-light">Students Can Learn Under</p>
              <h3 className="display-5 fw-bold mb-0 text-light">6 months</h3>
              <p className="fst-italic text-light opacity-75">on average</p>
            </div>

            {/* Stat 2 */}
            <div className="col-md-3">
              <p className="mb-1 text-light">Over</p>
              <h3 className="display-5 fw-bold mb-0 text-light">1,50,000+</h3>
              <p className="fst-italic text-light opacity-75">
                students trained
              </p>
            </div>

            {/* Stat 3 */}
            <div className="col-md-3">
              <p className="mb-1 text-light">Total YouTube Views</p>
              <h3 className="display-5 fw-bold mb-0 text-light">10 Million+</h3>
              <p className="fst-italic text-light opacity-75">
                views and counting
              </p>
            </div>
          </div>
          <div className="text-center mt-4">
            <Link to="/register" className="btn btn-success">
              Join Now!!
            </Link>
          </div>
        </div>
      </section>
      <section className="py-5 bg-dark text-light">
  <div className="container">
    <h2 className="mb-5 fw-bold text-center">OUR STUDENTS REVIEW</h2>
    <div className="row gy-4">
      {[
        {
          name: "Amit Sharma",
          comment:
            "The training program completely changed my career. I landed my first developer job in just 5 months!",
          rating: 5,
          profilePic: "https://randomuser.me/api/portraits/men/45.jpg",
        },
        {
          name: "Priya Singh",
          comment:
            "Amazing mentors and real-world projects. I feel confident in my coding skills now.",
          rating: 4,
          profilePic: "https://randomuser.me/api/portraits/women/32.jpg",
        },
        {
          name: "Rohit Kumar",
          comment:
            "Practical learning at its best. I built a portfolio that impressed employers instantly.",
          rating: 5,
          profilePic: "https://randomuser.me/api/portraits/men/28.jpg",
        },
      ].map((t, index) => (
        <div className="col-md-4" key={index}>
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <img
                src={t.profilePic}
                alt={t.name}
                className="rounded-circle mb-3"
                style={{
                  width: "80px",
                  height: "80px",
                  objectFit: "cover",
                }}
              />
              <h5 className="fw-bold mb-0">
                {t.name}{" "}
                <FaCheckCircle className="text-primary" title="Verified" />
              </h5>
              <div className="mb-2 text-warning">
                {Array.from({ length: 5 }, (_, i) =>
                  i < t.rating ? <FaStar key={i} /> : <FaRegStar key={i} />
                )}
              </div>
              <p className="fst-italic">"{t.comment}"</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
<section
        className="text-center text-white d-flex flex-column justify-content-center align-items-center"
        style={{
          height: "50vh",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        
        <h1 className="display-4 fw-bold mb-5">Start Your Journey With Us</h1>
        <p className="w-75 mx-auto">
          Learn step-by-step with India's most loved mentors.
        </p>
        <div className="text-center mt-4">
            <Link to="/register" className="btn btn-success">
              Start Now!!
            </Link>
          </div>
        
        
      </section>
      
    </div>
  );
}
