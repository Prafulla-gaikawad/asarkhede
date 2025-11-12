import { useState, useEffect } from 'react';
import { useHomeData } from '../hooks/useHomeData';
import gavImage from '../images/gav.jpg'; // Fallback image
import backImage from '../images/back.jpg';

const Hero = () => {
  const { data, loading } = useHomeData();
  const language = 'mr'; // Default to Marathi, can be made dynamic later
  const [imageError, setImageError] = useState(false);

  // Get hero data from API or use fallback
  const heroData = data?.hero;
  // If image is a relative URL from API, construct full URL, otherwise use as-is
  const heroImageUrl = heroData?.image;
  
  const getImageUrl = (url) => {
    if (!url) return backImage;
    if (url.startsWith('http')) return url;
    
    // API returns URLs like "/api/images/..." 
    // VITE_API_BASE_URL is "http://localhost:5000/api"
    // So we need to remove /api from base URL if URL already starts with /api
    const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
    let finalUrl;
    if (url.startsWith('/api')) {
      // Remove /api from base URL to avoid double /api
      const baseWithoutApi = baseUrl.replace(/\/api$/, '');
      finalUrl = `${baseWithoutApi}${url}`;
    } else {
      finalUrl = `${baseUrl}${url}`;
    }
    
    // Add cache busting parameter for development to force reload
    // Use image ID as version to avoid constant reloads but still bust cache when image changes
    if (import.meta.env.DEV && url) {
      const separator = finalUrl.includes('?') ? '&' : '?';
      // Extract image ID from URL for stable cache busting
      const imageId = url.split('/').pop();
      finalUrl = `${finalUrl}${separator}v=${imageId}`;
    }
    
    // Debug logging
    console.log('Hero Image URL:', {
      original: url,
      final: finalUrl,
      baseUrl: baseUrl
    });
    
    return finalUrl;
  };
  
  const heroImage = getImageUrl(heroImageUrl);
  
  // Reset error when image URL changes
  useEffect(() => {
    setImageError(false);
  }, [heroImageUrl]);
  const villageName = heroData?.villageName?.[language] || heroData?.villageName?.mr || 'ग्रामपंचायत';
  const descriptions = heroData?.descriptions || [];

  return (
    <section id="home" className="relative h-[550px] md:h-[700px] lg:h-[800px] overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105 transition-transform duration-700 hover:scale-100"
        style={{ 
          backgroundImage: imageError ? `url(${gavImage})` : `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Hidden img tag to detect load errors */}
        <img 
          src={heroImage} 
          alt="" 
          style={{ display: 'none' }}
          onError={() => {
            console.error('Hero image failed to load:', heroImage);
            setImageError(true);
          }}
          onLoad={() => {
            console.log('Hero image loaded successfully:', heroImage);
            setImageError(false);
          }}
        />
        {/* Enhanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/30 via-transparent to-blue-900/30"></div>
      </div>

      {/* Animated Background Particles */}
      <div className="absolute inset-0 z-5">
        <div className="absolute top-20 left-10 w-2 h-2 bg-white/30 rounded-full animate-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-40 right-20 w-3 h-3 bg-teal-400/40 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-blue-400/30 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Content Overlay */}
      <div className="relative h-full flex flex-col items-center justify-center text-white z-10">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <div className="mb-6 inline-block">
            <div className="h-1 w-24 bg-gradient-to-r from-transparent via-teal-400 to-transparent mx-auto mb-4"></div>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 drop-shadow-2xl tracking-tight">
            <span className="bg-gradient-to-r from-white via-teal-100 to-white bg-clip-text text-transparent">
              {loading ? 'लोड होत आहे...' : villageName}
            </span>
          </h1>
          {!loading && (
            <div className="space-y-6 max-w-4xl mx-auto animate-slide-up">
              {descriptions.length > 0 ? (
                descriptions.map((desc, index) => (
                  <div key={index} className="glass-effect rounded-2xl p-6 backdrop-blur-md border border-white/20 shadow-xl">
                    <p className="text-2xl md:text-3xl mb-3 font-bold drop-shadow-lg text-teal-100">
                      {desc.subtitle?.[language] || desc.subtitle?.mr || ''}
                    </p>
                    <p className="text-lg md:text-xl drop-shadow-md text-gray-100 leading-relaxed">
                      {desc.description?.[language] || desc.description?.mr || ''}
                    </p>
                  </div>
                ))
              ) : (
                // Fallback content if no descriptions
                <>
                  <div className="glass-effect rounded-2xl p-6 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <p className="text-2xl md:text-3xl mb-3 font-bold drop-shadow-lg text-teal-100">आपला अभिमान</p>
                    <p className="text-lg md:text-xl drop-shadow-md text-gray-100 leading-relaxed">
                      एक समृद्ध शांत गाव – जिथे परंपरा, संस्कृती आणि शेतीचा अभिमान जपला जातो.
                    </p>
                  </div>
                  <div className="glass-effect rounded-2xl p-6 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <p className="text-2xl md:text-3xl mb-3 font-bold drop-shadow-lg text-teal-100">विकासाच्या दिशेने</p>
                    <p className="text-lg md:text-xl drop-shadow-md text-gray-100 leading-relaxed">
                      आत्मनिर्भर आणि प्रगत गावाची निर्मिती.
                    </p>
                  </div>
                  <div className="glass-effect rounded-2xl p-6 backdrop-blur-md border border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300">
                    <p className="text-2xl md:text-3xl mb-3 font-bold drop-shadow-lg text-teal-100">वारसा आणि भक्ती</p>
                    <p className="text-lg md:text-xl drop-shadow-md text-gray-100 leading-relaxed">
                      मंदिरे, संस्कृती आणि अखंड श्रद्धेचे स्थान.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Curved Bottom Edge with Gradient */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg 
          viewBox="0 0 1440 120" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20 md:h-32"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="waveGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
              <stop offset="100%" stopColor="#f0fdfa" stopOpacity="1" />
            </linearGradient>
          </defs>
          <path 
            d="M0 120L60 100C120 80 240 40 360 30C480 20 600 40 720 50C840 60 960 60 1080 50C1200 40 1320 20 1380 10L1440 0V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" 
            fill="url(#waveGradient)"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
