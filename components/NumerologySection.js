function NumerologySection({ onBackToStart }) {
  try {
    const [formData, setFormData] = React.useState({
      fullName: '',
      birthDate: '',
      gender: '',
      birthPlace: ''
    });
    const [analysis, setAnalysis] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(false);

    const handleInputChange = (field, value) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };

    const calculateNumerology = async () => {
      if (!formData.fullName || !formData.birthDate || !formData.gender) {
        alert('Пожалуйста, заполните обязательные поля');
        return;
      }


      setIsLoading(true);
      try {
        const calculations = calculateNumerologyNumbers(formData);
        
        const prompt = `
        Проведи глубокий нумерологический анализ как эксперт с 20-летним опытом:
        
        ДАННЫЕ:
        - Имя: ${formData.fullName}
        - Дата рождения: ${formData.birthDate}
        - Пол: ${formData.gender}
        - Место рождения: ${formData.birthPlace || 'не указано'}
        
        РАССЧИТАННЫЕ ЧИСЛА:
        - Число Жизненного Пути: ${calculations.lifePath}
        - Число Души: ${calculations.soul}
        - Число Личности: ${calculations.personality}
        - Число Судьбы: ${calculations.destiny}
        - Число Зрелости: ${calculations.maturity}
        
        Создай детальный нумерологический анализ на 2025 год, включающий:
        1. Общая характеристика личности
        2. Прогноз на 2025 год
        3. Любовь и отношения в 2025
        4. Карьера и финансы в 2025
        5. Здоровье в 2025
        6. Главный совет на год
        
        Стиль: мистический, персональный, вдохновляющий. Каждый раздел 2-3 предложения.`;

        const result = await invokeAIAgent(
          "Ты - опытный нумерolog с 20-летним стажем. Создаешь точные и глубокие нумерологические анализы.",
          prompt
        );
        
        setAnalysis(result);
      } catch (error) {
        console.error('Numerology analysis error:', error);
        setAnalysis("Числа временно скрыты космическими вибрациями. Попробуй ещё раз через мгновение.");
      }
      setIsLoading(false);
    };

    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-8" data-name="numerology-section" data-file="components/NumerologySection.js">
        <div className="text-center max-w-2xl mx-auto">
          
          <div className="mb-8">
            <div className="w-20 h-20 mx-auto minimal-icon creative-icon-bg mb-6 floating-animation">
              <div className="icon-calculator text-2xl text-[var(--gold-color)]"></div>
            </div>
            
            <h2 className="mystical-font text-3xl md:text-5xl font-bold mb-4 text-white">
              Нумерологический анализ
            </h2>
            
            <p className="text-lg text-[var(--text-light)] mb-8">
              Введите свои данные для персонального анализа судьбы
            </p>
          </div>

          {!analysis && (
            <div className="bg-[var(--card-bg)]/50 backdrop-blur-sm rounded-2xl p-6 mb-8 border border-[var(--gold-color)]/30">
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Полное имя *"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  className="w-full px-4 py-3 bg-[var(--dark-bg)] border border-[var(--gold-color)]/30 rounded-lg text-white focus:border-[var(--gold-color)] focus:outline-none"
                />
                
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => handleInputChange('birthDate', e.target.value)}
                  className="w-full px-4 py-3 bg-[var(--dark-bg)] border border-[var(--gold-color)]/30 rounded-lg text-white focus:border-[var(--gold-color)] focus:outline-none"
                />
                
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                  className="w-full px-4 py-3 bg-[var(--dark-bg)] border border-[var(--gold-color)]/30 rounded-lg text-white focus:border-[var(--gold-color)] focus:outline-none"
                >
                  <option value="">Выберите пол *</option>
                  <option value="мужской">Мужской</option>
                  <option value="женский">Женский</option>
                </select>
                
                <input
                  type="text"
                  placeholder="Место рождения (необязательно)"
                  value={formData.birthPlace}
                  onChange={(e) => handleInputChange('birthPlace', e.target.value)}
                  className="w-full px-4 py-3 bg-[var(--dark-bg)] border border-[var(--gold-color)]/30 rounded-lg text-white focus:border-[var(--gold-color)] focus:outline-none"
                />
              </div>
              
              <button 
                onClick={calculateNumerology}
                disabled={isLoading}
                className="btn-mystical mt-6 w-full"
              >
                {isLoading ? 'Расчёт...' : 'Рассчитать судьбу'}
              </button>
            </div>
          )}

          {isLoading && (
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-[var(--gold-color)] mb-4">
                <div className="w-3 h-3 bg-[var(--gold-color)] rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-[var(--gold-color)] rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                <div className="w-3 h-3 bg-[var(--gold-color)] rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
              </div>
              <p className="text-[var(--text-light)]">Числа открывают тайны твоей судьбы...</p>
            </div>
          )}

          {analysis && (
            <div className="bg-[var(--card-bg)]/50 backdrop-blur-sm rounded-2xl p-8 mb-8 border border-[var(--gold-color)]/30 text-left">
              <div className="prose prose-invert max-w-none">
                <div className="text-[var(--text-light)] text-lg leading-relaxed whitespace-pre-line">
                  {analysis}
                </div>
              </div>
            </div>
          )}
          
          <button 
            onClick={onBackToStart}
            className="text-[var(--text-light)]/70 hover:text-white transition-colors underline"
          >
            Вернуться к началу
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('NumerologySection component error:', error);
    return null;
  }
}
