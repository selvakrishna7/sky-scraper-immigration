import React from "react";

const TermsAndConditions = () => { const sections = [ { title: "1. About Our Services", content: ( <> <p> Skyscraper Immigration provides visa consultancy, immigration guidance, documentation assistance, and related support services. </p> <p>Our services may include:</p> <ul> <li>Tourist Visa Assistance</li> <li>Student Visa Assistance</li> <li>Work Visa Assistance</li> <li>Business Visa Assistance</li> <li>Visit Visa Assistance</li> <li>Immigration Consultation</li> <li>Visa Documentation Guidance</li> </ul> <p> The availability of services depends on the destination country and applicable immigration requirements. </p> </> ), }, { title: "2. No Guarantee of Visa Approval", content: ( <> <p> Skyscraper Immigration provides consultancy and application assistance only. </p> <p> We do not guarantee visa approval, immigration approval, job placement, admission, or successful entry into any country. </p> <p> All visa and immigration decisions are made solely by the respective embassy, consulate, government, or immigration authority. </p> </> ), }, { title: "3. Customer Responsibilities", content: ( <> <p>Customers are responsible for:</p> <ul> <li>Providing accurate and complete information.</li> <li>Submitting genuine and valid documents.</li> <li>Reviewing application details before submission.</li> <li>Informing us of any changes to their personal information.</li> <li> Following the immigration rules and requirements of the destination country. </li> </ul> <p> We are not responsible for delays or rejection caused by incorrect, incomplete, misleading, or fraudulent information provided by customers. </p> </> ), }, { title: "4. Fees and Payments", content: ( <> <p> Customers must pay the applicable consultancy and service fees as communicated by our company. </p> <p> Government fees, embassy charges, visa application fees, medical examination fees, and other third-party charges may be separate. </p> <p> Any applicable refund or cancellation terms will be communicated to the customer before payment. </p> </> ), }, { title: "5. Processing Time", content: ( <> <p> Visa processing times vary depending on the destination country, embassy, consulate, and immigration authority. </p> <p> We cannot guarantee specific processing timelines and are not responsible for delays caused by external authorities or third-party service providers. </p> </> ), }, { title: "6. Document Verification", content: ( <> <p> Customers must provide genuine and legally valid documents. </p> <p> Skyscraper Immigration reserves the right to refuse assistance if documents appear fraudulent, misleading, or inconsistent with applicable requirements. </p> </> ), }, { title: "7. Third-Party Authorities", content: ( <> <p> Visa applications may involve embassies, consulates, government departments, immigration authorities, educational institutions, employers, and other third-party organizations. </p> <p> We are not responsible for decisions, policies, processing delays, or actions taken by these independent organizations. </p> </> ), }, { title: "8. Website Usage", content: ( <> <p>Users agree not to:</p> <ul> <li>Use this website for illegal purposes.</li> <li>Submit false or misleading information.</li> <li>Attempt unauthorized access to the website.</li> <li>Copy, reproduce, or misuse website content without permission.</li> <li>Disrupt or interfere with website functionality.</li> </ul> </> ), }, { title: "9. Intellectual Property", content: ( <> <p> All website content, including text, graphics, logos, designs, and other materials, belongs to Skyscraper Immigration or its respective owners unless otherwise stated. </p> <p>Unauthorized reproduction or distribution is prohibited.</p> </> ), }, { title: "10. Limitation of Liability", content: ( <> <p> Skyscraper Immigration shall not be liable for visa refusals, immigration decisions, third-party actions, processing delays, or losses arising from circumstances beyond our reasonable control. </p> <p> Nothing in these Terms excludes liability where such exclusion is prohibited by applicable law. </p> </> ), }, { title: "11. Changes to Terms & Conditions", content: ( <> <p> We reserve the right to update or modify these Terms & Conditions at any time. </p> <p> Any changes will be published on this page with an updated revision date. Continued use of our website or services indicates acceptance of the updated terms, to the extent permitted by applicable law. </p> </> ), }, ];

return ( <div style={styles.page}> <div style={styles.container}>

    {/* Page Heading */}
    <div style={styles.header}>
      <h1 style={styles.heading}>Terms & Conditions</h1>
      <div style={styles.headingLine}></div>

      <p style={styles.intro}>
        Welcome to Sky-Scraper-Career Hub. By accessing our website or
        using our services, you agree to comply with the following Terms
        & Conditions. Please read them carefully before proceeding.
      </p>
    </div>

    {/* Terms Sections */}
    {sections.map((section, index) => (
      <section key={index} style={styles.section}>
        <h2 style={styles.sectionHeading}>{section.title}</h2>
        <div style={styles.sectionContent}>
          {section.content}
        </div>
      </section>
    ))}

    {/* Contact Information */}
    <section style={styles.section}>
      <h2 style={styles.sectionHeading}>12. Contact Information</h2>

      <p style={styles.paragraph}>
        For questions or clarification regarding these Terms & Conditions,
        please contact us.
      </p>

      <div style={styles.contactBox}>
        <p style={styles.contactItem}>
          <strong>Company Name:</strong> Skyscraper Immigration
        </p>

        <p style={styles.contactItem}>
          <strong>Website:</strong>{" "}
          <a
            href="https://skyscraperimmigration.com"
            style={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            skyscraperimmigration.com
          </a>
        </p>

        <p style={styles.contactItem}>
          <strong>Email:</strong>{" "}
          <a
            href="mailto:info@skyscraperimmigration.com"
            style={styles.link}
          >
            info@skyscraperimmigration.com
          </a>
        </p>

        <p style={styles.contactItem}>
          <strong>Phone:</strong>{" "}
          <a href="tel:+919344902729" style={styles.link}>
            +91 93449 02729
          </a>
        </p>

        <p style={styles.contactItem}>
          <strong>Address:</strong> 101, Ellaithottam Road, near brand
          clothing, Peelamedu, Coimbatore, Tamilnadu 641 004
        </p>
      </div>
    </section>

    {/* Footer Note */}
    <div style={styles.footer}>
      <p style={styles.footerText}>
        By using our website and services, you acknowledge that you
        have read and understood these Terms & Conditions.
      </p>
    </div>

  </div>
</div>


); };

const styles = { page: { width: "100%", minHeight: "100vh", backgroundColor: "#f5f7fa", padding: "60px 20px", boxSizing: "border-box", },

container: { maxWidth: "1100px", margin: "0 auto", backgroundColor: "#ffffff", padding: "45px", borderRadius: "12px", boxShadow: "0 4px 25px rgba(0,0,0,0.05)", boxSizing: "border-box", },

header: { textAlign: "center", marginBottom: "40px", },

heading: { fontSize: "36px", fontWeight: "700", color: "#142c52", marginBottom: "15px", },

headingLine: { width: "70px", height: "4px", backgroundColor: "#e5a323", margin: "0 auto 20px", borderRadius: "5px", },

intro: { fontSize: "16px", lineHeight: "1.8", color: "#555", },

section: { marginBottom: "30px", },

sectionHeading: { fontSize: "21px", fontWeight: "600", color: "#142c52", borderLeft: "4px solid #e5a323", paddingLeft: "12px", marginBottom: "15px", },

sectionContent: { fontSize: "15px", lineHeight: "1.8", color: "#555", },

paragraph: { fontSize: "15px", lineHeight: "1.8", color: "#555", },

contactBox: { backgroundColor: "#f5f7fa", padding: "22px", borderRadius: "8px", marginTop: "15px", },

contactItem: { fontSize: "15px", lineHeight: "1.8", color: "#444", margin: "0 0 10px", wordBreak: "break-word", },

link: { color: "#142c52", textDecoration: "none", fontWeight: "500", },

footer: { backgroundColor: "#142c52", padding: "22px", borderRadius: "8px", textAlign: "center", marginTop: "35px", },

footerText: { color: "#ffffff", fontSize: "15px", lineHeight: "1.7", margin: 0, }, };

export default TermsAndConditions;