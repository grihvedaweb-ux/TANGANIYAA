import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

export default function ReturnPolicy() {
  return (
    <PolicyLayout
      title="Return Policy"
      subtitle="We stand behind the quality of every TANGANIYAA fragrance."
      updated="January 1, 2024"
    >
      <PolicySection title="Our Commitment">
        <p>At TANGANIYAA, every product is inspected and sealed before dispatch. We take great care in ensuring you receive your fragrance in perfect condition.</p>
      </PolicySection>

      <PolicySection title="Return Eligibility">
        <p>Returns are accepted only in the following cases:</p>
        <p>• The product received is damaged or defective</p>
        <p>• An incorrect product was delivered</p>
        <p>• The product was tampered with before delivery</p>
        <p>Due to the intimate and personal nature of fragrance products, we do not accept returns for reasons of personal preference or change of mind.</p>
      </PolicySection>

      <PolicySection title="How to Initiate a Return">
        <p>1. Contact us within 48 hours of receiving your order at hello@tanganiyaa.com or WhatsApp +91 99999 99999.</p>
        <p>2. Provide your order number, a description of the issue, and clear photographs of the product and packaging.</p>
        <p>3. Our team will review your request within 24–48 hours.</p>
        <p>4. If approved, we will arrange a pickup or guide you on returning the product.</p>
      </PolicySection>

      <PolicySection title="Refund Process">
        <p>Approved refunds will be processed within 5–7 business days after we receive and inspect the returned product.</p>
        <p>Refunds will be issued to the original payment method.</p>
        <p>In case of COD orders, refunds will be transferred via bank transfer or UPI.</p>
      </PolicySection>

      <PolicySection title="Replacement Policy">
        <p>If you receive a defective or incorrect product, we offer a free replacement without the need to return the original item in certain cases, subject to our team's assessment.</p>
      </PolicySection>

      <PolicySection title="Non-Returnable Items">
        <p>• Opened or used fragrances</p>
        <p>• Products purchased during sale or special promotions (unless defective)</p>
        <p>• Gift sets once opened</p>
        <p>• Custom or personalized orders</p>
      </PolicySection>
    </PolicyLayout>
  );
}
