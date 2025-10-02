function CardDeck({ onCardSelected }) {
  try {
    const [isRevealing, setIsRevealing] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(null);
    
    const handleCardClick = (index) => {
      if (isRevealing) return;
      
      setIsRevealing(true);
      setSelectedIndex(index);
      
      setTimeout(() => {
        const randomCard = getRandomCard();
        onCardSelected(randomCard);
      }, 1500);
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" data-name="card-deck" data-file="components/CardDeck.js">
        <div className="text-center max-w-4xl mx-auto fade-in">
          
          <div className="mb-12">
            <h2 className="mystical-font text-3xl md:text-5xl font-semibold mb-6 text-[var(--text-primary)]">
              Выбери свою карту
            </h2>
            
            <p className="text-lg text-[var(--text-secondary)] mb-2">
              Доверься интуиции и прикоснись к своей судьбе
            </p>
            
            <p className="text-sm text-[var(--text-muted)]">
              Выберите одну из 6 карт ниже
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto mb-12">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <div
                key={index}
                onClick={() => handleCardClick(index)}
                className={`card-destiny mx-auto ${
                  selectedIndex === index ? 'glow-accent scale-105' : ''
                } ${isRevealing && selectedIndex !== index ? 'opacity-40' : ''}`}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-[var(--accent-gold)] text-2xl mystical-font mb-2">
                    ✦
                  </div>
                  <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-[var(--accent-gold)] to-transparent"></div>
                </div>
                
                <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2">
                  <div className="w-1 h-1 bg-[var(--accent-gold)] rounded-full opacity-60"></div>
                </div>
              </div>
            ))}
          </div>
          
          {isRevealing && (
            <div className="text-center">
              <div className="inline-flex items-center gap-2 mb-4">
                <div className="w-2 h-2 bg-[var(--accent-gold)] rounded-full animate-pulse"></div>
                <div className="w-2 h-2 bg-[var(--accent-gold)] rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                <div className="w-2 h-2 bg-[var(--accent-gold)] rounded-full animate-pulse" style={{animationDelay: '0.6s'}}></div>
              </div>
              <p className="text-[var(--text-secondary)]">Карты раскрывают твоё будущее...</p>
            </div>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error('CardDeck component error:', error);
    return null;
  }
}
