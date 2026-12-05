import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { useOffers } from './store/OffersContext';
import { products } from './data/products';

export default function SellerResponse() {
  const { offerId } = useParams();
  const navigate = useNavigate();
  const { offers, addResponse } = useOffers();
  
  const offer = offers.find(o => String(o.id) === String(offerId));
  const product = products.find(p => p.title === offer?.productTitle);

  const [price, setPrice] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (offer && !price) {
      setPrice(String(offer.budget)); // Ставим цену покупателя по умолчанию
    }
  }, [offer, price]);

  if (!offer) return <div style={{ padding: '20px', textAlign: 'center', color: '#8e8e93' }}>Оффер не найден</div>;

  const formatNumber = (num: number | string) => {
    if (!num) return '';
    const n = typeof num === 'string' ? parseInt(num.replace(/\s/g, ''), 10) : num;
    if (isNaN(n)) return '';
    return n.toLocaleString('ru-RU');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!price) return;
    
    setIsSubmitting(true);
    
    const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    const sellerName = tgUser ? `${tgUser.first_name} ${tgUser.last_name || ''}`.trim() : 'Продавец';
    const sellerTelegramId = tgUser ? String(tgUser.id) : 'test_seller';

    await addResponse(offer.id, {
      sellerTelegramId,
      sellerName,
      price: Number(price)
    });

    navigate('/seller');
  };

  const changePrice = (amount: number) => {
    const current = Number(price) || 0;
    const newPrice = current + amount;
    if (newPrice > 0) {
      setPrice(String(newPrice));
    }
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, '');
    if (rawValue === '') setPrice('');
    else setPrice(rawValue);
  };

  return (
    <div style={{ paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      {/* Кнопка Назад */}
      <div style={{ padding: '16px 20px' }}>
        <button onClick={() => navigate('/seller')} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#007aff', fontSize: '16px', padding: 0, cursor: 'pointer' }}>
          <ChevronLeft size={20} /> Назад
        </button>
      </div>

      <div style={{ padding: '0 20px' }}>
        <h2 style={{ margin: '0 0 20px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Ваш ответ</h2>

        {/* Карточка с офером покупателя */}
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', marginBottom: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#8e8e93' }}>Покупатель ищет:</p>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            {product && (
              <img src={product.images[0]} alt={product.title} style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '12px', backgroundColor: '#f9f9f9' }} />
            )}
            <div>
              <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600', color: '#000' }}>{offer.productTitle}</h3>
              <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>
                Предлагает: <b style={{ color: '#000' }}>{offer.budget.toLocaleString('ru-RU')} ₽</b>
              </p>
            </div>
          </div>
        </div>

        {/* Карточка формы ответа */}
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '20px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '12px', fontSize: '15px', fontWeight: '600', color: '#000' }}>
              Ваша цена (₽)
            </label>
            
            <input 
              type="text" 
              inputMode="numeric"
              value={formatNumber(price)} 
              onChange={handlePriceChange} 
              style={{ 
                width: '100%', padding: '16px', fontSize: '24px', textAlign: 'center', fontWeight: '700', 
                borderRadius: '12px', border: '1px solid #e5e5ea', 
                boxSizing: 'border-box', marginBottom: '12px', outline: 'none', backgroundColor: '#f9f9f9'
              }} 
            />

            {/* Кнопки изменения цены */}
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
          </div>

          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', backgroundColor: '#f2f2f7', padding: '16px', borderRadius: '12px', marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', color: '#333', lineHeight: '1.5' }}>
              Обратите внимание, что покупатель уже взял на себя обязательство купить товар по этой цене, если вы ответите.
            </label>
          </div>

          <button 
            type="submit" 
            onClick={handleSubmit}
            disabled={isSubmitting || !price} 
            style={{ 
              width: '100%', 
              backgroundColor: (isSubmitting || !price) ? '#e5e5ea' : '#007aff', 
              color: (isSubmitting || !price) ? '#8e8e93' : 'white', 
              border: 'none', borderRadius: '14px', padding: '16px', fontSize: '17px', fontWeight: '600', 
              cursor: (isSubmitting || !price) ? 'not-allowed' : 'pointer',
              transition: 'background-color 0.2s',
              boxShadow: price ? '0 4px 12px rgba(0, 122, 255, 0.3)' : 'none'
            }}
          >
            {isSubmitting ? 'Отправка...' : 'Отправить ответ'}
          </button>
        </div>
      </div>

    </div>
  );
}