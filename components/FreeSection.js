function FreeSection() {
  try {
    const benefits = [
      { icon: 'heart', title: 'Навсегда бесплатно', description: 'Никаких скрытых платежей или подписок' },
      { icon: 'infinity', title: 'Безлимитные гадания', description: 'Вытягивай карты сколько угодно раз' },
      { icon: 'users', title: 'Для всех', description: 'Доступно каждому без регистрации' },
      { icon: 'shield-check', title: 'Конфиденциально', description: 'Твои данные под защитой' }
    ];

    return (
      <div className="py-16 px-4 bg-gradient-to-br from-green-900/10 via-transparent to-emerald-900/10" data-name="free-section" data-file="components/FreeSection.js">
        <div className="max-w-6xl mx-auto text-center">
          
          <div className="mb-12">
            <div className="icon-minimal mx-auto mb-8 float-gentle">
              <div className="icon-gift text-2xl text-[var(--accent-gold)]"></div>
            </div>
            
            <h2 className="mystical-font text-4xl md:text-5xl font-semibold mb-6 text-gradient">
              Почему это бесплатно?
            </h2>
            
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed">
              Мы верим, что мистическая мудрость должна быть доступна каждому. 
              Наша миссия — помочь людям найти свой путь без финансовых барьеров.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="card-minimal hover:scale-105 transition-all duration-300">
                <div className="icon-minimal mx-auto mb-6">
                  <div className={`icon-${benefit.icon} text-xl text-[var(--accent-secondary)]`}></div>
                </div>
                <h3 className="font-semibold text-[var(--text-primary)] mb-3 text-lg">{benefit.title}</h3>
                <p className="text-[var(--text-muted)] text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="card-minimal max-w-2xl mx-auto">
            <h3 className="mystical-font text-2xl font-semibold text-[var(--accent-gold)] mb-4">
              🌟 Твоя поддержка важна
            </h3>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              Если расклад помог тебе, поделись им с друзьями — так мы сможем помочь ещё больше людей обрести ясность в жизни
            </p>
            
            <div className="flex flex-wrap justify-center gap-6">
              <div className="flex items-center gap-2 text-[var(--accent-secondary)] font-medium">
                <div className="icon-share-2 text-lg"></div>
                <span>Расскажи друзьям</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--accent-secondary)] font-medium">
                <div className="icon-heart text-lg"></div>
                <span>Оставь отзыв</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('FreeSection component error:', error);
    return null;
  }
}
