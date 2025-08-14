import React from "react";
import { Link } from "react-router-dom";
import ebook1Img from "../assets/ebook1.jpg";
import ebook2Img from "../assets/ebook2.jpg";
import ebook3Img from "../assets/ebook3.jpg";

export default function Ebooks() {
  const ebookList = [
    {
      id: 1,
      img: ebook1Img,
      title: "Ebook1",
      author: "John Doe",
      description: "A comprehensive guide to eBook1 fundamentals.",
      file: "/ebooks/ebook1.pdf"
    },
    {
      id: 2,
      img: ebook2Img,
      title: "Ebook2",
      author: "Jane Smith",
      description: "A comprehensive guide to eBook2 fundamentals.",
      file: "/ebooks/ebook2.pdf"
    },
    {
      id: 3,
      img: ebook3Img,
      title: "Ebook3",
      author: "Alex Johnson",
      description: "A comprehensive guide to eBook3 fundamentals.",
      file: "/ebooks/ebook3.pdf"
    }
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117" }}>
      <div className="container">
        <h2 className="text-light text-center mb-4">Free Ebooks</h2>
        <div className="row">
          {ebookList.map((ebook) => (
            <div className="col-md-4 mb-4" key={ebook.id}>
              <div
                className="card h-100 shadow-sm border-0"
                style={{
                  backgroundColor: "#1e1e1e",
                  color: "white",
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "transform 0.2s ease"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-5px)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
              >
                <img
                  src={ebook.img}
                  className="card-img-top"
                  alt={ebook.title}
                  style={{
                    height: "220px",
                    objectFit: "cover"
                  }}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{ebook.title}</h5>
                  <p className="text-secondary mb-1">Author: {ebook.author}</p>
                  <p className="card-text" style={{ flex: 1 }}>
                    {ebook.description}
                  </p>
                  <div className="mt-auto">
                    <Link to={`/ebooks/${ebook.id}`} className="btn btn-warning btn-sm me-2">
                      View Details
                    </Link>
                    <a href={ebook.file} download className="btn btn-success btn-sm">
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
