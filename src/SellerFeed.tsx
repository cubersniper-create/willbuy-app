import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { useOffers } from './store/OffersContext';
import { products } from './data/products';

export default function SellerFeed() {
  const navigate = useNavigate();
  const { offers, deleteResponse } = useOffers();
  const [activeCategory, setActiveCategory] = useState('Все');

  const categories = ['Все', ...Array.from(new Set(products.map(p => p.category)))];
  const activeOffers = offers.filter(o => !o.acceptedResponseId);

  const filteredOffers = activeOffers.filter(offer => {
    if (activeCategory === 'Все') return true;
    const product = products.find(p => p.id === offer.productId);
    return product?.category === activeCategory;
  });

  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const mySellerId = tgUser ? String(tgUser.id) : 'test_seller';

  return (
    <div style={{ paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      <div style={{ padding: '24px 20px 16px 20px' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Лента офферов</h2>
        
        {/* Фильтры */}
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '8px' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '8px 16px', borderRadius: '20px', fontSize: '14px', whiteSpace: 'nowrap',
                border: 'none', 
                backgroundColor: activeCategory === cat ? '#007aff' : '#e5e5ea',
                color: activeCategory === cat ? '#fff' : '#000', 
                cursor: 'pointer', fontWeight: '600',
                transition: 'all 0.2s'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        {filteredOffers.length === 0 ? (
          <p style={{ color: '#8e8e93', fontSize: '15px', textAlign: 'center', marginTop: '20px' }}>Пока нет активных офферов.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredOffers.map((offer) => {
              const myResponse = offer.responses?.find(r => String(r.seller_telegram_id) === mySellerId);
              
              return (
                <div key={offer.id} style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', border: myResponse ? '2px solid #34c759' : 'none' }}>
                  
                  <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#8e8e93' }}>
                    Покупатель: <span style={{ color: '#000', fontWeight: '500' }}>{offer.customerName || 'Покупатель'}</span>
                  </p>

                  <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600', color: '#000' }}>{offer.productTitle}</h3>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <p style={{ margin: 0, fontSize: '15px', fontWeight: '600', color: '#000' }}>Предложение: {offer.budget.toLocaleString('ru-RU')} ₽</p>
                    
                    {myResponse ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: '#34c759', backgroundColor: '#e8f5e9', padding: '6px 10px', borderRadius: '8px', fontWeight: '600' }}>
                          Вы ответили: {myResponse.price.toLocaleString('ru-RU')} ₽
                        </span>
                        <button 
                          onClick={() => {
                            if(window.confirm('Удалить ваш ответ?')) deleteResponse(myResponse.id);
                          }}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ff3b30', padding: '4px' }}
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => navigate(`/seller/respond/${offer.id}`)}
                        style={{ backgroundColor: 'rgba(0, 122, 255, 0.1)', color: '#007aff', border: '1px solid rgba(0, 122, 255, 0.2)', borderRadius: '10px', padding: '8px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                      >
                        Ответить
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}