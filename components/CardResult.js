function CardResult({ card, onGetFullReading, onBackToStart }) {
  try {
    const [isVisible, setIsVisible] = React.useState(false);
    
    React.useEffect(() => {
      setTimeout(() => setIsVisible(true), 500);
    }, []);

    const handleShare = (platform) => {
      const text = `Моя карта судьбы на 2025: ${card.name} - ${card.shortDescription}`;
      const url = window.location.href;
      
      if (platform === 'telegram') {
        window.open(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
      } else if (platform === 'instagram') {
        navigator.clipboard.writeText(`${text} ${url}`);
        alert('Текст скопирован! Вставьте его в Instagram Stories');
      }
    };

    if (!card) return null;

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" data-name="card-result" data-file="components/CardResult.js">
        <div className={`text-center max-w-2xl mx-auto transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          
          <div className="relative mb-8 float-gentle">
            <div className="w-32 h-48 mx-auto bg-[var(--bg-card)] border-2 border-[var(--accent-gold)] rounded-2xl glow-accent overflow-hidden">
              <div className="h-full flex flex-col items-center justify-center p-4 relative">
                <div className="text-4xl mb-3">{card.symbol}</div>
                <h3 className="mystical-font text-lg font-semibold text-[var(--accent-gold)] text-center">{card.name}</h3>
                
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[var(--accent-gold)]/10"></div>
              </div>
            </div>
            
            <div className="absolute -top-2 -right-2 icon-minimal animate-pulse" style={{width: '32px', height: '32px'}}>
              <div className="icon-sparkles text-base text-[var(--accent-secondary)]"></div>
            </div>
          </div>
          
          <h2 className="mystical-font text-3xl md:text-4xl font-semibold mb-6 text-gradient">
            {card.name}
          </h2>
          
          <div className="card-minimal mb-8">
            <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
              {card.description}
            </p>
            
            <div className="flex items-center justify-center gap-2 text-[var(--accent-gold)] text-sm font-medium">
              <div className="icon-star text-base"></div>
              <span>Твоя энергия 2025 года</span>
              <div className="icon-star text-base"></div>
            </div>
          </div>
          
          <div className="space-y-4 mb-8">
            <button 
              onClick={onGetFullReading}
              className="btn-primary text-lg flex items-center gap-3 mx-auto"
            >
              <div className="icon-sparkles text-xl"></div>
              Получить детальный анализ
            </button>
            
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => handleShare('telegram')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
              >
                <div className="icon-send text-lg"></div>
                Telegram
              </button>
              
              <button 
                onClick={() => handleShare('instagram')}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center gap-2"
              >
                <div className="icon-camera text-lg"></div>
                Instagram
              </button>
            </div>
          </div>
          
          <button 
            onClick={onBackToStart}
            className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors underline"
          >
            Вытянуть новую карту
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('CardResult component error:', error);
    return null;
  }
}
