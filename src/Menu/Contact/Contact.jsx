import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const [visibleLeft, setVisibleLeft] = useState(false);
  const [visibleRight, setVisibleRight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const trigger = window.innerHeight * 0.9;

      if (leftRef.current && leftRef.current.getBoundingClientRect().top < trigger) {
        setVisibleLeft(true);
      }
      if (rightRef.current && rightRef.current.getBoundingClientRect().top < trigger) {
        setVisibleRight(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // səhifə açıldıqda yoxlama
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="contact-container">
      {/* LEFT - FORM */}
      <div
        ref={leftRef}
        className={`contact-left ${visibleLeft ? 'visible' : ''}`}
      >
        <h2>Bizimlə əlaqə</h2>
        <form className="contact-form">
          <input type="text" placeholder="Adınız" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Mesajınız"></textarea>
          <div className="contact-buttons">
            <button type="submit" className="send-btn">Göndər</button>
            <a
              href="https://wa.me/0513562838"
              target="_blank"
              rel="noreferrer"
              className="whatsapp-btn"
            >
              WhatsApp
            </a>
          </div>
        </form>
      </div>

      {/* RIGHT - CONTACT INFO */}
      <div
        ref={rightRef}
        className={`contact-right ${visibleRight ? 'visible' : ''}`}
      >
        <h2>Əlaqə məlumatları</h2>
        <p><strong>Telefon:</strong> +994 50 123 45 67</p>
        <p><strong>Email:</strong> example@email.com</p>
        <p><strong>Ünvan:</strong> Bakı, Azərbaycan</p>

        <h3>Sosial Şəbəkələr</h3>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">Tiktok</a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
