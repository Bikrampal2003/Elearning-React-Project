import React from "react";
import { Navbar, Nav, Container, Button, Image, NavDropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

const NavigationBar = ({ user, onLogout }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="py-2">
      <Container fluid className="px-3">
        <Navbar.Brand as={Link} to="/" className="p-0 m-0">
          <img src={logo} alt="Logo" height="40" className="d-inline-block align-top" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto ms-4">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/courses">Courses</Nav.Link>
            <Nav.Link as={Link} to="/ebooks">Ebooks</Nav.Link>
            <Nav.Link as={Link} to="/blogs">Blogs</Nav.Link>
          </Nav>

          {!user ? (
            <div>
              <Button variant="outline-primary" as={Link} to="/login" className="mx-2">
                Login
              </Button>
              <Button variant="outline-success" as={Link} to="/register" className="mx-2">
                Sign Up
              </Button>
            </div>
          ) : (
            <div className="d-flex align-items-center">
              <span className="text-light me-2">Hello, {user.name}!</span>

              <NavDropdown
                title={
                  <Image
                    src={user.avatar || "https://via.placeholder.com/40"}
                    roundedCircle
                    style={{ width: "40px", height: "40px", objectFit: "cover" }}
                  />
                }
                id="profile-dropdown"
                align="end"
              >
                <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={onLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </div>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
