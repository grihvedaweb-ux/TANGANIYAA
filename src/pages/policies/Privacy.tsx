import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

export default function PrivacyPolicy() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      subtitle="Your privacy is as precious to us as the rarest of our oils."
      updated="January 1, 2024"
    >
      <PolicySection title="Information We Collect">
        <p>When you visit our website or place an order, we may collect: your name, email address, phone number, shipping address, and payment information (processed securely through our payment partners).</p>
        <p>We also collect non-personal browsing data such as device type, pages visited, and time on site for analytics purposes.</p>
      </PolicySection>

      <PolicySection title="How We Use Your Information">
        <p>• To process and fulfill your orders</p>
        <p>• To send order confirmations and shipping updates</p>
        <p>• To respond to customer service inquiries</p>
        <p>• To send promotional communications (only if you have opted in)</p>
        <p>• To improve our website and product offerings</p>
      </PolicySection>

      <PolicySection title="Data Sharing">
        <p>We do not sell, trade, or rent your personal information to third parties. We may share your data only with:</p>
        <p>• Our logistics partners solely for the purpose of order delivery</p>
        <p>• Payment gateways for processing transactions</p>
        <p>• Law enforcement or regulatory bodies if required by law</p>
      </PolicySection>

      <PolicySection title="Data Security">
        <p>We implement industry-standard security measures to protect your personal data. All payment transactions are encrypted using SSL technology. However, no method of electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
      </PolicySection>

      <PolicySection title="Cookies">
        <p>Our website uses cookies to enhance your browsing experience, remember your preferences, and analyze site traffic. You can control cookie settings through your browser. Note that disabling cookies may affect certain website functionalities.</p>
      </PolicySection>

      <PolicySection title="Your Rights">
        <p>You have the right to access, correct, or delete your personal data held by us. To exercise these rights, contact us at hello@tanganiyaa.com. We will respond within 7 business days.</p>
      </PolicySection>

      <PolicySection title="Changes to This Policy">
        <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.</p>
      </PolicySection>

      <PolicySection title="Contact">
        <p>Email: hello@tanganiyaa.com | Phone: +91 99999 99999</p>
      </PolicySection>
    </PolicyLayout>
  );
}
