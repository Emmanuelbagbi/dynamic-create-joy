import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

interface PromoCardProps {
  title: string;
  subtitle: string;
  discount: string;
  image: string;
  gradient: string;
  brand: string;
}

const PromoCard = ({ title, subtitle, discount, image, gradient, brand }: PromoCardProps) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl h-48 min-w-[350px] ${gradient} shadow-card hover:shadow-card-hover transition-all duration-300 hover:scale-105 group cursor-pointer`}>
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300" />
      <div className="relative h-full p-6 flex items-start justify-between text-white">
        <div className="flex-1 z-10">
          <div className="inline-block bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium mb-3">
            {discount}
          </div>
          <h3 className="text-2xl font-bold leading-tight mb-1">
            {title}
          </h3>
          <p className="text-xl font-semibold opacity-90">{subtitle}</p>
          <div className="flex items-center gap-2 mt-3">
            <div className="w-6 h-6 bg-white/20 backdrop-blur-sm rounded flex items-center justify-center">
              <span className="text-xs">✈</span>
            </div>
            <span className="text-sm font-medium opacity-80">{brand}</span>
          </div>
        </div>
        <div className="w-24 h-24 relative overflow-hidden rounded-lg opacity-80 group-hover:opacity-100 transition-opacity duration-300">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
};

interface PromoCarouselProps {
  promos: PromoCardProps[];
}

export const PromoCarousel = ({ promos }: PromoCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % promos.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + promos.length) % promos.length);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-4">
        <button
          onClick={prevSlide}
          className="flex-shrink-0 w-10 h-10 bg-white shadow-card hover:shadow-card-hover rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        
        <div className="flex-1 overflow-hidden">
          <div 
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * (350 + 16)}px)` }}
          >
            {promos.map((promo, index) => (
              <PromoCard key={index} {...promo} />
            ))}
          </div>
        </div>
        
        <button
          onClick={nextSlide}
          className="flex-shrink-0 w-10 h-10 bg-white shadow-card hover:shadow-card-hover rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
      
      <div className="flex justify-center gap-2 mt-6">
        {promos.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentIndex ? 'bg-primary w-6' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};