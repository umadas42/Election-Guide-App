import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Bell } from 'lucide-react';

/**
 * LiveUpdates Component
 * Renders a grid of ongoing and upcoming elections with status badges.
 */
function LiveUpdates() {
  const updates = [
    { id: 1, title: "West Bengal Assembly Elections", date: "May 2, 2026", status: "Counting in Progress", location: "West Bengal", active: true, color: "var(--saffron)" },
    { id: 2, title: "Tamil Nadu Assembly Elections", date: "April 2026", status: "Results Declared", location: "Tamil Nadu", active: false, color: "var(--green)" },
    { id: 3, title: "Kerala Assembly Elections", date: "April 2026", status: "Results Declared", location: "Kerala", active: false, color: "var(--navy)" },
    { id: 4, title: "Assam Assembly Elections", date: "April 2026", status: "Results Declared", location: "Assam", active: false, color: "var(--primary)" },
    { id: 5, title: "Puducherry Assembly Elections", date: "April 2026", status: "Results Declared", location: "Puducherry", active: false, color: "var(--secondary)" },
    { id: 6, title: "Municipal Corporation Elections", date: "October 2026 (Expected)", status: "Scheduled", location: "Mumbai / Delhi", active: false, color: "var(--text-muted)" }
  ];

  return (
    <section className="live-updates-section scroll-animate">
      <div className="section-header">
        <h2 className="section-title text-gradient">Live Election Updates</h2>
        <p className="section-subtitle">Real-time status of democratic exercises happening right now across India.</p>
      </div>
      <div className="updates-grid">
        {updates.map(update => (
          <div key={update.id} className="update-card step-card" style={{ borderLeft: `6px solid ${update.color}` }}>
            <div className={`update-badge ${update.active ? 'active-badge' : 'inactive-badge'}`}>
              {update.active && <span className="status-dot pulse"></span>}
              {update.status}
            </div>
            <h3>{update.title}</h3>
            <div className="update-meta">
              <span><MapPin size={16} /> {update.location}</span>
              <span><Calendar size={16} /> {update.date}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/**
 * ElectionCalendar Component
 * A visually improved calendar-style view of upcoming elections.
 */
function ElectionCalendar() {
  const upcomingElections = [
    { month: "OCT", year: "2026", event: "Municipal Elections", state: "Maharashtra & Delhi", type: "Local Body" },
    { month: "FEB", year: "2027", event: "Uttar Pradesh Assembly", state: "UP", type: "State Assembly" },
    { month: "FEB", year: "2027", event: "Punjab Assembly", state: "Punjab", type: "State Assembly" },
    { month: "MAR", year: "2027", event: "Uttarakhand Assembly", state: "Uttarakhand", type: "State Assembly" }
  ];

  return (
    <section className="calendar-section scroll-animate">
      <div className="section-header">
        <div className="hero-badge" style={{ margin: '0 auto 1rem' }}>Looking Ahead</div>
        <h2 className="section-title text-gradient-accent">Upcoming Election Calendar</h2>
        <p className="section-subtitle">Plan ahead and stay prepared for your next opportunity to make a difference.</p>
      </div>
      
      <div className="calendar-grid">
        {upcomingElections.map((item, index) => (
          <div key={index} className="calendar-item">
            <div className="calendar-date-box">
              <span className="calendar-month">{item.month}</span>
              <span className="calendar-year">{item.year}</span>
            </div>
            <div className="calendar-info">
              <span className="calendar-type">{item.type}</span>
              <h3 className="calendar-event">{item.event}</h3>
              <p className="calendar-location"><MapPin size={14} /> {item.state}</p>
            </div>
            <div className="calendar-action">
              <Link to="/resources" className="calendar-link">Remind Me <ArrowRight size={14} /></Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Updates() {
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

  return (
    <main className="updates-page">
      <section className="hero small-hero">
        <div className="hero-content">
          <div className="hero-badge animate-fade-in-up">Stay Informed</div>
          <h1 className="hero-title animate-fade-in-up delay-100">
            <span className="text-gradient">Election</span> <br/>
            <span className="text-gradient-accent">Live Updates</span>
          </h1>
          <p className="hero-subtitle animate-fade-in-up delay-200">
            Track ongoing elections, view results, and check the upcoming electoral calendar for your region.
          </p>
        </div>
      </section>

      <div className="container">
        <LiveUpdates />
        <ElectionCalendar />
      </div>

      <section className="cta-section scroll-animate">
        <div className="cta-box">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <Bell size={48} className="text-gradient" />
          </div>
          <h2 className="cta-title">Never Miss an Election</h2>
          <p className="cta-text">
            Subscribe to official notifications from the Election Commission to get alerts about voting dates in your constituency.
          </p>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Visit ECI Portal
          </a>
        </div>
      </section>
    </main>
  );
}

export default Updates;
