import styled from "styled-components";

const TermsContainer = styled.div`
  max-width: 900px;
  margin: 50px auto;
  padding: 0 20px;
`;

const TermsHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const TermsTitle = styled.h1`
  font-size: 48px;
  color: #264653;
  margin-bottom: 20px;
`;

const TermsSubtitle = styled.p`
  font-size: 14px;
  color: #999;
`;

const TermsContent = styled.div`
  background: white;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);

  h2 {
    font-size: 24px;
    color: #264653;
    margin-top: 30px;
    margin-bottom: 15px;
    border-bottom: 2px solid #e76f51;
    padding-bottom: 10px;

    &:first-child {
      margin-top: 0;
    }
  }

  h3 {
    font-size: 18px;
    color: #264653;
    margin-top: 20px;
    margin-bottom: 10px;
  }

  p {
    color: #666;
    line-height: 1.8;
    margin-bottom: 15px;
    font-size: 15px;
  }

  ul {
    margin-left: 20px;
    margin-bottom: 15px;

    li {
      color: #666;
      margin-bottom: 8px;
      line-height: 1.6;
    }
  }

  ol {
    margin-left: 20px;
    margin-bottom: 15px;

    li {
      color: #666;
      margin-bottom: 8px;
      line-height: 1.6;
    }
  }

  strong {
    color: #264653;
  }
`;

const Terms = () => {
  return (
    <TermsContainer>
      <TermsHeader>
        <TermsTitle>Terms & Conditions</TermsTitle>
        <TermsSubtitle>Last updated: March 25, 2024</TermsSubtitle>
      </TermsHeader>

      <TermsContent>
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing and using the RSV Café website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>

        <h2>2. Use License</h2>
        <p>
          Permission is granted to temporarily download one copy of the materials (information or software) on RSV Café's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
        </p>
        <ul>
          <li>Modifying or copying the materials</li>
          <li>Using the materials for any commercial purpose or for any public display</li>
          <li>Attempting to decompile or reverse engineer any software contained on RSV Café's website</li>
          <li>Removing any copyright or other proprietary notations from the materials</li>
          <li>Transferring the materials to another person or "mirroring" the materials on any other server</li>
        </ul>

        <h2>3. Disclaimer</h2>
        <p>
          The materials on RSV Café's website are provided "as is". RSV Café makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>

        <h2>4. Limitations</h2>
        <p>
          In no event shall RSV Café or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on RSV Café's website.
        </p>

        <h2>5. Accuracy of Materials</h2>
        <p>
          The materials appearing on RSV Café's website could include technical, typographical, or photographic errors. RSV Café does not warrant that any of the materials on its website are accurate, complete, or current. RSV Café may make changes to the materials contained on its website at any time without notice.
        </p>

        <h2>6. Links</h2>
        <p>
          RSV Café has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by RSV Café of the site. Use of any such linked website is at the user's own risk.
        </p>

        <h2>7. Modifications</h2>
        <p>
          RSV Café may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
        </p>

        <h2>8. Governing Law</h2>
        <p>
          These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
        </p>

        <h2>9. Product Information & Pricing</h2>
        <p>
          All product information, descriptions, and pricing on our website are subject to change without notice. We strive to ensure accuracy but do not warrant completeness. Prices are in Indian Rupees (₹) and subject to applicable taxes.
        </p>

        <h2>10. Orders & Reservations</h2>
        <h3>10.1 Order Acceptance</h3>
        <p>
          RSV Café reserves the right to accept or decline any order at our sole discretion. We will confirm receipt of your order via email.
        </p>

        <h3>10.2 Reservation Cancellation</h3>
        <p>
          Reservations can be cancelled up to 24 hours before the booking time without penalty. Cancellations within 24 hours may incur a small fee according to our cancellation policy.
        </p>

        <h3>10.3 Order Changes</h3>
        <p>
          Once an order is placed, changes may not be possible depending on the fulfillment status. Please contact us immediately if you need to modify your order.
        </p>

        <h2>11. Payment Terms</h2>
        <p>
          We accept the following payment methods: Credit/Debit cards, UPI, digital wallets, and cash. Payment must be made at the time of order or reservation confirmation. All transactions are secure and encrypted.
        </p>

        <h2>12. Delivery & Pickup</h2>
        <p>
          Delivery times are estimates only and not guaranteed. RSV Café is not responsible for delays caused by external factors beyond our control. Pickup orders must be collected within the specified timeframe.
        </p>

        <h2>13. Disputes & Complaints</h2>
        <p>
          Please report any issues or complaints within 24 hours of service. We will make every effort to resolve disputes amicably. For complaints, contact us at our email or phone number provided on the website.
        </p>

        <h2>14. Intellectual Property Rights</h2>
        <p>
          All content, including text, graphics, logos, images, and software, on the RSV Café website is the property of RSV Café or its content suppliers and is protected by international copyright laws.
        </p>

        <h2>15. User Responsibilities</h2>
        <p>
          Users are responsible for maintaining the confidentiality of their account information and password. You agree to accept responsibility for all activities that occur under your account and agree to inform us immediately of any unauthorized use.
        </p>

        <h2>16. Allergy Information</h2>
        <p>
          While we provide allergy information, we cannot guarantee that our premises are completely free from allergens. If you have severe allergies, please inform our staff directly.
        </p>

        <h2>17. Contact Us</h2>
        <p>
          If you have any questions about these Terms & Conditions, please contact us:
        </p>
        <ul>
          <li><strong>Email:</strong> info@rsvcafe.com</li>
          <li><strong>Phone:</strong> +91-XXXXX-XXXXX</li>
          <li><strong>Location:</strong> Mandirampadi, Ranni</li>
        </ul>

        <p style={{ marginTop: "40px", paddingTop: "20px", borderTop: "1px solid #ddd" }}>
          <strong>Thank you for using RSV Café. We appreciate your business!</strong>
        </p>
      </TermsContent>
    </TermsContainer>
  );
};

export default Terms;
