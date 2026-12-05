import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

interface ImageViewerProps {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}

export default function ImageViewer({ images, initialIndex, onClose }: ImageViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [mode, setMode] = useState<'swipe' | 'zoom'>('swipe');
  
  const [isDragging, setIsDragging] = useState(false);
  const [deltaX, setDeltaX] = useState(0);
  const touchStartX = useRef(0);
  
  const dragStartPos = useRef({ x: 0, y: 0 });
  const initialDistance = useRef(0);
  const initialScale = useRef(1);
  const [isMultiTouch, setIsMultiTouch] = useState(false);
  
  // Ref для картинки, чтобы знать её реальные размеры
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'auto'; };
  }, []);

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setMode('swipe');
  };

  const getDistance = (touch1: React.Touch, touch2: React.Touch) => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      setIsMultiTouch(true);
      setMode('zoom');
      setIsDragging(false);
      setDeltaX(0);
      initialDistance.current = getDistance(e.touches[0], e.touches[1]);
      initialScale.current = scale;
    } 
    else if (e.touches.length === 1) {
      setIsMultiTouch(false);
      if (mode === 'swipe') {
        touchStartX.current = e.touches[0].clientX;
        setIsDragging(true);
      } else {
        dragStartPos.current = { 
          x: e.touches[0].clientX - position.x, 
          y: e.touches[0].clientY - position.y 
        };
        setIsDragging(true);
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const currentDistance = getDistance(e.touches[0], e.touches[1]);
      let newScale = (currentDistance / initialDistance.current) * initialScale.current;
      newScale = Math.min(Math.max(newScale, 1), 3);
      setScale(newScale);

      if (newScale === 1) {
        setMode('swipe');
        setPosition({ x: 0, y: 0 });
      } else {
        // Если изменили масштаб, нужно пересчитать допустимые границы
        // и притянуть картинку к центру, если она вылезла за края
        clampPosition(position.x, position.y, newScale);
      }
    } 
    else if (e.touches.length === 1 && isDragging) {
      if (mode === 'swipe') {
        setDeltaX(e.touches[0].clientX - touchStartX.current);
      } else {
        let newX = e.touches[0].clientX - dragStartPos.current.x;
        let newY = e.touches[0].clientY - dragStartPos.current.y;
        
        // ОГРАНИЧИВАЕМ СДВИГ
        const clamped = clampPosition(newX, newY, scale);
        setPosition(clamped);
      }
    }
  };

  // Функция для вычисления границ
  const clampPosition = (x: number, y: number, currentScale: number) => {
    if (!imgRef.current) return { x, y };
    
    const img = imgRef.current;
    
    // Размеры картинки на экране (без учета scale)
    const imgWidth = img.clientWidth;
    const imgHeight = img.clientHeight;
    
    // Размеры экрана
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    
    // Насколько картинка увеличилась
    const scaledWidth = imgWidth * currentScale;
    const scaledHeight = imgHeight * currentScale;
    
    // Если увеличенная картинка меньше экрана — она не должна сдвигаться вообще
    // (или может, но в пределах экрана)
    let maxX = Math.max(0, (scaledWidth - screenWidth) / 2);
    let maxY = Math.max(0, (scaledHeight - screenHeight) / 2);
    
    // Ограничиваем координаты
    const clampedX = Math.min(Math.max(x, -maxX), maxX);
    const clampedY = Math.min(Math.max(y, -maxY), maxY);
    
    return { x: clampedX, y: clampedY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.touches.length === 0) {
      setIsDragging(false);
      
      if (mode === 'swipe' && !isMultiTouch) {
        if (deltaX < -50 && currentIndex < images.length - 1) {
          setCurrentIndex(currentIndex + 1);
          resetZoom();
        } else if (deltaX > 50 && currentIndex > 0) {
          setCurrentIndex(currentIndex - 1);
          resetZoom();
        }
        setDeltaX(0);
      } 
      else if (mode === 'zoom' && scale <= 1.05) {
        setScale(1);
        setPosition({ x: 0, y: 0 });
        setMode('swipe');
      }
    }
  };

  const handleDoubleTap = () => {
    if (scale === 1) {
      setScale(2.5);
      setMode('zoom');
      setPosition({ x: 0, y: 0 });
    } else {
      resetZoom();
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.95)',
      zIndex: 3000,
      display: 'flex',
      flexDirection: 'column',
      touchAction: 'none',
    }}>
      <div style={{ padding: '16px', display: 'flex', justifyContent: 'flex-end', zIndex: 10 }}>
        <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
          <X size={24} />
        </button>
      </div>

      <div 
        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onDoubleClick={handleDoubleTap}
      >
        <div style={{
          display: 'flex',
          height: '100%',
          width: '100%',
          transition: (isDragging || deltaX !== 0 || scale > 1) ? 'none' : 'transform 0.4s ease-out',
          transform: `translateX(calc(-${currentIndex * 100}% + ${deltaX}px))`,
        }}>
          {images.map((img, idx) => {
            const isCurrent = idx === currentIndex;
            
            return (
              <div key={idx} style={{ width: '100%', height: '100%', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img 
                  ref={isCurrent ? imgRef : null} // Привязываем ref только к активной картинке
                  src={img} 
                  alt="Product" 
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    transform: isCurrent ? `scale(${scale}) translate(${position.x / scale}px, ${position.y / scale}px)` : 'scale(1)',
                    transition: isDragging ? 'none' : 'transform 0.2s ease-out',
                    cursor: scale > 1 ? 'grab' : 'pointer',
                    pointerEvents: 'none'
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', padding: '20px', opacity: mode === 'zoom' ? 0 : 1, transition: 'opacity 0.3s' }}>
        {images.map((_, idx) => (
          <div 
            key={idx} 
            onClick={() => {
              if (mode === 'swipe') {
                setCurrentIndex(idx);
                resetZoom();
              }
            }}
            style={{ 
              width: '8px', height: '8px', borderRadius: '50%', cursor: 'pointer',
              backgroundColor: idx === currentIndex ? '#fff' : 'rgba(255,255,255,0.3)' 
            }} 
          />
        ))}
      </div>
    </div>
  );
}