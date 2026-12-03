import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { registerMember } from './members.js';
import './style.css';

const initial = [{ name: 'Membre exemple', email: 'demo@example.com' }];

function App() {
  const [members, setMembers] = useState(initial);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(null);
  const [phone, setPhone] = useState('');

  function submit(e) {
    e.preventDefault();

    try {
      const next = registerMember(members, { name, email, phone });
      setMembers(next);
      setName('');
      setEmail('');
      setPhone('');
      setMessage({ ok: true, text: 'Adhérent inscrit avec succès.' });
    } catch (error) {
      setMessage({ ok: false, text: error.message });
    }
  }

  return (
    <main>
      <header>
        <div className="brand">
          <span className="mark">G</span> GymFlow{' '}
          <span className="label">LAB DEVOPS / 01</span>
        </div>
        <span className="version">VERSION 1.0</span>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow">DÉMONSTRATION CI/CD · GITHUB ACTIONS</div>
          <h1>
            Inscrire. Tester.
            <br />
            <span>Livrer.</span>
          </h1>
          <p>
            Un formulaire simple pour comprendre comment les tests automatiques
            protègent une mise en production.
          </p>
        </div>
        <div className="metric">
          <small>ADHÉRENTS INSCRITS</small>
          <strong>{members.length.toString().padStart(2, '0')}</strong>
          <span>Données fictives · session locale</span>
        </div>
      </section>

      <div className="layout">
        <section className="card">
          <div className="eyebrow">01 / FORMULAIRE</div>
          <h2>Nouvel adhérent</h2>
          <form onSubmit={submit} noValidate>
            <label htmlFor="name">Nom complet</label>
            <input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex. Membre A"
              autoComplete="off"
            />
            <label htmlFor="email">Adresse e-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="membre@example.com"
              autoComplete="off"
            />
            <label htmlFor="submit" className="sr-only">Numero de telephone</label>
            <input
              id="submit"
              type="tel"
              placeholder="06 00 00 00 00"
              autoComplete="off"
              onChange={(e) => setPhone(e.target.value)}
            />
            
            <button type="submit">
              Inscrire l'adhérent <span>→</span>
            </button>
          </form>
          {message && (
            <p
              role="status"
              className={message.ok ? 'success' : 'error'}
            >
              {message.text}
            </p>
          )}
          <div className="hint">
            Pour tester un doublon, utilisez <code>demo@example.com</code>.
          </div>
        </section>

        <section className="card">
          <div className="eyebrow">02 / REGISTRE</div>
          <h2>Liste des adhérents</h2>
          <ul>
            {members.map((m, i) => (
              <li key={i}>
                <span className="avatar">{m.name[0].toUpperCase()}</span>
                <div>
                  <b>{m.name}</b>
                  <small>{m.email}</small>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer>
        Prototype pédagogique · Aucun serveur, aucune base de données · Les
        données disparaissent au rechargement.
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
