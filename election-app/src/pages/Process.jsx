import React, { useEffect } from 'react';

/**
 * Process Page Component
 * Provides a detailed, chronological timeline of the Indian election lifecycle.
 */
function Process() {
  /* --- Effects --- */
  // Ensure the page starts at the top when navigated to
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="page-container animate-fade-in-up">
      {/* Page Header */}
      <div className="page-header">
        <h1 className="page-title text-gradient">The Election Process</h1>
        <p className="page-subtitle">A deep dive into how elections function at local, state, and national levels in India.</p>
      </div>

      {/* Timeline Section: Steps through the electoral cycle */}
      <div className="timeline-container">
        {/* Step 1: Registration */}
        <div className="timeline-item">
          <div className="timeline-dot">1</div>
          <div className="timeline-content step-card">
            <h3>Get Registered</h3>
            <p>Ensure your name is on the <strong>Electoral Roll</strong>. If you are 18+ and an Indian citizen, apply via the <strong>Voter Helpline App</strong> using Form 6.</p>
            <div className="step-tip">💡 Tip: You can check your status at voters.eci.gov.in</div>
          </div>
        </div>

        {/* Step 2: Nominations */}
        <div className="timeline-item">
          <div className="timeline-dot">2</div>
          <div className="timeline-content step-card">
            <h3>Candidates File</h3>
            <p>Political parties choose their candidates. Candidates must share their assets and criminal record (if any) with the <strong>Returning Officer</strong>.</p>
            <div className="step-tip">🔍 Tip: Read "Know Your Candidate" reports online.</div>
          </div>
        </div>

        {/* Step 3: Campaigning */}
        <div className="timeline-item">
          <div className="timeline-dot">3</div>
          <div className="timeline-content step-card">
            <h3>The Campaign</h3>
            <p>Parties share their "Manifestos" (promises). Campaigning stops <strong>48 hours</strong> before voting starts—this is the "Silence Period."</p>
            <div className="step-tip">📜 Tip: Manifestos help you compare party visions.</div>
          </div>
        </div>

        {/* Step 4: Polling Day */}
        <div className="timeline-item">
          <div className="timeline-dot">4</div>
          <div className="timeline-content step-card">
            <h3>Cast Your Vote</h3>
            <p>Go to your local polling booth. Use the <strong>EVM (Electronic Voting Machine)</strong> to pick your candidate. Check the VVPAT slip to confirm.</p>
            <div className="step-tip">🆔 Tip: Remember to carry your Voter ID or Aadhaar.</div>
          </div>
        </div>

        {/* Step 5: Results */}
        <div className="timeline-item">
          <div className="timeline-dot">5</div>
          <div className="timeline-content step-card">
            <h3>Counting & Winning</h3>
            <p>Votes are counted on results day. The party with the most seats (majority) is invited to form the <strong>new government</strong>.</p>
            <div className="step-tip">🏆 Tip: Every single vote counts toward the final tally!</div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Process;

