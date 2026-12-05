'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

const heroImages = [
  '/images/hero-living.jpg',
  '/images/inspiration-bathroom.jpg',
  '/images/inspiration-commercial.jpg',
  '/images/about-samples.jpg',
]

export function HeroSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="absolute inset-0">
      {heroImages.map((src, index) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <Image
            src={src}
            alt="Interior design with premium tiles"
            fill
            priority={index === 0}
            sizes="100vw"
            quality={85}
            className="object-cover"
            onLoad={() => index === 0 && setIsLoaded(true)}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/50 via-primary/30 to-primary/60" />
    </div>
  )
}
