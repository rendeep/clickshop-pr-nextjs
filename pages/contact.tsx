import Head from "next/head";
import { Mail, Phone, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Head><title>Contact Us | Click Shop</title><meta name="description" content="Get in touch with the Click Shop team." /></Head>
      <div className="container inner-page contact-page">
        <div className="inner-gradient">
          <h1>We’d love to hear from you.</h1>
          <p>Need a hand with an order or have a question about a product? We’re<br className="desktop-break" /> here to help.</p>
        </div>
        <div className="contact-layout">
          <aside className="contact-info">
            <h2>Contact information</h2>
            <p>Our customer care team is happy to help with product enquiries, orders and anything else you need.</p>
            <div><Mail /><span><small>Email</small>hi@clickshop.com</span></div>
            <div><Phone /><span><small>Phone</small>+91 98470 54321</span></div>
            <div><Clock /><span><small>Support hours</small>Mon–Sat, 9:00 AM–7:00 PM IST</span></div>
            <p className="reply-time">Average reply time: under 2 hours</p>
          </aside>
          <ContactForm />
        </div>
      </div>
    </>
  );
}
