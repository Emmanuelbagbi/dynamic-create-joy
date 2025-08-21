interface DestinationCardProps {
  title: string;
  image: string;
  className?: string;
}

const DestinationCard = ({ title, image, className = "" }: DestinationCardProps) => {
  return (
    <div className={`relative overflow-hidden rounded-xl group cursor-pointer transition-all duration-300 hover:scale-105 ${className}`}>
      <div className="aspect-[4/3] relative">
        <img 
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-lg font-semibold drop-shadow-lg">{title}</h3>
        </div>
      </div>
    </div>
  );
};

interface DestinationGridProps {
  destinations: DestinationCardProps[];
}

export const DestinationGrid = ({ destinations }: DestinationGridProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-slide-in">
      {destinations.map((destination, index) => (
        <DestinationCard 
          key={index} 
          {...destination}
          className="shadow-card hover:shadow-card-hover"
        />
      ))}
    </div>
  );
};