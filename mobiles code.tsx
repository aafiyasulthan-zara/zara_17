import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type MouseEvent } from "react";

import { CLOSE_HOUR, FADE_START, OPEN_HOUR, isShopOpen } from "@/lib/shop";

const DESCRIPTION =
  "QuickFix Mobiles repairs your phone the same day. See our services and prices, and visit us any day from 10 AM to 8 PM.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "QuickFix Mobiles — Your phone, fixed the same day" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "QuickFix Mobiles — Your phone, fixed the same day" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const MENU = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "hours", label: "Hours" },
  { id: "faqs", label: "FAQs" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  { emoji: "📱", name: "Screen replacement", price: "Rs. 1500" },
  { emoji: "🔋", name: "Battery change", price: "Rs. 800" },
  { emoji: "🔌", name: "Charging port repair", price: "Rs. 500" },
  { emoji: "⚙️", name: "Software update", price: "Rs. 300" },
];

const FAQS = [
  {
    question: "How long does a repair take?",
    answer: "Your phone is fixed the same day.",
  },
  {
    question: "When is the shop open?",
    answer: "We are open every day, from 10 AM to 8 PM.",
  },
  {
    question: "How much does a screen replacement cost?",
    answer: "Screen replacement costs Rs. 1500.",
  },
];

function formatHour(hour: number) {
  const h = hour % 12 === 0 ? 12 : hour % 12;
  return `${h} ${hour < 12 ? "AM" : "PM"}`;
}

function Index() {
  // The button that was clicked last stays highlighted.
  const [clicked, setClicked] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  // Show "Open now" or "Closed" based on the visitor's current time.
  useEffect(() => {
    const update = () => setIsOpen(isShopOpen(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  // Sections fade in and move up when they scroll into view.
  useEffect(() => {
    const sections = document.querySelectorAll(".qf-fade");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: FADE_START },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (buttonId: string, sectionId: string) => (event: MouseEvent) => {
    event.preventDefault();
    setClicked(buttonId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const highlight = (buttonId: string) => (clicked === buttonId ? " is-clicked" : "");

  return (
    <div className="qf-page">
      {/* HEADER SECTION */}
      <header className="qf-header">
        <div className="qf-container qf-header-inner">
          <div className="qf-brand">📱 QuickFix Mobiles</div>
          <nav className="qf-nav" aria-label="Main menu">
            {MENU.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`qf-nav-link${highlight(`nav-${item.id}`)}`}
                onClick={scrollTo(`nav-${item.id}`, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="qf-hero qf-fade">
          <div className="qf-container">
            <div className="qf-hero-emoji" aria-hidden="true">
              🛠️
            </div>
            <h1>Your phone, fixed the same day</h1>
            <p>Friendly mobile repairs for students and families nearby.</p>
            <a
              href="#services"
              className={`qf-button${highlight("hero")}`}
              onClick={scrollTo("hero", "services")}
            >
              See Our Services
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="qf-section qf-fade">
          <div className="qf-container">
            <h2>👋 About Us</h2>
            <p>
              QuickFix Mobiles is a mobile repair shop for students and families nearby. Bring your
              phone in and we fix it the same day.
            </p>
            <p>Add details here</p>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="qf-section qf-fade">
          <div className="qf-container">
            <h2>🧰 Our Services</h2>
            <div className="qf-cards">
              {SERVICES.map((service) => (
                <article key={service.name} className="qf-card">
                  <div className="qf-card-emoji" aria-hidden="true">
                    {service.emoji}
                  </div>
                  <h3>{service.name}</h3>
                  <p className="qf-price">{service.price}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OPENING HOURS SECTION */}
        <section id="hours" className="qf-section qf-fade">
          <div className="qf-container">
            <h2>🕙 Opening Hours</h2>
            <p>
              Open every day, {formatHour(OPEN_HOUR)} to {formatHour(CLOSE_HOUR)}.
            </p>
            {isOpen !== null && (
              <p className={`qf-status ${isOpen ? "is-open" : "is-closed"}`} role="status">
                {isOpen ? "🟢 Open now" : "🔴 Closed"}
              </p>
            )}
          </div>
        </section>

        {/* FAQS SECTION */}
        <section id="faqs" className="qf-section qf-fade">
          <div className="qf-container">
            <h2>❓ FAQs</h2>
            <div className="qf-faq">
              {FAQS.map((faq, index) => {
                const expanded = openFaq === index;
                return (
                  <div key={faq.question} className="qf-faq-item">
                    <button
                      type="button"
                      className={`qf-faq-button${highlight(`faq-${index}`)}`}
                      aria-expanded={expanded}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => {
                        setClicked(`faq-${index}`);
                        setOpenFaq(expanded ? null : index);
                      }}
                    >
                      <span>{faq.question}</span>
                      <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </button>
                    {expanded && (
                      <p id={`faq-answer-${index}`} className="qf-faq-answer">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="qf-section qf-fade">
          <div className="qf-container">
            <h2>📍 Contact</h2>
            <p>📍 Address: Add details here</p>
            <p>📞 Phone: Add details here</p>
            <p>
              🕙 Visit us any day, {formatHour(OPEN_HOUR)} to {formatHour(CLOSE_HOUR)}.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER SECTION */}
      <footer className="qf-footer">
        <div className="qf-container">QuickFix Mobiles · Open every day, 10 AM to 8 PM</div>
      </footer>
    </div>
  );
}
