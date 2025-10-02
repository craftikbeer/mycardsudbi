function Footer() {
  try {
    return (
      <footer className="py-8 px-4 border-t border-[var(--gold-color)]/20" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="mb-6">
            <h3 className="mystical-font text-2xl font-bold bg-gradient-to-r from-[var(--gold-color)] to-[var(--primary-color)] bg-clip-text text-transparent">
              Карта Судьбы 2025
            </h3>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 mb-6 text-sm text-[var(--text-light)]/70">
            <a href="#privacy" className="hover:text-[var(--gold-color)] transition-colors">
              Политика конфиденциальности
            </a>
            <a href="#contact" className="hover:text-[var(--gold-color)] transition-colors">
              Контакты
            </a>
            <a href="#terms" className="hover:text-[var(--gold-color)] transition-colors">
              Условия использования
            </a>
          </div>
          
          <div className="text-[var(--text-light)]/60 text-sm">
            © 2025 Карта Судьбы. Все права защищены.
          </div>
          
          <div className="mt-4 text-xs text-[var(--text-light)]/40">
            Для развлекательных целей. Не является медицинской или юридической консультацией.
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}