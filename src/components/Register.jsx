import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });

export default function Register({ onAuth }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.find((u) => u.email === email)) {
      alert("User with this email already exists");
      return;
    }

    const avatar = await toBase64(file);

    const newUser = { name, email, password, avatar };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));
    if (onAuth) onAuth(newUser);
    navigate("/");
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
          Register
        </h3>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
            className="placeholder-light"
              style={{
                backgroundColor: "#2c2c2c",
                color: "#fff",
                border: "1px solid #444",
              }}
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
            />
          </Form.Group>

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

          <Form.Group className="mb-3">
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

          <Form.Group className="mb-4">
            <Form.Label>Upload Profile Picture (optional)</Form.Label>
            <Form.Control
            className="placeholder-light"
              style={{
                backgroundColor: "#2c2c2c",
                color: "#fff",
                border: "1px solid #444",
              }}
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </Form.Group>

          <Button type="submit" className="w-100" variant="info">
            Register & Login
          </Button>
        </Form>

        <div className="mt-4 text-center">
          <small style={{ color: "#bbb" }}>
            Already have an account?{" "}
            <Link
              to="/login"
              style={{ color: "#0dcaf0", textDecoration: "none" }}
            >
              Login
            </Link>
          </small>
        </div>
      </Card.Body>
    </Card>
    
  );
}
