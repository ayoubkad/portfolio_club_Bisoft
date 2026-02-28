import { useEffect, useState, lazy, Suspense, memo } from 'react';
import { clubInfo, members, getMemberBySlug } from './data/clubData';
import umiLogo from './assets/umi-logo.png';
import bsoftLogo from './assets/bsoft-logo.png';

const MemberPage = lazy(() => import('./components/MemberPage'));
const NotFoundPage = lazy(() => import('./components/NotFoundPage'));

const normalizePath = (path) => {
  const cleaned = path.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
};

const resolveRoute = () => {
  const rawRoute = window.location.hash ? window.location.hash.slice(1) : '/';
  const path = normalizePath(rawRoute);

  if (path === '/' || path === '/index.html') {
    return { view: 'home' };
  }

  const match = path.match(/^\/membres\/([^/]+)$/);
  if (match) {
    return { view: 'member', slug: match[1] };
  }

  return { view: 'not-found' };
};

const TopBar = memo(() => (
  <header className="topbar">
    <a href="#/" className="topbar-inner">
      <img src={bsoftLogo} alt="BSOFT Engineering Club" className="topbar-logo topbar-logo-bsoft" />
      <span className="topbar-title">BSOFT Engineering Club</span>
      <img src={umiLogo} alt="Université Moulay Ismaïl - FST Errachidia" className="topbar-logo topbar-logo-umi" />
    </a>
  </header>
));
TopBar.displayName = 'TopBar';

const Avatar = memo(({ initials, className = '' }) => (
  <div className={`avatar ${className}`}>
    <span>{initials}</span>
  </div>
));
Avatar.displayName = 'Avatar';

const HomePage = memo(() => (
  <div className="page-shell">
    <header className="hero">
      <div className="hero-kicker">Portail officiel</div>
      <h1>
        {clubInfo.name}
        <span>{clubInfo.year}</span>
      </h1>
      <p className="hero-subtitle">{clubInfo.subtitle}</p>
      <p className="hero-campus">{clubInfo.campus}</p>
      <p className="hero-about">{clubInfo.about}</p>
    </header>

    <section className="team-section">
      <div className="section-head">
        <h2>Notre equipe</h2>
        <p>Cliquez sur un membre pour ouvrir sa page complete.</p>
      </div>

      <div className="member-grid">
        {members.map((member, index) => (
          <article key={member.slug} className="member-card" style={{ animationDelay: `${index * 90}ms` }}>
            <Avatar initials={member.initials} />
            <h3>{member.name}</h3>
            <p>{member.role}</p>
            <a href={`#/membres/${member.slug}`} className="cta-link">
              Voir le profil
            </a>
          </article>
        ))}
      </div>
    </section>
  </div>
));
HomePage.displayName = 'HomePage';

function App() {
  const [route, setRoute] = useState(() => resolveRoute());

  useEffect(() => {
    const syncRoute = () => setRoute(resolveRoute());
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  let content;
  if (route.view === 'member') {
    const member = getMemberBySlug(route.slug);
    content = (
      <Suspense fallback={<div className="page-shell" />}>
        {member ? <MemberPage member={member} /> : <NotFoundPage />}
      </Suspense>
    );
  } else if (route.view === 'not-found') {
    content = (
      <Suspense fallback={<div className="page-shell" />}>
        <NotFoundPage />
      </Suspense>
    );
  } else {
    content = <HomePage />;
  }

  return (
    <>
      <TopBar />
      {content}
    </>
  );
}

export default App;
