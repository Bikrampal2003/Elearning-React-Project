import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=9")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch blogs");
        return res.json();
      })
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117" }}>
      <div className="container">
        <h2 className="text-light text-center mb-4">Latest Blogs</h2>

        {loading && <p className="text-light text-center">Loading blogs...</p>}
        {error && <p className="text-danger text-center">{error}</p>}

        <div className="row">
          {!loading &&
            !error &&
            blogs.map((blog) => (
              <div className="col-md-4 mb-4" key={blog.id}>
                <div
                  className="card h-100 shadow-sm border-0"
                  style={{
                    backgroundColor: "#1e1e1e",
                    color: "white",
                    borderRadius: "12px",
                    overflow: "hidden",
                    transition: "transform 0.2s ease"
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "translateY(-5px)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "translateY(0)")
                  }
                >
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{blog.title}</h5>
                    <p className="card-text" style={{ flex: 1 }}>
                      {blog.body.length > 120
                        ? blog.body.slice(0, 120) + "..."
                        : blog.body}
                    </p>
                    <div className="mt-auto">
                      <Link
                        to={`/blogs/${blog.id}`}
                        className="btn btn-warning btn-sm"
                      >
                        Read More
                      </Link>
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
