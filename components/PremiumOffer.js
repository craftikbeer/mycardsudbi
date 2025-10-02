function PremiumOffer({ onBackToStart }) {
  try {
    const [isLoading, setIsLoading] = React.useState(false);
    const [analysis, setAnalysis] = React.useState(null);

    const generateAnalysis = async () => {
      setIsLoading(true);
      try {
        const prompt = `Создай детальный мистический анализ судьбы на 2025 год. Включи:
        1. Общую энергетику года
        2. Любовь и отношения  
        3. Карьеру и финансы
        4. Здоровье и благополучие
        5. Духовный рост
        6. Ключевое предостережение
        
        Стиль: мистический, вдохновляющий, с конкретными советами. Каждый раздел 2-3 предложения.`;

        const result = await invokeAIAgent(
          "Ты - мудрый таролог и предсказатель с многолетним опытом. Создаешь персональные гороскопы и предсказания.",
          prompt
        );
        
        setAnalysis(result);
      } catch (error) {
        console.error('Analysis generation error:', error);
        setAnalysis("Звёзды временно скрыты за облаками. Попробуй ещё раз через мгновение - космические силы восстановят связь с твоей судьбой.");
      }
      setIsLoading(false);
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-16" data-name="premium-offer" data-file="components/PremiumOffer.js">
        <div className="text-center max-w-4xl mx-auto fade-in">
          
          <div className="mb-12">
            <div className="icon-minimal mx-auto mb-8 float-gentle">
              <div className="icon-sparkles text-2xl text-emerald-400"></div>
            </div>
            
            <h2 className="mystical-font text-3xl md:text-5xl font-semibold mb-6 text-gradient">
              Детальный анализ судьбы
            </h2>
            
            <div className="card-minimal max-w-md mx-auto mb-8">
              <div className="flex items-center justify-center gap-3 mb-3">
                <div className="icon-gift text-xl text-emerald-400"></div>
                <span className="font-semibold text-emerald-400">БЕСПЛАТНЫЙ БОНУС</span>
              </div>
              <p className="text-[var(--text-muted)] text-sm">
                Персональный анализ всех сфер жизни
              </p>
            </div>
          </div>

          {!analysis && !isLoading && (
            <div className="mb-8">
              <p className="text-lg text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
                Получи подробный анализ всех сфер жизни на 2025 год
              </p>
              
              <button 
                onClick={generateAnalysis}
                className="btn-primary text-lg flex items-center gap-3 mx-auto"
              >
                <div className="icon-wand-2 text-xl"></div>
                Создать анализ судьбы
              </button>
            </div>
          )}

          {isLoading && (
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-[var(--accent-gold)] mb-4">
                <div className="w-3 h-3 bg-[var(--accent-gold)] rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-[var(--accent-gold)] rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 bg-[var(--accent-gold)] rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
              <p className="text-[var(--text-secondary)]">Звёзды открывают тайны твоего будущего...</p>
            </div>
          )}

          {analysis && (
            <div className="card-minimal mb-8 text-left">
              <div className="text-[var(--text-secondary)] text-lg leading-relaxed whitespace-pre-line">
                {analysis}
              </div>
            </div>
          )}
          
          <button 
            onClick={onBackToStart}
            className="text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors underline"
          >
            Вернуться к началу
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('PremiumOffer component error:', error);
    return null;
  }
}
