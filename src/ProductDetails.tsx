import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check, Shield, TrendingDown, Users } from 'lucide-react';
import { products } from './data/products';
import ImageViewer from './ImageViewer';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === Number(id));
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  
  // Состояния для свайпа
  const [startX, setStartX] = useState(0);
  const [deltaX, setDeltaX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  // Автопрокрутка (4 секунды ожидания, 2 секунды анимации)
  useEffect(() => {
    if (!isAutoPlaying || !product || isDragging) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % product.images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, product, isDragging]);

  if (!product) return <div style={{ padding: '20px', textAlign: 'center' }}>Товар не найден</div>;

  // Обработчики свайпа
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
    setIsAutoPlaying(false); // Останавливаем автопрокрутку при касании
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX;
    
    // Добавляем сопротивление, если свайпаем за пределы
    if ((currentIndex === 0 && diff > 0) || (currentIndex === product.images.length - 1 && diff < 0)) {
      setDeltaX(diff * 0.3);
    } else {
      setDeltaX(diff);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    
    // Если свайпнули больше чем на 50px, переключаем картинку
    if (deltaX < -50 && currentIndex < product.images.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else if (deltaX > 50 && currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
    
    setDeltaX(0);
    
    // Возобновляем автопрокрутку через 5 секунд после ручного свайпа
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  // Нажатие на картинку (зум)
  const handleImageClick = () => {
    // Если мы свайпали (сдвиг был), то не открываем зум
    if (Math.abs(deltaX) < 10) {
      setIsViewerOpen(true);
    }
  };

  return (
    <div style={{ paddingBottom: '160px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif', backgroundColor: '#f2f2f7', minHeight: '100vh' }}>
      
      <div style={{ position: 'absolute', top: '16px', left: '16px', zIndex: 10 }}>
        <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', background: 'rgba(255,255,255,0.8)', border: 'none', backdropFilter: 'blur(10px)', color: '#000', fontSize: '16px', padding: '8px 12px', borderRadius: '20px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <ChevronLeft size={20} /> Назад
        </button>
      </div>

      {/* КАРУСЕЛЬ */}
      <div style={{ 
        position: 'relative', width: '100%', height: '400px', backgroundColor: '#fff', overflow: 'hidden' 
      }}>
        <div style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          // Если тянем пальцем — анимации нет (isDragging), если отпустили — плавный сдвиг
          transition: isDragging ? 'none' : 'transform 0.4s ease-out',
          transform: `translateX(calc(-${currentIndex * 100}% + ${deltaX}px))`,
        }}>
          {product.images.map((img, idx) => (
            <div 
              key={idx} 
              style={{ width: '100%', height: '100%', flexShrink: 0 }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onClick={handleImageClick}
            >
              <img 
                src={img} 
                alt={`${product.title} ${idx}`} 
                style={{ width: '100%', height: '100%', objectFit: 'cover', cursor: 'pointer', pointerEvents: 'none' }} 
              />
            </div>
          ))}
        </div>

        {/* Точки пагинации */}
        <div style={{ position: 'absolute', bottom: '20px', left: '0', right: '0', display: 'flex', justifyContent: 'center', gap: '8px', zIndex: 10 }}>
          {product.images.map((_, idx) => (
            <div 
              key={idx} 
              onClick={() => setCurrentIndex(idx)}
              style={{ 
                width: '8px', height: '8px', borderRadius: '50%', cursor: 'pointer',
                backgroundColor: idx === currentIndex ? '#007aff' : 'rgba(255,255,255,0.8)',
                boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
                transition: 'background-color 0.3s'
              }} 
            />
          ))}
        </div>
      </div>

      {/* Информация */}
      <div style={{ padding: '20px', backgroundColor: '#f2f2f7' }}>
        <h1 style={{ margin: '0 0 8px 0', fontSize: '24px', fontWeight: '700', letterSpacing: '-0.5px' }}>{product.title}</h1>
        
        <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          <span style={{ fontSize: '12px', backgroundColor: '#e8f5e9', color: '#34c759', padding: '4px 8px', borderRadius: '8px', fontWeight: '600' }}>
            {product.availability}
          </span>
          <span style={{ fontSize: '12px', backgroundColor: '#e5e5ea', color: '#000', padding: '4px 8px', borderRadius: '8px', fontWeight: '600' }}>
            {product.deliveryDays}
          </span>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <p style={{ margin: '0 0 4px 0', fontSize: '13px', color: '#8e8e93' }}>Цены в магазинах:</p>
          <p style={{ margin: '0 0 12px 0', fontSize: '20px', fontWeight: '600' }}>{product.marketMin.toLocaleString('ru-RU')} – {product.marketMax.toLocaleString('ru-RU')} ₽</p>
          <div style={{ backgroundColor: '#e8f5e9', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingDown size={20} color="#34c759" />
            <div>
              <p style={{ margin: 0, fontSize: '12px', color: '#34c759', fontWeight: '600' }}>Рекомендуемая цена:</p>
              <p style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#2e7d32' }}>от {product.minPrice.toLocaleString('ru-RU')} ₽</p>
            </div>
          </div>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', marginBottom: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600' }}>Характеристики</h3>
          <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {product.features.map((feature, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#333' }}>
                <Check size={18} color="#34c759" /> {feature}
              </li>
            ))}
            <li style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#333' }}>
              <Shield size={18} color="#34c759" /> Официальная гарантия
            </li>
          </ul>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
          <h3 style={{ margin: '0 0 12px 0', fontSize: '16px', fontWeight: '600' }}>Статистика на площадке</h3>
          <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ flex: 1, backgroundColor: '#f2f2f7', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
              <Users size={20} color="#8e8e93" style={{ margin: '0 auto 4px auto' }} />
              <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>124</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#8e8e93' }}>заявок</p>
            </div>
            <div style={{ flex: 1, backgroundColor: '#f2f2f7', padding: '12px', borderRadius: '12px', textAlign: 'center' }}>
              <TrendingDown size={20} color="#8e8e93" style={{ margin: '0 auto 4px auto' }} />
              <p style={{ margin: 0, fontSize: '18px', fontWeight: 'bold' }}>8%</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#8e8e93' }}>средняя скидка</p>
            </div>
          </div>
        </div>
      </div>

      {/* Кнопка */}
      <div style={{ position: 'fixed', bottom: '95px', left: '0', right: '0', display: 'flex', justifyContent: 'center', zIndex: 1000, pointerEvents: 'none' }}>
        <button
          onClick={() => navigate(`/trade/${product.id}`)}
          style={{
            pointerEvents: 'auto',
            backgroundColor: 'rgba(0, 122, 255, 0.15)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            color: '#007aff',
            border: '1px solid rgba(255, 255, 255, 0.7)',
            borderRadius: '30px',
            padding: '14px 28px',
            fontSize: '16px',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(0, 122, 255, 0.15)',
          }}
        >
          Предложить свою цену
        </button>
      </div>

      {isViewerOpen && (
        <ImageViewer 
          images={product.images} 
          initialIndex={currentIndex} 
          onClose={() => setIsViewerOpen(false)} 
        />
      )}

    </div>
  );
}