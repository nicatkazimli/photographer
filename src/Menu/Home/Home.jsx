import React, { useState, useEffect } from 'react';
import './Home.css';

const leftAccordionData = [
  { title: 'Portret Çəkilişləri', desc: 'Fərdi portret çəkilişləri.' },
  { title: 'Toy Fotoqrafiyası', desc: 'Xatirə dolu toy çəkilişləri.' },
  { title: 'Redaktə və Retuş', desc: 'Fotoşəkillərin peşəkar redaktəsi.' },
  { title: 'Kreativ Retuş', desc: 'Yaradıcı retuş və effektlər.' },
];

const rightAccordionData = [
  { title: 'Portret Planlama', desc: 'Hər portret çəkilişi üçün detallı plan hazırlanır.' },
  { title: 'Təşkilat', desc: 'Çəkiliş günü hər şey koordinasiya olunur.' },
  { title: 'Retuş Strategiyaları', desc: 'Retuş və redaktə ilə unikal effektlər tətbiq olunur.' },
  { title: 'Kreativ Çəkilişlər', desc: 'Yaradıcı və fərqli fotoqrafik ideyalar tətbiq olunur.' },
];

const servicesData = [
  {
    title: 'Studiyada Çəkilişlər',
    desc: 'Peşəkar işıqlandırma və fonlarla fərdi və kommersiya çəkilişləri.',
  },
  {
    title: 'Açıq Havadə Foto Sessiyalar',
    desc: 'Təbiət və şəhər mənzərələrində, istədiyiniz lokasiyada kreativ çəkilişlər.',
  },
  {
    title: 'Event və Tədbir Fotoqrafiyası',
    desc: 'Toy, nişan, korporativ və digər tədbirlər üçün canlı, emosional çəkilişlər.',
  },
  {
    title: 'Professional Redaktə və Retuş',
    desc: 'Fotoşəkillərin rəng, işıq və detallarda incə redaktəsi.',
  },
];

const Home = () => {
  const [activeLeft, setActiveLeft] = useState(null);
  const [activeRight, setActiveRight] = useState(null);
  const [imageVisible, setImageVisible] = useState(false);
  const [skillsVisible, setSkillsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const img = document.querySelector('.left-image');
      const skills = document.querySelector('.skills-section');
      const trigger = window.innerHeight * 0.9;

      if (img && img.getBoundingClientRect().top < trigger) setImageVisible(true);
      if (skills && skills.getBoundingClientRect().top < trigger) setSkillsVisible(true);
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="home-container">
      {/* SOL SECTION */}
      <div className="left-column">
        <h1 className="home-title">Jamal Photography</h1>

        <div className="left-accordion-image">
          <div className="left-accordion">
            {leftAccordionData.map((item, idx) => (
              <div key={idx} className="card" onClick={() => setActiveLeft(idx === activeLeft ? null : idx)}>
                <h4>{item.title}</h4>
                {activeLeft === idx && <p className="card-desc">{item.desc}</p>}
              </div>
            ))}
          </div>

          <img
            src="https://i.pinimg.com/736x/2a/06/69/2a0669a568761beb4deefc338f161432.jpg"
            alt="Fotoqraf"
            className={`left-image ${imageVisible ? 'visible' : ''}`}
          />
        </div>

        <div className="services-section">
          <h2 className="services-title">Servislər</h2>
          <div className="services-grid">
            {servicesData.map((service, index) => (
              <div className="service-card" key={index}>
                
                <div className="service-info">
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="right-column">
        <div className="right-accordion-row">
          {rightAccordionData.map((item, idx) => (
            <div key={idx} className="top-card" onClick={() => setActiveRight(idx === activeRight ? null : idx)}>
              <h4>{item.title}</h4>
              {activeRight === idx && <p className="top-card-desc">{item.desc}</p>}
            </div>
          ))}
        </div>

        <div className={`skills-section ${skillsVisible ? 'visible' : ''}`}>
          <h2> Bacarıqlarım</h2>
          <div className="skills-circles">
            <div className="skill-circle">
              <svg>
                <circle cx="50" cy="50" r="45"></circle>
                <circle className="progress photography" cx="50" cy="50" r="45"></circle>
              </svg>
              <span>Fotoqrafiya</span>
            </div>
            <div className="skill-circle">
              <svg>
                <circle cx="50" cy="50" r="45"></circle>
                <circle className="progress editing" cx="50" cy="50" r="45"></circle>
              </svg>
              <span>Redaktə</span>
            </div>
            <div className="skill-circle">
              <svg>
                <circle cx="50" cy="50" r="45"></circle>
                <circle className="progress creativity" cx="50" cy="50" r="45"></circle>
              </svg>
              <span>Yaradıcılıq</span>
            </div>
          </div>
        </div>
<div className={`gear-section ${skillsVisible ? 'visible' : ''}`}>
  <h2>Avadanlıqlarım</h2>
  <div className="gear-list">
    <div className="gear-item">
      <div className="gear-label">
        <span>Canon EOS R6 Kamera</span>
        <span>100%</span>
      </div>
      <div className="gear-bar">
        <div className="gear-progress"></div>
      </div>
    </div>

    <div className="gear-item">
      <div className="gear-label">
        <span>Sigma 85mm f/1.4 Obyektiv</span>
        <span>100%</span>
      </div>
      <div className="gear-bar">
        <div className="gear-progress"></div>
      </div>
    </div>

    <div className="gear-item">
      <div className="gear-label">
        <span>Godox AD600 İşıqlandırma</span>
        <span>100%</span>
      </div>
      <div className="gear-bar">
        <div className="gear-progress"></div>
      </div>
    </div>

    <div className="gear-item">
      <div className="gear-label">
        <span>DJI Mavic Air Dron</span>
        <span>100%</span>
      </div>
      <div className="gear-bar">
        <div className="gear-progress"></div>
      </div>
    </div>
  </div>
</div>

      </div>
    </div>
  );
};

export default Home;
