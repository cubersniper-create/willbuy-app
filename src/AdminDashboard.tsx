import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Users, ShoppingBag, CheckCircle } from 'lucide-react';

interface Stats {
  offers: { count: number; sum: number };
  responses: { count: number; sum: number };
  deals: { count: number; sum: number };
  recentOffers: { product_title: string; budget: number; created_at: string }[];
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error('Ошибка загрузки статистики:', error);
      }
    };
    fetchStats();
  }, []);

  if (!stats) return <div style={{ padding: '20px', textAlign: 'center' }}>Загрузка данных...</div>;

  return (
    <div style={{ paddingBottom: '100px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      <div style={{ padding: '16px 20px' }}>
        <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', background: 'none', border: 'none', color: '#007aff', fontSize: '16px', padding: 0, cursor: 'pointer' }}>
          <ChevronLeft size={20} /> Назад
        </button>
      </div>

      <div style={{ padding: '0 20px' }}>
        <h2 style={{ margin: '0 0 20px 0', fontSize: '28px', fontWeight: '700', letterSpacing: '-0.5px' }}>Панель платформы</h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
          
          <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <Users size={20} color="#007aff" style={{ marginBottom: '8px' }} />
            <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>Заявок от покупателей</p>
            <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '700' }}>{stats.offers.count} шт.</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#34c759' }}>на {stats.offers.sum.toLocaleString('ru-RU')} ₽</p>
          </div>

          <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
            <ShoppingBag size={20} color="#FF9500" style={{ marginBottom: '8px' }} />
            <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>Ответов от продавцов</p>
            <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '700' }}>{stats.responses.count} шт.</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: '#FF9500' }}>на {stats.responses.sum.toLocaleString('ru-RU')} ₽</p>
          </div>

          <div style={{ backgroundColor: '#fff', padding: '16px', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', gridColumn: 'span 2' }}>
            <CheckCircle size={20} color="#34c759" style={{ marginBottom: '8px' }} />
            <p style={{ margin: 0, fontSize: '13px', color: '#8e8e93' }}>Заключено сделок</p>
            <h3 style={{ margin: '4px 0 0 0', fontSize: '24px', fontWeight: '700' }}>{stats.deals.count} шт.</h3>
            <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: '#34c759', fontWeight: '600' }}>Объем: {stats.deals.sum.toLocaleString('ru-RU')} ₽</p>
          </div>

        </div>

        <h3 style={{ margin: '0 0 12px 0', fontSize: '18px', fontWeight: '600' }}>Последние заявки</h3>
        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          {stats.recentOffers.length === 0 ? (
            <p style={{ margin: 0, color: '#8e8e93' }}>Пока нет заявок.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {stats.recentOffers.map((offer, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: idx !== stats.recentOffers.length - 1 ? '1px solid #f2f2f7' : 'none', paddingBottom: '12px' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>{offer.product_title}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#8e8e93' }}>{new Date(offer.created_at).toLocaleString('ru-RU')}</p>
                  </div>
                  <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#007aff' }}>{offer.budget.toLocaleString('ru-RU')} ₽</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}