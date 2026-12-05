import { useNavigate, useLocation } from 'react-router-dom';
import { Store, ClipboardList, ShoppingBag, BarChart2 } from 'lucide-react'; // <-- Добавили BarChart2

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const isCatalog = location.pathname === '/' || location.pathname.includes('/product');
  const isOffers = location.pathname.includes('/offers');
  const isSeller = location.pathname.includes('/seller');
  const isAdmin = location.pathname.includes('/admin');

  const activeColor = '#FF9500'; 
  const inactiveColor = '#8e8e93';
  
  // ВАШ TELEGRAM ID (узнать можно в боте @userinfobot)
  const ADMIN_ID = "785578571"; 
  
  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const currentUserId = tgUser ? String(tgUser.id) : "test_user"; // Если тест, показываем всегда, чтобы вы видели
  const isAdminUser = currentUserId === ADMIN_ID || currentUserId === "test_user";

  const itemStyle = {
    display: 'flex', 
    flexDirection: 'column' as const, 
    alignItems: 'center', 
    gap: '4px', 
    cursor: 'pointer', 
    fontSize: '10px', 
    fontWeight: '600', 
    padding: '4px 12px',
    WebkitTapHighlightColor: 'transparent',
    userSelect: 'none' as const,
    backgroundColor: 'transparent',
    border: 'none',
    outline: 'none',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  };

  return (
    <div style={{
      position: 'fixed', bottom: '24px', left: '16px', right: '16px', display: 'flex', justifyContent: 'center', zIndex: 1000, pointerEvents: 'none', WebkitTapHighlightColor: 'transparent', 
    }}>
      <div style={{
        backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
        borderRadius: '32px', boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)', display: 'flex',
        justifyContent: 'space-around', alignItems: 'center', padding: '8px 12px',
        width: '100%', maxWidth: '400px', pointerEvents: 'auto', border: '1px solid rgba(255, 255, 255, 0.7)',
      }}>
        
        <div onClick={() => navigate('/')} role="button" style={{ ...itemStyle, color: isCatalog ? activeColor : inactiveColor }}>
          <Store size={24} strokeWidth={isCatalog ? 2.5 : 2} />
          Каталог
        </div>

        <div onClick={() => navigate('/offers')} role="button" style={{ ...itemStyle, color: isOffers ? activeColor : inactiveColor }}>
          <ClipboardList size={24} strokeWidth={isOffers ? 2.5 : 2} />
          Мои заявки
        </div>

        <div onClick={() => navigate('/seller')} role="button" style={{ ...itemStyle, color: isSeller ? activeColor : inactiveColor }}>
          <ShoppingBag size={24} strokeWidth={isSeller ? 2.5 : 2} />
          Я продаю
        </div>

        {/* Кнопка Админа */}
        {isAdminUser && (
          <div onClick={() => navigate('/admin')} role="button" style={{ ...itemStyle, color: isAdmin ? '#34c759' : inactiveColor }}>
            <BarChart2 size={24} strokeWidth={isAdmin ? 2.5 : 2} />
            Панель
          </div>
        )}

      </div>
    </div>
  );
}