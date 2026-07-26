const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-logo">PRASHANT<span style={{color: 'var(--accent-primary)'}}>.</span></div>
      <div className="footer-copy">
        &copy; {currentYear} Prashant. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
