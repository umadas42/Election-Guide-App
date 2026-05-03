import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, Vote, BarChart, ArrowRight, CheckCircle, MapPin, Calendar, Bell, X } from 'lucide-react';


/**
 * EligibilityChecker Component
 * A multi-step interactive form to help users determine if they are eligible to vote in India.
 */
function EligibilityChecker() {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    citizen: null,
    age: null,
    resident: null,
  });

  const handleAnswer = (question, value) => {
    setAnswers(prev => ({ ...prev, [question]: value }));
    setStep(prev => prev + 1);
  };

  const getResult = () => {
    if (answers.citizen === null || answers.age === null || answers.resident === null) return null;
    
    const isOfAge = answers.age !== 'under_18';
    const isResident = answers.resident !== 'not_resident';

    if (answers.citizen && isOfAge && isResident) {
      return { eligible: true, text: "Great news! You are eligible to vote. Make sure your name is registered on the electoral roll." };
    }
    
    let reason = "Currently, you do not meet all the eligibility criteria.";
    if (!answers.citizen) reason = "You must be an Indian citizen to vote in India.";
    else if (!isOfAge) reason = "You must be 18 years or older to vote.";
    else if (!isResident) reason = "You must be a resident of India or an eligible NRI.";

    return { eligible: false, text: reason };
  };

  const result = getResult();

  return (
    <section className="eligibility-section scroll-animate">
      <div className="eligibility-container">
        <div className="eligibility-info">
          <div className="hero-badge" style={{ margin: '0 0 1rem 0' }}>Interactive Check</div>
          <h2 className="section-title" style={{ textAlign: 'left' }}>Are You Eligible <br/> <span style={{ color: 'var(--primary)' }}>to Vote?</span></h2>
          <p className="section-subtitle" style={{ textAlign: 'left', marginLeft: 0, marginBottom: '2.5rem' }}>
            Take this quick 3-step check to see if you meet the official Election Commission of India requirements.
          </p>
          <div className="eligibility-features" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--primary-glow)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--primary)' }}>
                <CheckCircle size={20} style={{ margin: 'auto' }} />
              </div>
              <span style={{ fontWeight: 500 }}>Takes less than 30 seconds</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--secondary-glow)', display: 'flex', alignItems: 'center', justifyCenter: 'center', color: 'var(--secondary)' }}>
                <CheckCircle size={20} style={{ margin: 'auto' }} />
              </div>
              <span style={{ fontWeight: 500 }}>Official ECI Guidelines</span>
            </div>
          </div>
        </div>
        
        <div className="checker-card step-card">
          {/* Progress Bar */}
          <div className="checker-progress">
            <div 
              className="progress-fill" 
              style={{ width: `${(step / 4) * 100}%` }}
            ></div>
          </div>

          {step === 1 && (
            <div className="question-step animate-fade-in-up">
              <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase' }}>Step 1 of 3</span>
              <h3 style={{ margin: '0.5rem 0 2rem 0' }}>Are you a citizen of India?</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn btn-primary" onClick={() => handleAnswer('citizen', true)} style={{ flex: 1 }}>Yes, I am</button>
                <button className="btn btn-secondary" onClick={() => handleAnswer('citizen', false)} style={{ flex: 1 }}>No</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="question-step animate-fade-in-up">
              <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase' }}>Step 2 of 3</span>
              <h3 style={{ margin: '0.5rem 0 2rem 0' }}>What is your current age?</h3>
              <select 
                className="select-input" 
                onChange={(e) => handleAnswer('age', e.target.value)}
                autoFocus
              >
                <option value="" disabled selected>Select your age group</option>
                <option value="under_18">Under 18 years</option>
                <option value="18_above">18 years or above</option>
              </select>
            </div>
          )}

          {step === 3 && (
            <div className="question-step animate-fade-in-up">
              <span style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem', textTransform: 'uppercase' }}>Step 3 of 3</span>
              <h3 style={{ margin: '0.5rem 0 2rem 0' }}>Select your residence:</h3>
              <select 
                className="select-input" 
                onChange={(e) => handleAnswer('resident', e.target.value)}
                autoFocus
              >
                <option value="" disabled selected>Select residence status</option>
                <option value="resident">Resident of India</option>
                <option value="nri">Overseas / NRI</option>
                <option value="not_resident">Not a resident</option>
              </select>
            </div>
          )}

          {step > 3 && result && (
            <div className="result-display animate-fade-in-up" style={{ textAlign: 'center' }}>
              <div className={`result-icon-wrapper ${result.eligible ? 'success' : 'failure'}`}>
                {result.eligible ? <CheckCircle size={40} /> : <X size={40} />}
              </div>
              <h3 className="result-title">{result.eligible ? "You're all set!" : "Wait a moment..."}</h3>
              <p className="result-text">{result.text}</p>
              <div className="result-actions">
                <button className="btn btn-secondary" onClick={() => setStep(1)}>Restart Check</button>
                {result.eligible && (
                  <Link to="/resources" className="btn btn-primary">Next Steps</Link>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Main Home Page Component
 * Displays Hero, Live Updates, Eligibility Checker, and the Process Overview.
 */
function Home() {
  /* --- Scroll Intersection Observer --- */
  // Used to trigger "fade-in-up" animations when sections enter the viewport
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  /* --- Data for Process Steps --- */
  const steps = [
    {
      icon: <FileText size={32} />,
      title: "Get Registered",
      desc: "Check if you are on the electoral roll. If not, register online in minutes.",
      delay: "delay-100"
    },
    {
      icon: <Search size={32} />,
      title: "Meet Candidates",
      desc: "Study candidate records, assets, and promises to make a smart choice.",
      delay: "delay-200"
    },
    {
      icon: <Vote size={32} />,
      title: "Cast Your Vote",
      desc: "Visit your local booth on polling day and use the EVM to pick your leader.",
      delay: "delay-300"
    },
    {
      icon: <BarChart size={32} />,
      title: "See Results",
      desc: "Votes are counted and the winning party forms the new government.",
      delay: "delay-400"
    }
  ];

  return (
    <main>
      {/* Hero Section: Main value proposition and introduction */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">
            🌟 Simple. Accurate. Non-Partisan.
          </div>
          <h1 className="hero-title animate-fade-in-up delay-100">
            <span className="text-gradient">Democracy in</span> <br/>
            <span className="text-gradient-accent">Action</span>
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-200">
            Everything you need to know about Indian elections in one place. 
            Learn how to vote and make your voice heard.
          </p>
          <div className="hero-actions animate-fade-in-up delay-300">
            <Link to="/process" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none' }}>
              How it Works <ArrowRight size={18} />
            </Link>
            <Link to="/resources" className="btn btn-secondary" style={{ display: 'inline-block', textDecoration: 'none' }}>Voter Resources</Link>
          </div>
        </div>
      </section>


      {/* Interactive Voter Eligibility Tool */}
      <EligibilityChecker />

      {/* High-level Process Overview Section */}
      <section className="process-section">
        <div className="section-header scroll-animate">
          <h2 className="section-title text-gradient">The 4 Simple Steps</h2>
          <p className="section-subtitle">A quick overview of the journey from registration to results day.</p>
        </div>
        
        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className={`step-card scroll-animate ${step.delay}`}>
              <div className="step-icon-wrapper">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Call to Action (CTA) */}
      <section className="cta-section scroll-animate">
        <div className="cta-box">
          <h2 className="cta-title">Ready to Vote?</h2>
          <p className="cta-text">
            Your vote is your power. Make sure you're registered and ready for the next election.
          </p>
          <Link to="/resources" className="btn btn-primary" style={{ display: 'inline-block', position: 'relative', zIndex: 1, textDecoration: 'none' }}>
            Find Your Polling Place
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Home;

