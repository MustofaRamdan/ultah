import React, { useState, useCallback } from 'react';
import TypingEffect from './TypingEffect';
import './LoveCard.css';

const story = [
  "Untukmu...",
  "Di hari yang istimewa ini, ada sepenggal rasa yang ingin kusampaikan.",
  "Tentang betapa berharganya kehadiranmu dalam hidupku.",
  "Dan rasa syukur yang tak terhingga karena memilikimu.",
  "Selamat ulang tahun, cintaku."
];

const CARD_STATE = {
  CLOSED: 'CLOSED',
  OPENING: 'OPENING',
  TYPING: 'TYPING',
  WAITING: 'WAITING',
  REVEALED: 'REVEALED'
};

const LoveCard = () => {
  const [cardState, setCardState] = useState(CARD_STATE.CLOSED);
  const [storyIndex, setStoryIndex] = useState(0);

  const handleTypingComplete = useCallback(() => {
    if (storyIndex < story.length - 1) {
      setCardState(CARD_STATE.WAITING);
    } else {
      setCardState(CARD_STATE.REVEALED);
    }
  }, [storyIndex]);

  const handleClick = () => {
    switch (cardState) {
      case CARD_STATE.CLOSED:
        setCardState(CARD_STATE.OPENING);
        setTimeout(() => setCardState(CARD_STATE.TYPING), 1000); // Wait for card open animation
        break;
      case CARD_STATE.WAITING:
        setCardState(CARD_STATE.TYPING);
        setStoryIndex(prev => prev + 1);
        break;
      default:
        break;
    }
  };

  const isCardOpen = cardState !== CARD_STATE.CLOSED;
  const isPhotoVisible = cardState === CARD_STATE.REVEALED;
  const isTyping = cardState === CARD_STATE.TYPING;

  return (
    <div className="love-scene" onClick={handleClick}>
      <div className="floating-hearts">
        {[...Array(15)].map((_, i) => <div key={i} className="heart"></div>)}
      </div>
      <div className={`card-wrapper ${isCardOpen ? 'open' : ''}`}>
        <div className="card-front">
          <div className="front-content">
            <h1><span className="heart-icon">♥</span> Untukmu <span className="heart-icon">♥</span></h1>
            <p>Klik untuk membuka</p>
          </div>
        </div>
        <div className="card-inside">
          <div className="inside-content">
            <div className={`story-container ${isPhotoVisible ? 'hidden' : ''}`}>
              { (isTyping || cardState === CARD_STATE.WAITING) &&
                <TypingEffect 
                  key={storyIndex} 
                  text={story[storyIndex]} 
                  onComplete={handleTypingComplete} 
                />
              }
              <div className="divider"></div>
            </div>
            <div className={`photo-container ${isPhotoVisible ? 'visible' : ''}`}>
                <h3 className="person-name">Nadhifah Slavina</h3>
                <div className="heart-frame">
                    <img src="/photo.jpg" alt="" />
                </div>
                <h2>Happy Birthday!</h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoveCard;
