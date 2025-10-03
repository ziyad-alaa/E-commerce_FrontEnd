import { Component } from '@angular/core';

@Component({
  selector: 'app-faq', // Or whatever your component's selector is
  standalone:false,
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.css']
})
export class FaqComponent {

  // Variable to track the currently open accordion item.
  // We'll set it to 1 initially so the first item is open by default.
  activeAccordionIndex: number | null = 0;

  // Your FAQ data as an array of objects
 faqs = [
  {
    question: 'How can I place an order?',
    answer: `
      <p>To place an order:</p>
      <ul>
        <li>Browse our products and add items to your cart.</li>
        <li>Go to the cart and click "Checkout".</li>
        <li>Enter your shipping details and choose a payment method.</li>
        <li>Confirm your order and you will receive a confirmation email.</li>
      </ul>
    `
  },
  {
    question: 'What payment methods do you accept?',
    answer: `
      <p>We accept a variety of secure payment options including:</p>
      <ul>
        <li>Credit and debit cards (Visa, MasterCard)</li>
        <li>PayPal</li>
        <li>Cash on delivery (in selected regions)</li>
      </ul>
    `
  },
  {
    question: 'How long does shipping take?',
    answer: `
      <p>Shipping times vary depending on your location:</p>
      <ul>
        <li>Local deliveries: 2-4 business days</li>
        <li>International deliveries: 7-14 business days</li>
        <li>Express shipping options are available at checkout.</li>
      </ul>
    `
  },
  {
    question: 'Can I return a product?',
    answer: `
      <p>Yes, we have a hassle-free return policy:</p>
      <ul>
        <li>Returns accepted within 14 days of delivery.</li>
        <li>Items must be unused and in original packaging.</li>
        <li>Refunds will be issued once the product is inspected.</li>
      </ul>
    `
  },
  {
    question: 'How can I contact customer support?',
    answer: `
      <p>Our support team is available 24/7 via:</p>
      <ul>
        <li>Live chat on our website</li>
        <li>Email: support@yourshop.com</li>
        <li>Phone: +1 (234) 567-890</li>
      </ul>
    `
  }
];

  constructor() { }

  // Function to toggle the accordion
  toggleAccordion(index: number): void {
    if (this.activeAccordionIndex === index) {
      // If the clicked item is already open, close it
      this.activeAccordionIndex = null;
    } else {
      // Otherwise, open the clicked item
      this.activeAccordionIndex = index;
    }
  }
}
