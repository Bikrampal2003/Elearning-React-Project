import React from "react";
import { useParams, Link } from "react-router-dom";
import ebook1Img from "../assets/ebook1.jpg";
import ebook2Img from "../assets/ebook2.jpg";
import ebook3Img from "../assets/ebook3.jpg";

export default function EbookDetails() {
  const { id } = useParams();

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

  const ebook = ebookList.find(e => e.id === parseInt(id));

  if (!ebook) {
    return <h2 className="text-light text-center">Ebook Not Found</h2>;
  }

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117" }}>
      <div className="container text-light">
        <div className="row">
          <div className="col-md-6">
            <img src={ebook.img} alt={ebook.title} className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6">
            <h2>{ebook.title}</h2>
            <p className="text-secondary">Author: {ebook.author}</p>
            <p>{ebook.description}</p>
            <a href={ebook.file} download className="btn btn-success btn-lg me-3">
              Download
            </a>
            <Link to="/ebooks" className="btn btn-outline-light btn-lg">
              Back to Ebooks
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
