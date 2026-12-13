export default function Header() {
  return (
    <header className="header">
      <a className="brand" href="#">ÉLAIRE</a>
      <nav className="nav" aria-label="Основная навигация">
        <a className="nav-link" href="#">Услуги</a>
        <a className="nav-link" href="#">Мастера</a>
        <a className="nav-link" href="#">Отзывы</a>
      </nav>
      <button className="btn" type="button">Записаться</button>
    </header>
  );
}
