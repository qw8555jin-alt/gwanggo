"use client";

import React, { useState, useEffect, useRef } from 'react';
import './PortfolioCoverflow.css';

export interface PortfolioItem {
  id: string;
  title: string;
  image?: string;
  video?: string;
  fallbackClass?: string;
}

interface PortfolioCoverflowProps {
  items: PortfolioItem[];
  autoPlayInterval?: number; // In milliseconds, default 5000
}

export default function PortfolioCoverflow({ items, autoPlayInterval = 5000 }: PortfolioCoverflowProps) {
  const [activeIndex, setActiveIndex] = useState(2); // Start at the middle item if 5 items
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const totalItems = items.length;

  const startAutoPlay = () => {
    stopAutoPlay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalItems);
    }, autoPlayInterval);
  };

  const stopAutoPlay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [totalItems, autoPlayInterval]);

  const handleItemClick = (index: number) => {
    setActiveIndex(index);
    startAutoPlay(); // Reset timer on manual interaction
  };

  const getClassName = (index: number) => {
    if (index === activeIndex) return 'active';
    
    // Calculate distance accounting for wrap-around
    let diff = index - activeIndex;
    if (diff < -Math.floor(totalItems / 2)) diff += totalItems;
    if (diff > Math.floor(totalItems / 2)) diff -= totalItems;

    if (diff === -1) return 'prev-1';
    if (diff === -2) return 'prev-2';
    if (diff === 1) return 'next-1';
    if (diff === 2) return 'next-2';
    
    return diff < 0 ? 'hidden-left' : 'hidden-right';
  };

  if (!items || items.length === 0) return null;

  return (
    <div 
      className="coverflow-container"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      <div className="coverflow-wrapper">
        {items.map((item, index) => {
          const className = getClassName(index);
          return (
            <div
              key={item.id}
              className={`coverflow-item ${className} ${item.fallbackClass || ''}`}
              onClick={() => handleItemClick(index)}
            >
              {item.video ? (
                <video 
                  src={item.video} 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '16px', pointerEvents: 'none' }}
                />
              ) : item.image ? (
                <img src={item.image} alt={item.title} />
              ) : (
                <div className="mockup-text">{item.title}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
