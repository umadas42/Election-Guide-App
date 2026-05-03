import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

/**
 * FAQ Data: Common questions and answers about Indian elections.
 */
const faqs = [
  {
    q: "Who can vote?",
    a: "Any Indian citizen aged 18 or older can vote, provided they are registered on the electoral roll."
  },
  {
    q: "What ID do I need?",
    a: "Bring your Voter ID (EPIC) or another official photo ID like Aadhaar, PAN card, or Driving License."
  },
  {
    q: "Can I vote by post?",
    a: "Only if you are on official election duty, a service voter, or a senior citizen (85+) / person with disability. Everyone else must vote in person."
  },
  {
    q: "How is the PM chosen?",
    a: "You elect Members of Parliament (MPs). The party with the most MPs picks the Prime Minister."
  }
];

/**
 * FAQ Page Component
 * Features an interactive accordion to display common electoral information.
 */
function FAQ() {
  /* --- State --- */
  // Tracks which FAQ item is currently expanded
  const [openIndex, setOpenIndex] = useState(null);

  /* --- Effects --- */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* --- Handlers --- */
  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <main className="page-container animate-fade-in-up">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title text-gradient">Frequently Asked Questions</h1>
        <p className="page-subtitle">Get quick answers to common questions about voting and the election process.</p>
      </div>

      {/* FAQ Accordion List */}
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item step-card ${openIndex === index ? 'open' : ''}`}
            onClick={() => toggleFaq(index)}
            style={{ cursor: 'pointer', marginBottom: '1rem', padding: '1.5rem' }}
          >
            {/* Question Bar */}
            <div className="faq-question" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{faq.q}</h3>
              <div style={{ color: 'var(--primary)' }}>
                {openIndex === index ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
              </div>
            </div>
            {/* Expandable Answer Area */}
            {openIndex === index && (
              <div className="faq-answer animate-fade-in-up" style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
                <p>{faq.a}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}

export default FAQ;

