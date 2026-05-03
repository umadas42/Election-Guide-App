import React from 'react';
import { Mail, Globe, Twitter, Github } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>ElectionGuide</h3>
            <p style={{ maxWidth: '300px', fontSize: '0.9rem' }}>Empowering the world's largest democracy through digital education and civic awareness.</p>
          </div>

          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'var(--transition)' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}><Twitter size={20} /></a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'var(--transition)' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}><Github size={20} /></a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'var(--transition)' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}><Mail size={20} /></a>
            <a href="#" style={{ color: 'var(--text-muted)', transition: 'var(--transition)' }} onMouseOver={e => e.target.style.color = 'var(--primary)'} onMouseOut={e => e.target.style.color = 'var(--text-muted)'}><Globe size={20} /></a>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', fontSize: '0.85rem' }}>
          <p>© 2026 ElectionGuide India. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;