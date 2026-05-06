import PolicyLayout, { PolicySection } from '../../components/PolicyLayout';

export default function ShippingPolicy() {
  return (
    <PolicyLayout
      title="Shipping Policy"
      subtitle="Everything you need to know about how we deliver your luxury."
      updated="January 1, 2024"
    >
      <PolicySection title="Processing Time">
        <p>All TANGANIYAA orders are processed within 1–2 business days of receiving your order confirmation. Orders placed on weekends or public holidays will be processed on the next business day.</p>
      </PolicySection>

      <PolicySection title="Shipping Timelines">
        <p>Standard Delivery (India): 3–7 business days</p>
        <p>Express Delivery (India): 1–3 business days (additional charges apply)</p>
        <p>Same-Day Delivery: Available in select Mumbai pin codes — please WhatsApp us to confirm availability.</p>
        <p>International Shipping: 7–14 business days depending on the destination country.</p>
      </PolicySection>

      <PolicySection title="Shipping Charges">
        <p>Free shipping on all orders above ₹999 within India.</p>
        <p>Standard shipping: ₹60 for orders below ₹999.</p>
        <p>Express shipping: ₹150 flat for all orders within India.</p>
        <p>International shipping rates are calculated at checkout based on destination and order weight.</p>
      </PolicySection>

      <PolicySection title="Order Tracking">
        <p>Once your order has been dispatched, you will receive a shipping confirmation email with your tracking number. You can track your order using this number on the carrier's website.</p>
        <p>For real-time updates, you may also WhatsApp us at +91 99999 99999 with your order number.</p>
      </PolicySection>

      <PolicySection title="Packaging">
        <p>Every TANGANIYAA order is shipped in our signature luxury black packaging with gold accents. All bottles are individually bubble-wrapped and secured to ensure safe delivery. Gift wrapping is available on request at no additional charge.</p>
      </PolicySection>

      <PolicySection title="Delays & Exceptions">
        <p>TANGANIYAA is not responsible for delays caused by courier partners, natural disasters, or events beyond our control. If your order is significantly delayed, please contact us and we will do our best to assist you.</p>
      </PolicySection>

      <PolicySection title="Contact for Shipping Queries">
        <p>Email: hello@tanganiyaa.com</p>
        <p>WhatsApp: +91 99999 99999</p>
        <p>Response time: 4–6 hours on business days</p>
      </PolicySection>
    </PolicyLayout>
  );
}
