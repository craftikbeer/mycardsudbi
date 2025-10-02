function HeroSection({ onDrawCard, onNumerology, userCount }) {
  try {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" data-name="hero-section" data-file="components/HeroSection.js">
        <div className="text-center max-w-4xl mx-auto fade-in">
          
          <div className="mb-12 float-gentle">
            <div className="icon-minimal mx-auto mb-8">
              <div className="icon-sparkles text-2xl text-[var(--accent-secondary)]"></div>
            </div>
            
            <h1 className="mystical-font text-4xl md:text-6xl font-semibold mb-6 text-gradient">
              Карта Судьбы 2025
            </h1>
            
            <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
              Узнай своё будущее через древнюю мудрость карт
            </p>
          </div>
          
          <div className="card-minimal max-w-md mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="icon-gift text-xl text-[var(--accent-gold)]"></div>
              <span className="font-semibold text-[var(--accent-gold)]">Полностью бесплатно</span>
            </div>
            <p className="text-[var(--text-muted)] text-sm">
              Без регистрации • Без ограничений • Без платежей
            </p>
          </div>
          
          <div className="space-y-6 mb-12">
            <button 
              onClick={onDrawCard}
              className="btn-primary text-lg flex items-center gap-3 mx-auto"
            >
              <div className="icon-sparkles text-xl"></div>
              Вытянуть карту судьбы
            </button>
            
            <div className="text-[var(--text-muted)] text-sm">или</div>
            
            <button 
              onClick={onNumerology}
              className="btn-secondary flex items-center gap-3 mx-auto"
            >
              <div className="icon-calculator text-lg"></div>
              Нумерологический анализ
            </button>
          </div>
          
          <div className="flex flex-col items-center gap-6 text-[var(--text-muted)]">
            <div className="flex items-center gap-2 text-sm">
              <div className="icon-users text-lg"></div>
              <span>{userCount.toLocaleString('ru-RU')} человек уже узнали свою судьбу</span>
            </div>
            
            <div className="flex items-center gap-2 text-xs">
              <div className="icon-shield-check text-base text-[var(--accent-gold)]"></div>
              <span>Конфиденциально и безопасно</span>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('HeroSection component error:', error);
    return null;
  }
}
