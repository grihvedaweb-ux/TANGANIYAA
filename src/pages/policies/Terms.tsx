import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

export default function Terms() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      subtitle="Please read these terms carefully before using our website or placing an order."
      updated="January 1, 2024"
    >
      <PolicySection title="Acceptance of Terms">
        <p>By accessing or using the TANGANIYAA website, placing an order, or engaging with our services, you agree to be bound by these Terms and Conditions. If you do not agree, please refrain from using our services.</p>
      </PolicySection>

      <PolicySection title="Products & Pricing">
        <p>All product descriptions, images, and prices are displayed as accurately as possible. We reserve the right to modify prices at any time without prior notice. Prices are inclusive of applicable taxes unless stated otherwise.</p>
        <p>TANGANIYAA reserves the right to limit quantities of any products sold.</p>
      </PolicySection>

      <PolicySection title="Orders & Payment">
        <p>All orders are subject to availability and confirmation of the order price. We accept major credit/debit cards, UPI, net banking, and Cash on Delivery (select pin codes only).</p>
        <p>TANGANIYAA reserves the right to refuse or cancel orders at our discretion, including but not limited to suspected fraud or incorrect pricing.</p>
      </PolicySection>

      <PolicySection title="Intellectual Property">
        <p>All content on the TANGANIYAA website — including text, images, logos, and product names — is the intellectual property of TANGANIYAA and is protected under applicable copyright laws. Unauthorized use, reproduction, or distribution is strictly prohibited.</p>
      </PolicySection>

      <PolicySection title="Limitation of Liability">
        <p>TANGANIYAA shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our products or services. Our liability is limited to the purchase price of the product in question.</p>
      </PolicySection>

      <PolicySection title="Governing Law">
        <p>These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts located in Mumbai, Maharashtra.</p>
      </PolicySection>

      <PolicySection title="Amendments">
        <p>TANGANIYAA reserves the right to modify these Terms and Conditions at any time. Continued use of our website after any changes constitutes your acceptance of the new terms.</p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>For any questions regarding these Terms, contact us at hello@tanganiyaa.com or +91 99999 99999.</p>
      </PolicySection>
    </PolicyLayout>
  );
}
