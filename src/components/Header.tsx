function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Логотип */}
        <a href="#" className="text-2xl font-bold tracking-wide">
          НАНО ТЕНТ
        </a>

        {/* Меню */}
        <nav>
          <ul className="flex items-center gap-8 text-sm font-medium">
            <li>
              <a href="#about" className="hover:text-yellow-500 transition-colors">
                О компании
              </a>
            </li>

            <li>
              <a href="#services" className="hover:text-yellow-500 transition-colors">
                Услуги
              </a>
            </li>

            <li>
              <a href="#calculator" className="hover:text-yellow-500 transition-colors">
                Калькулятор
              </a>
            </li>

            <li>
              <a href="#contacts" className="hover:text-yellow-500 transition-colors">
                Контакты
              </a>
            </li>
          </ul>
        </nav>

        {/* Кнопка */}
        <button className="rounded-md bg-yellow-400 px-5 py-2 font-semibold transition hover:bg-yellow-500">
          Заказать
        </button>
      </div>
    </header>
  );
}

export default Header;