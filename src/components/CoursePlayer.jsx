import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import courseth1 from "../assets/courseth1.jpg";
import courseth2 from "../assets/courseth2.jpg";
import courseth3 from "../assets/courseth3.jpg";
import courseth4 from "../assets/courseth4.jpg";

export default function CoursePlayer() {
  const { id } = useParams();

  const courseList = [
    {
      id: 1,
      img: courseth1,
      title: "Dropshipping Ad Creation & Poster Editing Bootcamp",
      lectures: [
        { title: "Ads & Posrter Edit ( For Dropshipping ) ", youtubeId: "utTXiimjo9Y" },
        
      ]
    },
    {
      id: 2,
      img: courseth2,
      title: "Facebook Ads Mastery in [Bengali] - ONESHOT",
      lectures: [
        { title: "Facebook Ads Full Details ( Bengali ) ", youtubeId: "zTzIMAVRiik" },
      ]
    },
    {
      id: 3,
      img: courseth3,
      title: "The Ultimate Dropshipping Course - [BENGALI]",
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
      title: "JavaScript Masterclass: From Zero to Hero",
      lectures: [
        { title: "Lec 1", youtubeId: "68m7o48w5Fc" },
        
      ]
    },
  ];

  const course = courseList.find((c) => c.id === parseInt(id));

  if (!course) {
    return <h2>Course not found</h2>;
  }

  const [currentLecture, setCurrentLecture] = useState(course.lectures[0]);

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* Sidebar */}
      <div style={{ width: "300px", background: "#1e1e1e", color: "white", padding: "10px" }}>
        <h5>{course.title}</h5>
        {course.lectures.map((lec, i) => (
          <div
            key={i}
            onClick={() => setCurrentLecture(lec)}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: lec.youtubeId === currentLecture.youtubeId ? "#333" : "transparent"
            }}
          >
            {lec.title}
          </div>
        ))}
        <Link to={`/courses/${id}`} className="btn btn-warning mt-3">Back</Link>
      </div>

      {/* Video */}
      <div style={{ flex: 1, background: "black" }}>
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${currentLecture.youtubeId}`}
          title={currentLecture.title}
          frameBorder="0"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
