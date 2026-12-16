import React from "react";
import "./Legal.css";

function Legal() {
  return (
    <div className="legal-page">

      <div className="legal-header">
        <h1>Legal Information</h1>
        <p>Privacy Policy & Terms and Conditions</p>
      </div>

      <div className="legal-container">

        {/* PRIVACY POLICY */}
        <section id="privacy" className="legal-card">

          <h2>Privacy Policy</h2>

          <p>
            Welcome to Skyscraper Career Hub. We respect your privacy
            and are committed to protecting your personal information.
            This Privacy Policy explains how we collect, use, store,
            and protect your information when you visit our website
            or use our services.
          </p>

          <h3>1. Information We Collect</h3>
          <p>We may collect the following personal information:</p>

          <ul>
            <li>Full Name</li>
            <li>Email Address</li>
            <li>Phone Number</li>
            <li>Residential Address</li>
            <li>Passport Details</li>
            <li>Educational and Professional Information</li>
            <li>Employment and Financial Details, where required</li>
            <li>Documents voluntarily submitted by you</li>
          </ul>

          <h3>2. How We Use Your Information</h3>
          <ul>
            <li>To provide visa consultancy and immigration assistance.</li>
            <li>To understand your travel and immigration requirements.</li>
            <li>To assist with visa application documentation.</li>
            <li>To communicate application updates.</li>
            <li>To respond to enquiries and customer support requests.</li>
            <li>To improve our website and services.</li>
            <li>To comply with applicable legal requirements.</li>
          </ul>

          <h3>3. Information Sharing</h3>
          <p>We do not sell or rent your personal information.</p>
          <ul>
            <li>Embassies and Consulates.</li>
            <li>Government and immigration authorities.</li>
            <li>Authorized service providers.</li>
            <li>Other parties where required by law.</li>
          </ul>

          <h3>4. Data Security</h3>
          <p>
            We take reasonable technical and organizational measures
            to protect your personal information against unauthorized
            access, loss, misuse, alteration, or disclosure.
          </p>

          <h3>5. Cookies and Website Usage</h3>
          <p>
            Our website may use cookies and similar technologies to
            improve user experience and analyze website performance.
          </p>

          <h3>6. Third-Party Links</h3>
          <p>
            Our website may contain links to third-party websites.
            We are not responsible for their privacy practices or security.
          </p>

          <h3>7. Data Retention</h3>
          <p>
            We retain personal information only for as long as necessary
            to provide services and comply with applicable legal obligations.
          </p>

          <h3>8. Your Privacy Rights</h3>
          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of your personal information.</li>
            <li>Withdraw consent where applicable.</li>
            <li>Raise questions about how your information is handled.</li>
          </ul>

          <h3>9. Children's Privacy</h3>
          <p>
            We do not knowingly collect children's personal information
            without appropriate parental or guardian consent where required.
          </p>

          <h3>10. Changes to This Privacy Policy</h3>
          <p>
            We may update this Privacy Policy from time to time.
            Updates will be published on this page.
          </p>

          <h3>11. Contact Us</h3>

          <ContactDetails />

        </section>

        {/* TERMS AND CONDITIONS */}
        <section id="terms" className="legal-card">

          <h2>Terms & Conditions</h2>

          <p>
            Welcome to Skyscraper Career Hub. By accessing our website
            or using our services, you agree to comply with these
            Terms & Conditions.
          </p>

          <h3>1. About Our Services</h3>
          <p>
            Skyscraper Immigration provides visa consultancy,
            immigration guidance, documentation assistance,
            and related support services.
          </p>

          <ul>
            <li>Tourist Visa Assistance</li>
            <li>Student Visa Assistance</li>
            <li>Work Visa Assistance</li>
            <li>Business Visa Assistance</li>
            <li>Visit Visa Assistance</li>
            <li>Immigration Consultation</li>
            <li>Visa Documentation Guidance</li>
          </ul>

          <h3>2. No Guarantee of Visa Approval</h3>
          <p>
            We provide consultancy and application assistance only.
            We do not guarantee visa approval, immigration approval,
            job placement, admission, or successful entry into any country.
            All decisions are made by the relevant authorities.
          </p>

          <h3>3. Customer Responsibilities</h3>
          <ul>
            <li>Providing accurate and complete information.</li>
            <li>Submitting genuine and valid documents.</li>
            <li>Reviewing application details before submission.</li>
            <li>Informing us of changes to personal information.</li>
            <li>Following destination-country immigration requirements.</li>
          </ul>

          <h3>4. Fees and Payments</h3>
          <p>
            Customers must pay applicable consultancy and service fees.
            Government fees, embassy charges, medical examination fees,
            and other third-party charges may be separate.
            Applicable refund and cancellation terms will be communicated
            before payment.
          </p>

          <h3>5. Processing Time</h3>
          <p>
            Visa processing times vary depending on the destination country
            and relevant authorities. We cannot guarantee specific timelines.
          </p>

          <h3>6. Document Verification</h3>
          <p>
            Customers must provide genuine and legally valid documents.
            We reserve the right to refuse assistance if documents appear
            fraudulent or misleading.
          </p>

          <h3>7. Third-Party Authorities</h3>
          <p>
            We are not responsible for decisions, policies, processing
            delays, or actions taken by independent third-party authorities.
          </p>

          <h3>8. Website Usage</h3>
          <ul>
            <li>Do not use this website for illegal purposes.</li>
            <li>Do not submit false or misleading information.</li>
            <li>Do not attempt unauthorized website access.</li>
            <li>Do not misuse website content.</li>
            <li>Do not interfere with website functionality.</li>
          </ul>

          <h3>9. Intellectual Property</h3>
          <p>
            Website content, graphics, logos, designs, and other materials
            belong to Skyscraper Immigration or their respective owners.
            Unauthorized reproduction is prohibited.
          </p>

          <h3>10. Limitation of Liability</h3>
          <p>
            We shall not be liable for visa refusals, immigration decisions,
            third-party actions, processing delays, or losses beyond our
            reasonable control. Nothing in these Terms excludes liability
            where prohibited by applicable law.
          </p>

          <h3>11. Changes to Terms & Conditions</h3>
          <p>
            We reserve the right to update these Terms & Conditions.
            Changes will be published on this page.
          </p>

          <h3>12. Contact Information</h3>

          <ContactDetails />

        </section>

      </div>
    </div>
  );
}

function ContactDetails() {
  return (
    <div className="legal-contact">
      <p><strong>Company:</strong> Skyscraper Immigration</p>
      <p><strong>Website:</strong> skyscraperimmigration.com</p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:info@skyscraperimmigration.com">
          info@skyscraperimmigration.com
        </a>
      </p>
      <p>
        <strong>Phone:</strong>{" "}
        <a href="tel:+919344902729">+91 93449 02729</a>
      </p>
      <p>
        <strong>Address:</strong> 101, Ellaithottam Road, Near Brand
        Clothing, Ramasamy Layout, Peelamedu, Coimbatore,
        Tamil Nadu 641004.
      </p>
    </div>
  );
}

export default Legal;