import React from 'react';
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  Globe2,
  LayoutDashboard,
  Server,
  Sparkles,
} from 'lucide-react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const services = [
  { name: 'WordPress', href: 'http://localhost:8081', port: '8081', icon: Globe2 },
  { name: 'Umbraco', href: 'http://localhost:8082', port: '8082', icon: Boxes },
  { name: 'Magento', href: 'http://localhost:8083', port: '8083', icon: Server },
];

const highlights = [
  'Docker-first local development',
  'React, CMS, commerce, and .NET in one stack',
  'Fast Vite refresh for frontend experiments',
];

function App() {
  return (
    <main>
      <nav className="nav">
        <a className="brand" href="/">
          <LayoutDashboard size={22} aria-hidden="true" />
          IE Training
        </a>
        <div className="nav-links" aria-label="Primary">
          <a href="#stack">Stack</a>
          <a href="#features">Features</a>
          <a href="http://localhost:8083">Magento</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Local training workspace</p>
          <h1>Build, test, and compare modern web platforms locally.</h1>
          <p className="lede">
            A clean React landing page for your Docker training stack, with
            quick access to the apps already running on this machine.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#stack">
              Explore stack
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href="http://localhost:5000">
              Open .NET app
            </a>
          </div>
        </div>

        <div className="hero-panel" aria-label="Workspace summary">
          <div className="panel-header">
            <span>React container</span>
            <strong>Live</strong>
          </div>
          <div className="metric-row">
            <div>
              <span>Frontend</span>
              <strong>Vite</strong>
            </div>
            <div>
              <span>Port</span>
              <strong>3000</strong>
            </div>
          </div>
          <ul className="check-list">
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="stack">
        <div className="section-heading">
          <p className="eyebrow">Connected services</p>
          <h2>Your local stack at a glance</h2>
        </div>
        <div className="service-grid" aria-label="Local services">
          {services.map(({ name, href, port, icon: Icon }) => (
            <a className="service-card" href={href} key={name}>
              <div className="service-icon">
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <div>
                <h3>{name}</h3>
                <p>localhost:{port}</p>
              </div>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="feature-band" id="features">
        <div>
          <Sparkles size={24} aria-hidden="true" />
          <h2>Made for quick experiments</h2>
        </div>
        <p>
          Use this React app as a landing page, integration surface, or training
          playground while the rest of the containers stay available nearby.
        </p>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
