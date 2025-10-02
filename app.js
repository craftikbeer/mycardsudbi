class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--light-bg)]">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-[var(--text-dark)] mb-4">Что-то пошло не так</h1>
            <p className="text-[var(--text-muted)] mb-4">Извините, произошла неожиданная ошибка.</p>
            <button
              onClick={() => window.location.reload()}
              className="btn-mystical"
            >
              Перезагрузить страницу
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  try {
    const [currentScreen, setCurrentScreen] = React.useState('hero');
    const [selectedCard, setSelectedCard] = React.useState(null);
    const [userCount, setUserCount] = React.useState(12547);
    const handleDrawCard = () => {
      setCurrentScreen('deck');
    };
    
    const handleNumerologyWithCheck = () => {
      setCurrentScreen('numerology');
    };

    const handleCardSelected = (card) => {
      setSelectedCard(card);
      setCurrentScreen('result');
      setUserCount(prev => prev + 1);
    };

    const handleGetFullReading = () => {
      setCurrentScreen('premium');
    };

    const handleNumerology = () => {
      setCurrentScreen('numerology');
    };

    const handleBackToStart = () => {
      setCurrentScreen('hero');
      setSelectedCard(null);
    };
    


    const renderScreen = () => {
      switch(currentScreen) {
        case 'hero':
          return (
            <>
              <HeroSection onDrawCard={handleDrawCard} onNumerology={handleNumerologyWithCheck} userCount={userCount} />
              <FreeSection />
            </>
          );
        case 'deck':
          return <CardDeck onCardSelected={handleCardSelected} />;
        case 'result':
          return <CardResult card={selectedCard} onGetFullReading={handleGetFullReading} onBackToStart={handleBackToStart} />;
        case 'numerology':
          return <NumerologySection onBackToStart={handleBackToStart} />;
        case 'premium':
          return <PremiumOffer onBackToStart={handleBackToStart} />;
        default:
          return (
            <>
              <HeroSection onDrawCard={handleDrawCard} onNumerology={handleNumerology} userCount={userCount} />
              <FreeSection />
            </>
          );
      }
    };

    return (
      <div className="min-h-screen bg-[var(--bg-primary)] relative overflow-hidden" data-name="app" data-file="app.js">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-amber-900/10"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(124,58,237,0.1)_0%,_transparent_70%)]"></div>
        <div className="relative z-10">
          {renderScreen()}
          <Footer />
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);