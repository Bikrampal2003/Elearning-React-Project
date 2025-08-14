import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function Login({ onAuth }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const redirect = queryParams.get("redirect") || "/";

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const found = users.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) {
      alert("Invalid credentials");
      return;
    }
    localStorage.setItem("loggedInUser", JSON.stringify(found));
    if (onAuth) onAuth(found);
    navigate(redirect);
  };

  return (
    <Card
      className="mx-auto mt-5 mb-5 shadow-lg border-0"
      style={{
        maxWidth: 480,
        backgroundColor: "#1e1e1e",
        color: "#fff",
        borderRadius: "12px",
      }}
    >
      <Card.Body>
        <h3 className="mb-4 text-center" style={{ color: "#0dcaf0" }}>
          Login
        </h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
            className="placeholder-light"
              style={{
                backgroundColor: "#2c2c2c",
                color: "#fff",
                border: "1px solid #444",
              }}
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>Password</Form.Label>
            <Form.Control
            className="placeholder-light"
              style={{
                backgroundColor: "#2c2c2c",
                color: "#fff",
                border: "1px solid #444",
              }}
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </Form.Group>

          <Button type="submit" className="w-100" variant="info">
            Login
          </Button>
        </Form>

        <div className="mt-4 text-center">
          <small style={{ color: "#bbb" }}>
            Don’t have an account?{" "}
            <Link
              to="/register"
              style={{ color: "#0dcaf0", textDecoration: "none" }}
            >
              Register
            </Link>
          </small>
        </div>
      </Card.Body>
    </Card>
  );
}
