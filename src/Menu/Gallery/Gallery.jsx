import React, { useEffect, useState } from 'react';
import './Gallery.css';


const galleryData = [
  {
    category: 'Toy',
    title: 'Açıq Hava Toyları',
    src: 'https://i.pinimg.com/736x/11/64/0d/11640d5ad21f7756af914bb1a0ffd93a.jpg',
  },
  {
    category: 'Toy',
    title: 'Qapalı Məkan Toyları',
    src: 'https://i.pinimg.com/1200x/2a/d6/e5/2ad6e569d9b6af91a4152917eaecc860.jpg',
  },
  {
    category: 'Toy',
    title: 'Nikah Mərasimləri',
    src: 'https://i.pinimg.com/736x/90/57/0a/90570aee812636eb28c13a8859678b0c.jpg',
  },
  {
    category: 'Portret',
    title: 'Studiyada Portret',
    src: 'https://i.pinimg.com/1200x/e7/75/6f/e7756fd97aee88e108f9dd134267ddae.jpg',
  },
  {
    category: 'Portret',
    title: 'Təbiətdə Portret',
    src: 'https://i.pinimg.com/1200x/02/91/77/0291779816f58b9c21c5b9f6a74c6c80.jpg',
  },
  {
    category: 'Portret',
    title: 'B&W Portret',
    src: 'https://i.pinimg.com/736x/aa/ea/75/aaea75e7a9d4a5686507f4b338cb2f71.jpg',
  },
  {
    category: 'Təbiət',
    title: 'Landscape',
    src: 'https://i.pinimg.com/736x/da/b0/d7/dab0d7d1444dc4bcd2ab22bd7c0c59c1.jpg',
  },
  {
    category: 'Təbiət',
    title: 'Street Photography',
    src: 'https://i.pinimg.com/1200x/11/b6/27/11b627385782a7c8d49357aed7a3f422.jpg',
  },
  {
    category: 'Kreativ',
    title: 'Rəng və Hiss',
    src: 'https://i.pinimg.com/736x/ad/85/5e/ad855e1606145a1608e34203be0f5f90.jpg',
  },
  {
    category: 'Reklam',
    title: 'Moda & Geyim',
    src: 'https://i.pinimg.com/1200x/ef/2c/c7/ef2cc71216d9e9a7bebffbf4bb02fa9d.jpg',
  },
  {
    category: 'B&W',
    title: 'Minimal Portret',
    src: 'https://i.pinimg.com/736x/62/85/7b/62857b21327da63c6ea4d5379f6621ab.jpg',
  },
  {
    category: 'Event',
    title: 'Korporativ Tədbir',
    src: 'https://i.pinimg.com/736x/74/e6/a9/74e6a93a7d2bd32b5c611131e51f1fd7.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Çəkiliş Arxası',
    src: 'https://i.pinimg.com/1200x/11/a5/2d/11a52db7f055a9dba45be4d6c27b3670.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Məhsul çəkilişləri',
    src: 'https://i.pinimg.com/736x/bb/8e/9c/bb8e9c11bf919dcf53716c66c573aea0.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Travel moments',
    src: 'https://i.pinimg.com/736x/a5/e6/fa/a5e6fa0d199d9e183bcdd19c217c938f.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Doğum günü çəkilişləri',
    src: 'https://i.pinimg.com/1200x/90/e0/fb/90e0fb6d2f266a5e8e3c4bf97030a403.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Qida çəkilişləri',
    src: 'https://i.pinimg.com/736x/66/7b/dd/667bdd9eeecd251dcc6df46ad8a8a3a9.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Brend marka çəkilişləri',
    src: 'https://i.pinimg.com/1200x/a0/08/c6/a008c6b4b1099fef08e3047d463d61fc.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Ailə portreti',
    src: 'https://i.pinimg.com/736x/4b/78/53/4b78533a8c07bc536db0e9b24e25fe61.jpg',
  },
  {
    category: 'Behind the Scenes',
    title: 'Yemək çəkilişləri',
    src: 'https://i.pinimg.com/736x/c4/fb/99/c4fb997dc92253fa233fb0f0c8c273f8.jpg',
  },
];

const Gallery = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  
  useEffect(() => {
    const handleScroll = () => {
      const trigger = window.innerHeight * 0.9;

      galleryData.forEach((_, idx) => {
        const item = document.getElementById(`gallery-item-${idx}`);
        if (item && !visibleItems.includes(idx)) {
          const top = item.getBoundingClientRect().top;
          if (top < trigger) {
            setVisibleItems((prev) => [...prev, idx]);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, [visibleItems]);
  return (
    <div className="gallery-container">
      <h1 className="gallery-title">Portfel</h1>

      <div className="gallery-grid">
        {galleryData.map((item, idx) => (
          <div
            key={idx}
            id={`gallery-item-${idx}`}
            className={`gallery-item ${visibleItems.includes(idx) ? 'visible' : ''}`}
          >
            <img src={item.src} alt={item.title} loading="lazy" />
            <div className="overlay">
              <h3>{item.title}</h3>
              <p>{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
