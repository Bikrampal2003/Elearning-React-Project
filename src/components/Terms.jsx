// src/components/Terms.jsx
import React from "react";
import { Container, Card } from "react-bootstrap";

const Terms = () => {
  return (
    <Container className="my-5">
      <Card className="p-4 shadow-sm">
        <h1 className="mb-4 text-center">Terms and Conditions</h1>

        <p className="text-muted mb-4">
          Please read these Terms and Conditions ("Terms") carefully before using our website. By accessing or using the Service, you agree to be bound by these Terms. If you disagree with any part of the Terms, you may not access the Service.
        </p>

        <section className="mb-4">
          <h5>1. Definitions</h5>
          <p>
            1.1 "Service" refers to our website and all related services provided.<br />
            1.2 "User" means any individual who accesses or uses the Service.<br />
            1.3 "Content" includes all text, images, videos, and other materials available on the Service.
          </p>
        </section>

        <section className="mb-4">
          <h5>2. Acceptance of Terms</h5>
          <p>
            By accessing or using the Service, you acknowledge that you have read, understood, and agree to be bound by these Terms.
          </p>
        </section>

        <section className="mb-4">
          <h5>3. Use of the Service</h5>
          <p>
            3.1 You agree to use the Service only for lawful purposes.<br />
            3.2 You must not engage in any conduct that could damage, disable, or impair the Service.<br />
            3.3 Unauthorized use of the Service may give rise to a claim for damages and/or be a criminal offense.
          </p>
        </section>

        <section className="mb-4">
          <h5>4. Intellectual Property</h5>
          <p>
            All Content on the Service, including but not limited to text, graphics, logos, and software, is the property of the Service provider or its licensors and is protected by intellectual property laws. Users may not reproduce, distribute, or create derivative works without prior written consent.
          </p>
        </section>

        <section className="mb-4">
          <h5>5. Limitation of Liability</h5>
          <p>
            The Service is provided "as is" and "as available". We do not guarantee the accuracy, completeness, or reliability of the Service. To the maximum extent permitted by law, we shall not be liable for any direct, indirect, incidental, or consequential damages arising out of the use or inability to use the Service.
          </p>
        </section>

        <section className="mb-4">
          <h5>6. Modifications to Terms</h5>
          <p>
            We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting. Continued use of the Service constitutes acceptance of the updated Terms.
          </p>
        </section>

        <section className="mb-4">
          <h5>7. Governing Law</h5>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of West Bengal, without regard to its conflict of law principles.
          </p>
        </section>

        <section className="mb-4">
          <h5>8. Contact Information</h5>
          <p>
            For any questions regarding these Terms, please contact us at: <a href="mailto:bikrampal0111@gmail.com">bikrampal0111@gmail.com</a>
          </p>
        </section>
      </Card>
    </Container>
  );
};

export default Terms;
