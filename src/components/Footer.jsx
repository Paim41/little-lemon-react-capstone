export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#home" className="footer-brand" aria-label="Back to Little Lemon home">
          <img src="/favicon.svg" alt="" width="38" height="38" />
          <span>little lemon<span className="brand-dot">.</span></span>
        </a>
        <p>Mediterranean moments, made to share.</p>
        <p>© {new Date().getFullYear()} Little Lemon. Educational demo project.</p>
      </div>
    </footer>
  );
}
