function NotFoundPage() {
  return (
    <div className="page-shell not-found">
      <h1>Page introuvable</h1>
      <p>Le lien ne correspond a aucun membre du club.</p>
      <a href="#/" className="cta-link">
        Retour a la page principale
      </a>
    </div>
  );
}

export default NotFoundPage;
