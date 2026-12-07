export default function Footer() {
  return (
    <footer>
      <div className="foot-bgtext" aria-hidden="true"><div className="foot-bgtext-track"><span>Future MK · Future MK · Future MK ·&nbsp;</span><span>Future MK · Future MK · Future MK ·&nbsp;</span></div></div>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <a className="wordmark" href="/" style={{ color: "var(--cream)" }}>Future<em>MK</em></a>
            <p style={{ marginTop: 14, color: "rgba(246,241,230,.7)", fontSize: 15, maxWidth: "38ch" }}>Corporate headshots, events and brand content — photographed in Dallas–Fort Worth. Retouching included free.</p>
          </div>
          <div>
            <h4>Site</h4>
            <ul>
              <li><a href="/headshots">Team headshots</a></li>
              <li><a href="/#events">Corporate events</a></li>
              <li><a href="/#pricing">Pricing</a></li>
              <li><a href="/weddings">Weddings</a></li>
              <li><a href="/#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Book</h4>
            <ul>
              <li><a href="/book">Book online — pick your date</a></li>
              <li><a href="tel:+14699747444">(469) 974-7444</a></li>
              <li><a href="mailto:info@futuremk.com">info@futuremk.com</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-base">
          <span>© <span data-year>2026</span> Future MK Photos · Richardson, Texas</span>
          <span>Serving Dallas–Fort Worth · Travel quoted openly</span>
          <span><a href="/privacy">Privacy</a> · <a href="/terms">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
