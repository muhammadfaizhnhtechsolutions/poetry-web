const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div>
        <h4>Aurora Collective</h4>
        <p>Thoughtfully crafted goods for modern explorers.</p>
      </div>
      <div>
        <h5>Visit</h5>
        <p>215 Valencia Street<br />San Francisco, CA 94103</p>
      </div>
      <div>
        <h5>Connect</h5>
        <p>hello@auroracollective.com<br />+1 (415) 555-0123</p>
      </div>
      <div>
        <h5>Hours</h5>
        <p>Mon – Fri: 10am – 6pm<br />Sat – Sun: 11am – 5pm</p>
      </div>
    </div>
    <div className="footer__bottom">
      <p>&copy; {new Date().getFullYear()} Aurora Collective. All rights reserved.</p>
      <div className="footer__links">
        <span>Privacy</span>
        <span>Terms</span>
        <span>Support</span>
      </div>
    </div>
  </footer>
);

export default Footer;

