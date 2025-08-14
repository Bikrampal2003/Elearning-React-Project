import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

export default function WorkWithUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: [],
  });

  const skillsOptions = [
    "React.js",
    "Node.js",
    "UI/UX Design",
    "Graphic Design",
    "Video Editing",
    "Content Writing",
    "Digital Marketing",
  ];

  const handleChange = (e) => {
    const { name, value, type, options } = e.target;
    if (type === "select-multiple") {
      const selected = Array.from(options)
        .filter((option) => option.selected)
        .map((option) => option.value);
      setFormData({ ...formData, [name]: selected });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("Thank you! We will contact you soon.");
  };

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Work With Us</h2>
      <Row>
        {/* Left: Form */}
        <Col md={6} className="mb-4">
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="name">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="phone">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="skills">
              <Form.Label>Select Your Skills</Form.Label>
              <Form.Control
                as="select"
                multiple
                name="skills"
                value={formData.skills}
                onChange={handleChange}
              >
                {skillsOptions.map((skill, index) => (
                  <option key={index} value={skill}>
                    {skill}
                  </option>
                ))}
              </Form.Control>
              <Form.Text className="text-muted">
                Hold Ctrl (Windows) or Cmd (Mac) to select multiple skills.
              </Form.Text>
            </Form.Group>

            <Button variant="success" type="submit">
              Join Us
            </Button>
          </Form>
        </Col>

        {/* Right: Text */}
        <Col md={6}>
          <h4>Why Work With Us?</h4>
          <p>
            We are a passionate team committed to delivering innovative solutions in
            web development, design, and digital media. By joining us, you'll work
            on exciting projects and gain valuable experience in the latest
            technologies.
          </p>
          <p>
            Our collaborative environment encourages creativity and problem-solving,
            ensuring every team member grows both personally and professionally. We
            value your skills, ideas, and dedication, and we strive to make every
            project a success.
          </p>
          <p>
            Whether you are a developer, designer, marketer, or content creator,
            there’s a place for you in our team. Let’s build something amazing
            together!
          </p>
        </Col>
      </Row>
    </Container>
  );
}
