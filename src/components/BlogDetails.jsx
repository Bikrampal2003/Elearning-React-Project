import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

export default function BlogDetails() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch blog");
        return res.json();
      })
      .then((data) => {
        setBlog(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  return (
    <section className="py-5" style={{ backgroundColor: "#0f1117", minHeight: "80vh" }}>
      <div className="container text-light">
        {loading && <p>Loading blog...</p>}
        {error && <p className="text-danger">{error}</p>}

        {blog && (
          <>
            <h2 className="mb-3">{blog.title}</h2>
            <p>{blog.body}</p>
            <Link to="/blogs" className="btn btn-secondary mt-3">
              Back to Blogs
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
