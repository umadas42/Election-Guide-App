import React, { useEffect, useState } from 'react';

/**
 * Resources Page Component
 * Provides voters with essential tools and links for registration, location tracking, and scheduling.
 */
function Resources() {
  /* --- Effects --- */
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  /* --- State --- */
  const [boothNo, setBoothNo] = useState('');
  const [boothLocation, setBoothLocation] = useState(null);

  /* --- Handlers --- */
  /**
   * Simple mock lookup for polling station locations based on booth numbers.
   */
  const handleBoothSearch = (e) => {
    e.preventDefault();
    if (!boothNo.trim()) return;

    // Static mock data for demonstration
    const mockDb = {
      '101': 'Government Higher Secondary School, Room No. 1, Main Street',
      '102': 'Community Center, Block B, Vasant Vihar',
      '205': 'Primary School Building, East Wing, Gandhi Nagar',
      '404': 'Municipal Corporation Office, Ward 12'
    };

    const location = mockDb[boothNo.trim()] || `Public School Building, designated room for Booth ${boothNo.trim()}`;
    setBoothLocation(location);
  };

  return (
    <main className="page-container animate-fade-in-up">
      {/* Header */}
      <div className="page-header">
        <h1 className="page-title text-gradient">Voter Resources</h1>
        <p className="page-subtitle">Everything you need to get ready for Election Day.</p>
      </div>

      <div className="resources-grid">
        {/* Resource 1: Registration Status Check (External Link) */}
        <div className="resource-card step-card">
          <div className="resource-icon" style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
          <h3>Check Registration Status</h3>
          <p>Not sure if you're registered? Verify your name in the electoral roll online in minutes.</p>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Verify Status</a>
        </div>
        
        {/* Resource 2: New Voter Registration (External Link) */}
        <div className="resource-card step-card">
          <div className="resource-icon" style={{ fontSize: '2rem', marginBottom: '1rem' }}>📝</div>
          <h3>Register to Vote</h3>
          <p>New voter? Recently moved? Start your voter registration application (Form 6).</p>
          <a href="https://voters.eci.gov.in" target="_blank" rel="noreferrer" className="btn btn-primary" style={{ display: 'inline-block', marginTop: '1rem', textDecoration: 'none' }}>Register Now</a>
        </div>
        
        {/* Resource 3: Polling Booth Locator (Internal Interactive Tool) */}
        <div className="resource-card step-card">
          <div className="resource-icon" style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
          <h3>Find Polling Place</h3>
          <p style={{ marginBottom: '1rem' }}>Enter your Booth Number (from your Voter Slip) to find your exact polling station.</p>
          
          <form onSubmit={handleBoothSearch} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
            <input 
              type="text" 
              placeholder="e.g., 102" 
              value={boothNo}
              onChange={(e) => setBoothNo(e.target.value)}
              aria-label="Enter Booth Number"
              style={{
                flex: 1,
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                background: 'var(--bg-dark)',
                border: '1px solid var(--card-border)',
                color: 'var(--text-main)',
                fontFamily: 'inherit',
                outline: 'none',
                width: '100%'
              }}
            />
            <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1.2rem', whiteSpace: 'nowrap' }}>Find</button>
          </form>

          {boothLocation && (
            <div style={{ padding: '1rem', background: 'rgba(19, 136, 8, 0.1)', borderRadius: '8px', borderLeft: '4px solid var(--secondary)' }} className="animate-fade-in-up">
              <div style={{ fontWeight: '600', marginBottom: '0.3rem', color: 'var(--secondary)' }}>Polling Location:</div>
              <div style={{ fontSize: '0.95rem', lineHeight: '1.4' }}>{boothLocation}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>Voting Hours: 7:00 AM - 6:00 PM</div>
            </div>
          )}
        </div>

        {/* Resource 4: Election Calendar (Future Schedule) */}
        <div className="resource-card step-card" style={{ gridColumn: '1 / -1' }}>
          <div className="resource-icon" style={{ fontSize: '2rem', marginBottom: '1rem' }}>📅</div>
          <h3>Upcoming Election Calendar (2026)</h3>
          <p style={{ marginBottom: '1.5rem' }}>Keep track of important state assembly elections happening across India this year. Ensure your voter registration is up to date before your state goes to polls.</p>
          
          <div className="calendar-list" style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
            <div style={{ padding: '1rem', background: 'rgba(255, 153, 51, 0.05)', borderRadius: '8px', borderLeft: '4px solid var(--primary)' }}>
              <strong>West Bengal Assembly</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>Expected: April - May 2026</div>
            </div>
            <div style={{ padding: '1rem', background: 'rgba(19, 136, 8, 0.05)', borderRadius: '8px', borderLeft: '4px solid var(--secondary)' }}>
              <strong>Tamil Nadu Assembly</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>Expected: April - May 2026</div>
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-dark)', borderRadius: '8px', borderLeft: '4px solid var(--text-muted)' }}>
              <strong>Kerala Assembly</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>Expected: April - May 2026</div>
            </div>
            <div style={{ padding: '1rem', background: 'var(--bg-dark)', borderRadius: '8px', borderLeft: '4px solid var(--text-muted)' }}>
              <strong>Assam Assembly</strong>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.3rem' }}>Expected: March - April 2026</div>
            </div>
          </div>
          <a href="https://elections24.eci.gov.in/" target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ display: 'inline-block', marginTop: '2rem', textDecoration: 'none' }}>View Official ECI Schedule</a>
        </div>
      </div>
    </main>
  );
}

export default Resources;

