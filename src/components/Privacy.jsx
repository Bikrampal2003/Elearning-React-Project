// src/components/Privacy.jsx
import React from "react";
import { Container, Card } from "react-bootstrap";

const Privacy = () => {
  return (
    <Container className="my-5">
      <Card className="p-4 shadow-sm">
        <h1 className="mb-4 text-center">Privacy Policy</h1>

        <p className="text-muted mb-4">
          This Privacy Policy explains how we collect, use, and protect your personal information when you use our website. By accessing or using the Service, you agree to the practices described in this Privacy Policy.
        </p>

        <section className="mb-4">
          <h5>1. Information We Collect</h5>
          <p>
            1.1 Personal Information: Name, email address, phone number, and any information you provide during registration or contact.<br />
            1.2 Usage Information: Data on how you interact with our website, including pages visited, time spent, and actions taken.<br />
            1.3 Cookies and Tracking: We use cookies and similar technologies to enhance your experience and analyze usage patterns.
          </p>
        </section>

        <section className="mb-4">
          <h5>2. Use of Information</h5>
          <p>
            2.1 To provide, maintain, and improve our services.<br />
            2.2 To communicate with you regarding updates, promotions, or support.<br />
            2.3 To analyze usage patterns and optimize website performance.<br />
            2.4 To comply with legal obligations and protect our rights.
          </p>
        </section>

        <section className="mb-4">
          <h5>3. Data Sharing</h5>
          <p>
            We do not sell or rent your personal information. We may share information with trusted third-party service providers who assist in operating the website or delivering services, provided they agree to keep your data confidential.
          </p>
        </section>

        <section className="mb-4">
          <h5>4. Data Security</h5>
          <p>
            We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, disclosure, or alteration. However, no method of transmission over the Internet is 100% secure.
          </p>
        </section>

        <section className="mb-4">
          <h5>5. User Rights</h5>
          <p>
            You have the right to access, correct, or delete your personal information. You may also opt-out of communications at any time by contacting us or using provided unsubscribe options.
          </p>
        </section>

        <section className="mb-4">
          <h5>6. Changes to This Policy</h5>
          <p>
            We may update this Privacy Policy from time to time. Changes will be posted on this page with the effective date. Continued use of the Service constitutes acceptance of the updated policy.
          </p>
        </section>

        <section className="mb-4">
          <h5>7. Governing Law</h5>
          <p>
            This Privacy Policy is governed by the laws of West Bengal, without regard to conflict of law provisions.
          </p>
        </section>

        <section className="mb-4">
          <h5>8. Contact Us</h5>
          <p>
            For questions or concerns regarding this Privacy Policy, please contact us at: <a href="mailto:bikrampal0111@gmail.com">bikrampal0111@gmail.com</a>
          </p>
        </section>
      </Card>
    </Container>
  );
};

export default Privacy;
