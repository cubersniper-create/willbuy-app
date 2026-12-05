import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { products } from './data/products';
import { useOffers } from './store/OffersContext';

export default function TradeForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addOffer } = useOffers();
  const product = products.find((p) => p.id === Number(id));

  const middlePrice = product ? Math.round((product.marketMin + product.marketMax) / 2) : 0;

  const [budget, setBudget] = useState<string>('');
  const [days, setDays] = useState(2);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isChecked, setIsChecked] = useState(false);

  const formatNumber = (num: number | string) => {
    if (!num) return '';
    const n = typeof num === 'string' ? parseInt(num.replace(/\s/g, ''), 10) : num;
    if (isNaN(n)) return '';
    return n.toLocaleString('ru-RU');
  };

  useEffect(() => {
    if (product && !budget) {
      setBudget(String(middlePrice));
    }
  }, [product, middlePrice, budget]);

  if (!product) return <div style={{ padding: '20px', textAlign: 'center' }}>Товар не найден</div>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (Number(budget) < product.minPrice || !isChecked) return;
    
    setIsSubmitting(true);
    
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    const telegramId = tgUser ? String(tgUser.id) : `test_${Date.now()}`;
    const customerName = tgUser ? `${tgUser.first_name} ${tgUser.last_name || ''}`.trim() : 'Покупатель';

    await addOffer({
      telegramId,
      customerName,
      productId: product.id,
      productTitle: product.title,
      budget: Number(budget), 
      days: days,
    });

    navigate('/offers');
  };

  const changePrice = (amount: number) => {
    const current = Number(budget) || 0;
    const newPrice = current + amount;
    if (newPrice >= product.minPrice) {
      setBudget(String(newPrice));
    } else {
      setBudget(String(product.minPrice));
    }
  };

  const handleBudgetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    if (rawValue === '') {
      setBudget('');
    } else {
      setBudget(rawValue);
    }
  };

  const isOutOfBounds = Number(budget) > 0 && Number(budget) < product.minPrice;

  return (
    <div style={{ paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      {/* Кнопка Назад */}
      <div style={{ padding: '16px 20px' }}>
        <button onClick={() => navigate(`/product/${product.id}`)} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#007aff', fontSize: '16px', padding: 0, cursor: 'pointer' }}>
          <ChevronLeft size={20} /> Назад
        </button>
      </div>

      <div style={{ padding: '0 20px' }}>
        <h2 style={{ margin: '0 0 20px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Свое предложение</h2>

        {/* Карточка с товаром */}
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', marginBottom: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <img src={product.images[0]} alt={product.title} style={{ width: '80px', height: '80px', objectFit: 'contain', borderRadius: '12px', backgroundColor: '#f9f9f9' }} />
          <div>
            <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600', color: '#000' }}>{product.title}</h3>
            <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>В магазинах: {product.marketMin.toLocaleString('ru-RU')} – {product.marketMax.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>

        {/* Карточка формы */}
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '12px', fontSize: '15px', fontWeight: '600', color: '#000' }}>
              Ваша цена (₽)
            </label>
            
            <input 
              type="text" 
              inputMode="numeric"
              value={formatNumber(budget)} 
              onChange={handleBudgetChange} 
              style={{ 
                width: '100%', padding: '16px', fontSize: '24px', textAlign: 'center', fontWeight: '700', 
                borderRadius: '12px', border: isOutOfBounds ? '2px solid red' : '1px solid #e5e5ea', 
                boxSizing: 'border-box', marginBottom: '12px', outline: 'none', backgroundColor: '#f9f9f9'
              }} 
            />

            {/* Кнопки изменения цены в едином стиле */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
              <button type="button" onClick={() => changePrice(-1000)} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', backgroundColor: '#f2f2f7', fontSize: '15px', fontWeight: '600', cursor: 'pointer', color: '#007aff' }}>
                - 1 000
              </button>
              <button type="button" onClick={() => changePrice(1000)} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', backgroundColor: '#f2f2f7', fontSize: '15px', fontWeight: '600', cursor: 'pointer', color: '#007aff' }}>
                + 1 000
              </button>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="button" onClick={() => changePrice(-250)} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', backgroundColor: '#f2f2f7', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: '#007aff' }}>
                - 250
              </button>
              <button type="button" onClick={() => changePrice(250)} style={{ flex: 1, padding: '12px', borderRadius: '12px', border: 'none', backgroundColor: '#f2f2f7', fontSize: '14px', fontWeight: '600', cursor: 'pointer', color: '#007aff' }}>
                + 250
              </button>
            </div>

            {isOutOfBounds && (
              <p style={{ color: '#ff3b30', fontSize: '13px', marginTop: '8px', textAlign: 'center', fontWeight: '500' }}>
                Минимальная цена: {product.minPrice.toLocaleString('ru-RU')} ₽
              </p>
            )}
            
            <p style={{ color: '#8e8e93', fontSize: '12px', marginTop: '12px', textAlign: 'center' }}>
              Более высокая цена повысит шансы на ответ продавца.
            </p>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '12px', fontSize: '15px', fontWeight: '600', color: '#000' }}>
              Срок действия
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[1, 2, 3].map((d) => (
                <button 
                  key={d} 
                  type="button" 
                  onClick={() => setDays(d)} 
                  style={{ 
                    flex: 1, padding: '14px', borderRadius: '12px', border: 'none', 
                    backgroundColor: days === d ? '#007aff' : '#f2f2f7', 
                    color: days === d ? 'white' : '#000', 
                    fontSize: '15px', fontWeight: '600', cursor: 'pointer',
                    transition: 'background-color 0.2s'
                  }}
                >
                  {d} {d === 1 ? 'день' : d < 5 ? 'дня' : 'дней'}
                </button>
              ))}
            </div>
          </div>

          {/* Чекбокс */}
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', backgroundColor: '#f2f2f7', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
            <input 
              type="checkbox" 
              id="terms" 
              checked={isChecked} 
              onChange={(e) => setIsChecked(e.target.checked)}
              style={{ marginTop: '2px', cursor: 'pointer', width: '20px', height: '20px', accentColor: '#007aff' }}
            />
            <label htmlFor="terms" style={{ fontSize: '13px', color: '#333', cursor: 'pointer', lineHeight: '1.5' }}>
              <b>Я принимаю и соглашаюсь с:</b>
              <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px' }}>
                <li>Характеристиками товара</li>
                <li>Условиями предоставления гарантии</li>
                <li>Оплатой доставки отдельно</li>
              </ul>
            </label>
          </div>

          <button 
            type="submit" 
            onClick={handleSubmit}
            disabled={isSubmitting || isOutOfBounds || !budget || !isChecked} 
            style={{ 
              width: '100%', 
              backgroundColor: (isSubmitting || isOutOfBounds || !budget || !isChecked) ? '#e5e5ea' : '#007aff', 
              color: (isSubmitting || isOutOfBounds || !budget || !isChecked) ? '#8e8e93' : 'white', 
              border: 'none', borderRadius: '14px', padding: '16px', fontSize: '17px', fontWeight: '600', 
              cursor: (isSubmitting || isOutOfBounds || !budget || !isChecked) ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              boxShadow: isChecked && budget && !isOutOfBounds ? '0 4px 12px rgba(0, 122, 255, 0.3)' : 'none'
            }}
          >
            {isSubmitting ? 'Отправка...' : 'Отправить предложение'}
          </button>
        </div>
      </div>

    </div>
  );
}