import React from 'react';
import './TeamSection.css';

const TEAM = [
  { name: 'Amara Hossain', role: 'Founder & Chairman', initials: 'AH' },
  { name: 'Rafiq Islam', role: 'Head of Business Development', initials: 'RI' },
  { name: 'Nadia Karim', role: 'Senior Sourcing Manager', initials: 'NK' },
];

export default function TeamSection() {
  return (
    <section className="team-section">
      <div className="container">
        <h2>Leadership</h2>
        <div className="team-section__grid">
          {TEAM.map((member) => (
            <div key={member.name} className="team-section__card">
              <div className="team-section__avatar">{member.initials}</div>
              <h4>{member.name}</h4>
              <span>{member.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
