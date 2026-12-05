import { useNavigate } from 'react-router-dom';
import { useOffers } from './store/OffersContext';
import { ChevronRight } from 'lucide-react';

export default function OffersList() {
  const navigate = useNavigate();
  const { offers } = useOffers();

  return (
    <div style={{ padding: '16px', paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      <h2 style={{ margin: '0 0 20px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Мои заявки</h2>

      {offers.length === 0 ? (
        <p style={{ color: '#8e8e93', fontSize: '15px', textAlign: 'center', marginTop: '40px' }}>Вы пока не сделали ни одного предложения.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {offers.map((offer) => {
            const isAccepted = !!offer.acceptedResponseId;
            return (
              <div 
                key={offer.id} 
                onClick={() => navigate(`/offers/${offer.id}`)}
                style={{ 
                  backgroundColor: '#fff', 
                  padding: '16px', 
                  borderRadius: '16px', 
                  boxShadow: '0 2px 12px rgba(0,0,0,0.04)', 
                  opacity: isAccepted ? 0.8 : 1,
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 4px 0', fontSize: '16px', fontWeight: '600', color: '#000' }}>{offer.productTitle}</h3>
                  <p style={{ margin: 0, fontSize: '14px', color: '#8e8e93' }}>Ваша цена: <span style={{ fontWeight: '500', color: '#000' }}>{offer.budget.toLocaleString('ru-RU')} ₽</span></p>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {isAccepted ? (
                    <span style={{ fontSize: '12px', backgroundColor: '#e8f5e9', color: '#34c759', padding: '4px 8px', borderRadius: '8px', fontWeight: '600' }}>Сделка</span>
                  ) : (
                    <span style={{ fontSize: '12px', backgroundColor: '#e5e5ea', color: '#8e8e93', padding: '4px 8px', borderRadius: '8px', fontWeight: '600' }}>
                      {offer.responses?.length || 0} откл.
                    </span>
                  )}
                  <ChevronRight size={20} color="#c7c7cc" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}