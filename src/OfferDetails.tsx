import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Trash2 } from 'lucide-react';
import { useOffers } from './store/OffersContext';

export default function OfferDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { offers, acceptResponse, deleteOffer } = useOffers();
  
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const offer = offers.find((o) => String(o.id) === String(id));

  if (!offer) return <div style={{ padding: '20px', textAlign: 'center', color: '#8e8e93' }}>Заявка не найдена</div>;

  const isAccepted = !!offer.acceptedResponseId;

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    setShowConfirm(false);
    setIsDeleting(true);
    await deleteOffer(offer.id);
    navigate('/offers');
  };

  return (
    <div style={{ padding: '16px', paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh', position: 'relative' }}>
      
      <button onClick={() => navigate('/offers')} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#007aff', fontSize: '16px', padding: 0, marginBottom: '16px', cursor: 'pointer' }}>
        <ChevronLeft size={20} /> Назад
      </button>
      
      <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        <h2 style={{ margin: '0 0 16px 0', fontSize: '22px', fontWeight: '700', letterSpacing: '-0.5px' }}>{offer.productTitle}</h2>

        <div style={{ marginBottom: '20px', backgroundColor: '#f2f2f7', padding: '16px', borderRadius: '12px' }}>
          <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#8e8e93' }}>Ваше предложение:</p>
          <p style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: 'bold', color: '#000' }}>{offer.budget.toLocaleString('ru-RU')} ₽</p>
          <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>Срок действия: {offer.days} дн.</p>
        </div>

        {isAccepted && offer.responses.find(r => String(r.id) === String(offer.acceptedResponseId)) ? (
          <div style={{ marginTop: '16px' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '15px', fontWeight: '600', color: '#34c759' }}>✅ Сделка заключена</p>
            <div style={{ backgroundColor: '#e8f5e9', padding: '16px', borderRadius: '12px' }}>
              <p style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold' }}>{offer.responses.find(r => String(r.id) === String(offer.acceptedResponseId))?.price.toLocaleString('ru-RU')} ₽</p>
              <p style={{ margin: 0, fontSize: '14px', color: '#8e8e93' }}>Продавец: {offer.responses.find(r => String(r.id) === String(offer.acceptedResponseId))?.seller_name}</p>
            </div>
          </div>
        ) : (
          <div style={{ marginTop: '16px' }}>
            <p style={{ margin: '0 0 12px 0', fontSize: '15px', fontWeight: '600' }}>Предложения продавцов:</p>
            {offer.responses && offer.responses.length > 0 ? (
              offer.responses.map((resp) => (
                <div key={resp.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f2f2f7', padding: '12px', borderRadius: '12px', marginBottom: '8px' }}>
                  <div>
                    <p style={{ margin: '0 0 2px 0', fontSize: '16px', fontWeight: '600' }}>{resp.price.toLocaleString('ru-RU')} ₽</p>
                    <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>Продавец: {resp.seller_name || 'Без имени'}</p>
                  </div>
                  <button 
                    onClick={() => acceptResponse(offer.id, String(resp.id))} 
                    style={{ backgroundColor: '#34c759', color: 'white', border: 'none', borderRadius: '10px', padding: '8px 16px', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
                  >
                    Принять
                  </button>
                </div>
              ))
            ) : (
              <p style={{ color: '#8e8e93', fontSize: '14px' }}>Пока нет предложений. Ожидайте.</p>
            )}

            {!isAccepted && (
              <button 
                onClick={handleDeleteClick}
                disabled={isDeleting}
                style={{ 
                  marginTop: '24px', 
                  width: '100%', 
                  backgroundColor: isDeleting ? '#e5e5ea' : 'rgba(255, 59, 48, 0.1)', 
                  border: '1px solid rgba(255, 59, 48, 0.2)', 
                  color: isDeleting ? '#8e8e93' : '#ff3b30', 
                  borderRadius: '12px', 
                  padding: '14px', 
                  fontSize: '15px', 
                  fontWeight: '600',
                  cursor: isDeleting ? 'default' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {isDeleting ? 'Удаление...' : <><Trash2 size={18} /> Отменить и удалить заявку</>}
              </button>
            )}
          </div>
        )}
      </div>

      {/* НОВОЕ МОДАЛЬНОЕ ОКНО В СТИЛЕ СТЕКЛА */}
      {showConfirm && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.3)', // Затемнение фона
          backdropFilter: 'blur(4px)', // Легкое размытие заднего плана
          WebkitBackdropFilter: 'blur(4px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '20px'
        }}>
          <div style={{
            // Стиль "жидкое стекло" (как нижняя панель)
            backgroundColor: 'rgba(255, 255, 255, 0.4)',
            backdropFilter: 'blur(25px) saturate(180%)',
            WebkitBackdropFilter: 'blur(25px) saturate(180%)',
            borderRadius: '24px',
            padding: '24px',
            width: '100%',
            maxWidth: '320px',
            textAlign: 'center',
            boxShadow: '0 10px 40px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.05)',
            border: '1px solid rgba(255, 255, 255, 0.8)', // Светлая окантовка
          }}>
            <h3 style={{ margin: '0 0 8px 0', fontSize: '18px', fontWeight: '700', color: '#000' }}>Удалить заявку?</h3>
            <p style={{ margin: '0 0 24px 0', fontSize: '14px', color: '#333', lineHeight: '1.4' }}>
              Заявка и все ответы продавцов будут удалены. Это действие нельзя отменить.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => setShowConfirm(false)}
                style={{
                  flex: 1, padding: '14px', borderRadius: '14px', border: '1px solid rgba(0,0,0,0.1)',
                  backgroundColor: 'rgba(255, 255, 255, 0.5)', color: '#000', fontSize: '15px', fontWeight: '600', cursor: 'pointer'
                }}
              >
                Отмена
              </button>
              <button 
                onClick={confirmDelete}
                style={{
                  flex: 1, padding: '14px', borderRadius: '14px', border: 'none',
                  backgroundColor: '#ff3b30', color: '#fff', fontSize: '15px', fontWeight: '600', cursor: 'pointer',
                  boxShadow: '0 4px 12px rgba(255, 59, 48, 0.3)'
                }}
              >
                Удалить
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}