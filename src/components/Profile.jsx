import React, { useState, useEffect } from "react";
import { Form, Button, Card, Image } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (err) => reject(err);
  });

export default function Profile({ user, onAuth }) {
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "");
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || "");
  const [file, setFile] = useState(null);

  useEffect(() => {
    setName(user?.name || "");
    setAvatarPreview(user?.avatar || "");
  }, [user]);

  if (!user) {
    return <div>Please login to see profile.</div>;
  }

  const handleSave = async (e) => {
    e.preventDefault();
    const avatar = file ? await toBase64(file) : avatarPreview;

    // update in users array and loggedInUser
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const idx = users.findIndex((u) => u.email === user.email);
    if (idx !== -1) {
      users[idx] = { ...users[idx], name, avatar };
      localStorage.setItem("users", JSON.stringify(users));
    }
    const updated = { ...user, name, avatar };
    localStorage.setItem("loggedInUser", JSON.stringify(updated));
    if (onAuth) onAuth(updated);
    navigate("/");
  };

  return (
    <Card style={{ maxWidth: 720 }} className="mx-auto">
      <Card.Body>
        <h3 className="mb-4">Profile</h3>
        <div className="d-flex align-items-center mb-3 gap-3">
          <Image src={avatarPreview || "https://via.placeholder.com/80"} roundedCircle style={{ width: 80, height: 80, objectFit: "cover" }} />
          <div>
            <div className="fw-bold">{user.email}</div>
            <div>Member</div>
          </div>
        </div>

        <Form onSubmit={handleSave}>
          <Form.Group className="mb-3">
            <Form.Label>Full name</Form.Label>
            <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Change profile picture</Form.Label>
            <Form.Control type="file" accept="image/*" onChange={(e) => { setFile(e.target.files[0]); setAvatarPreview(URL.createObjectURL(e.target.files[0])); }} />
          </Form.Group>

          <Button type="submit">Save</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
