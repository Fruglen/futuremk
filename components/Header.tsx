export default function Header() {
  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <a className="wordmark" href="/">Future<em>MK</em></a>
        <nav className="navlinks" aria-label="Main">
          <a href="/headshots">Headshots</a>
          <a href="/#events">Events</a>
          <a href="/#offers">Brand Content</a>
          <a href="/weddings">Weddings</a>
          <a href="/#about">About</a>
        </nav>
        <a className="topphone" href="tel:+14699747444">(469) 974-7444</a>
        <a className="btn small" href="/book">Book your date</a>
      </div>
    </header>
  );
}
