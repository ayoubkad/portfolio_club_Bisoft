const Avatar = ({ initials, className = '' }) => (
  <div className={`avatar ${className}`}>
    <span>{initials}</span>
  </div>
);

function MemberPage({ member }) {
  return (
    <div className="page-shell member-page">
      <a href="#/" className="back-link">
        ← Retour a l&apos;equipe
      </a>

      <section className="member-hero">
        <Avatar initials={member.initials} className="avatar-large" />
        <div>
          <p className="member-role">{member.role}</p>
          <h1>{member.name}</h1>
          <p className="member-intro">{member.intro}</p>
        </div>
      </section>

      <section className="details-panel">
        <h2>Informations</h2>
        <div className="detail-grid">
          {member.details.map((entry) => (
            <div key={entry.label} className="detail-card">
              <span>{entry.label}</span>
              <strong>{entry.value}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="missions-panel">
        <h2>Responsabilites principales</h2>
        <ul>
          {member.missions.map((mission) => (
            <li key={mission}>{mission}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default MemberPage;
