import React, { useEffect, useState } from 'react';
import './About.css';

const About = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.querySelector('.about-container');
      if (section && section.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setVisible(true);
      }
    };
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`about-container ${visible ? 'visible' : ''}`}>
      <div className="about-column left">
        <h2>Təcrübələr & Sertifikatlar</h2>
        <div className="experience-card">
          <h3>5+ il Peşəkar Təcrübə</h3>
          <p>Fotoqrafiya, retuş və işıqlandırma sahəsində 2019-dan bəri aktiv fəaliyyət.</p>
        </div>
        <div className="experience-card">
          <h3>Adobe Sertifikatı</h3>
          <p>Adobe Photoshop və Lightroom üzrə rəsmi təlim kurslarını bitirmişəm.</p>
        </div>
        <div className="experience-card">
          <h3>Event Çəkiliş Təcrübəsi</h3>
          <p>300+ toy, tədbir və kommersiya layihəsində iştirak.</p>
        </div>
      </div>

      <div className="about-column middle">
        <h2>İş Prosesi</h2>
        <div className="progress-item">
          <div className="progress-label">
            <span>1. Planlama və Müzakirə</span>
            <span>100%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill"></div></div>
        </div>

        <div className="progress-item">
          <div className="progress-label">
            <span>2. Çəkiliş Günü</span>
            <span>100%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill"></div></div>
        </div>

        <div className="progress-item">
          <div className="progress-label">
            <span>3. Redaktə və Retuş</span>
            <span>100%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill"></div></div>
        </div>

        <div className="progress-item">
          <div className="progress-label">
            <span>4. Təqdimat və Çatdırılma</span>
            <span>100%</span>
          </div>
          <div className="progress-bar"><div className="progress-fill"></div></div>
        </div>
      </div>

      <div className="about-column right">
        <h2>Statistikalar</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>500+</h3>
            <p>Uğurlu Layihə</p>
          </div>
          <div className="stat-card">
            <h3>300+</h3>
            <p>Məmnun Müştəri</p>
          </div>
          <div className="stat-card">
            <h3>50+</h3>
            <p>Tərəfdaş Brend</p>
          </div>
          <div className="stat-card">
            <h3>100%</h3>
            <p>Peşəkarlıq</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;


