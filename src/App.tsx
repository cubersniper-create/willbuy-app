import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { products } from './data/products';
import { useOffers } from './store/OffersContext';

function App() {
  const [userName, setUserName] = useState('Гость');
  const navigate = useNavigate();
  const { isLoading } = useOffers(); // <--- Берем статус загрузки

  useEffect(() => {
    if (window.Telegram?.WebApp?.initDataUnsafe?.user) {
      setUserName(window.Telegram.WebApp.initDataUnsafe.user.first_name);
    }
    window.Telegram?.WebApp?.ready();
  }, []);

  // ЭКРАН ЗАГРУЗКИ
  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: '#f2f2f7', fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif' }}>
        <div style={{ width: '40px', height: '40px', border: '4px solid #e5e5ea', borderTopColor: '#007aff', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
        <p style={{ marginTop: '16px', color: '#8e8e93', fontSize: '15px' }}>Загружаем сервер...</p>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh', paddingBottom: '90px' }}>
      
      <div style={{ padding: '24px 20px 16px 20px' }}>
        <h2 style={{ margin: '0 0 8px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Привет, {userName}! 👋</h2>
        <p style={{ margin: 0, color: '#8e8e93', fontSize: '14px' }}>Выберите товар и предложите свою цену.</p>
      </div>

      <div style={{ margin: '0 20px 24px 20px', backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
        <h3 style={{ margin: '0 0 12px 0', fontSize: '15px', color: '#000', fontWeight: '600' }}>Как это работает?</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#333' }}><span style={{ color: '#007aff', fontWeight: 'bold' }}>1.</span> Выберите товар</div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#333' }}><span style={{ color: '#007aff', fontWeight: 'bold' }}>2.</span> Укажите желаемую цену</div>
          <div style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#333' }}><span style={{ color: '#007aff', fontWeight: 'bold' }}>3.</span> Дождитесь предложений</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', padding: '0 16px' }}>
        {products.map((product) => (
          <div 
            key={product.id} 
            onClick={() => navigate(`/product/${product.id}`)}
            style={{
              display: 'flex', flexDirection: 'column', backgroundColor: '#fff',
              borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', cursor: 'pointer'
            }}
          >
            <div style={{ width: '100%', paddingTop: '100%', position: 'relative', backgroundColor: '#fff', borderBottom: '1px solid #f2f2f7' }}>
              <img 
                src={product.images[0]} 
                alt={product.title} 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} 
              />
            </div>
            
            <div style={{ padding: '12px', flex: 1, display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600', letterSpacing: '-0.3px' }}>{product.title}</h3>
              <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#8e8e93', lineHeight: '1.4' }}>
                {product.features.join(' • ')}
              </p>
              
              <div style={{ marginTop: 'auto' }}>
                <p style={{ margin: '0 0 2px 0', fontSize: '11px', color: '#8e8e93' }}>В магазинах:</p>
                <p style={{ margin: '0 0 8px 0', fontSize: '14px', fontWeight: '500', color: '#000' }}>{product.marketMin.toLocaleString('ru-RU')} – {product.marketMax.toLocaleString('ru-RU')} ₽</p>
                <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: '#34c759', fontWeight: '600' }}>Ориентир от {product.minPrice.toLocaleString('ru-RU')} ₽</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;