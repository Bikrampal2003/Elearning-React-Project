// src/components/Refund.jsx
import React from "react";
import { Container, Card } from "react-bootstrap";

const Refund = () => {
  return (
    <Container className="my-5">
      <Card className="p-4 shadow-sm">
        <h1 className="mb-4 text-center">Refund Policy</h1>

        <p className="text-muted mb-4">
          This Refund Policy outlines the terms under which refunds may be issued for purchases made on our website. By using our services, you agree to the practices described below.
        </p>

        <section className="mb-4">
          <h5>1. Eligibility for Refunds</h5>
          <p>
            1.1 Refunds may be granted for services or products that are defective, not delivered, or not as described.<br />
            1.2 Requests must be submitted within 7 days of the original purchase date.<br />
            1.3 Refunds are not provided for services or products that have been used or accessed in full unless otherwise specified.
          </p>
        </section>

        <section className="mb-4">
          <h5>2. Refund Request Process</h5>
          <p>
            2.1 To request a refund, please contact our support team at: <a href="mailto:support@example.com">support@example.com</a>.<br />
            2.2 Provide your order number, date of purchase, and a detailed reason for the refund request.<br />
            2.3 Our team will review the request and respond within [X] business days.
          </p>
        </section>

        <section className="mb-4">
          <h5>3. Refund Method</h5>
          <p>
            Approved refunds will be issued to the original payment method used at the time of purchase. Please note that processing times may vary depending on your bank or payment provider.
          </p>
        </section>

        <section className="mb-4">
          <h5>4. Partial Refunds</h5>
          <p>
            In certain cases, partial refunds may be granted, based on the usage or portion of the product/service consumed.
          </p>
        </section>

        <section className="mb-4">
          <h5>5. Changes to This Policy</h5>
          <p>
            We reserve the right to modify this Refund Policy at any time. Changes will be posted on this page with the effective date. Continued use of our services constitutes acceptance of the updated policy.
          </p>
        </section>

        <section className="mb-4">
          <h5>6. Governing Law</h5>
          <p>
            This Refund Policy is governed by the laws of West Bengal, without regard to conflict of law principles.
          </p>
        </section>

        <section className="mb-4">
          <h5>7. Contact Us</h5>
          <p>
            For questions regarding this Refund Policy, please contact us at: <a href="mailto:bikrampal0111@gmail.com">bikrampal0111@gmail.com</a>
          </p>
        </section>
      </Card>
    </Container>
  );
};

export default Refund;
