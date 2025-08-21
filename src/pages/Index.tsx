import { Button } from "@/components/ui/button";
import { PromoCarousel } from "@/components/PromoCarousel";
import { DestinationGrid } from "@/components/DestinationGrid";

// Import images
import japanDestination from "@/assets/japan-destination.jpg";
import taiwanDestination from "@/assets/taiwan-destination.jpg";
import koreaDestination from "@/assets/korea-destination.jpg";
import klDestination from "@/assets/kuala-lumpur-1.jpg";
import gunungMulu from "@/assets/gunung-mulu.jpg";
import templeImage from "@/assets/temple-malaysia.jpg";

const Index = () => {
  const promoData = [
    {
      title: "Your long-awaited",
      subtitle: "Japan trip!",
      discount: "Enjoy 15% Off",
      image: japanDestination,
      gradient: "bg-gradient-orange",
      brand: "OpusTravel"
    },
    {
      title: "Your long-awaited",
      subtitle: "Taiwan trip!",
      discount: "Enjoy 15% Off",
      image: taiwanDestination,
      gradient: "bg-gradient-purple", 
      brand: "OpusTravel"
    },
    {
      title: "Celebrate with a",
      subtitle: "trip to Korea!",
      discount: "Use Code: KOREA50",
      image: koreaDestination,
      gradient: "bg-gradient-teal",
      brand: "OpusTravel"
    }
  ];

  const destinationData = [
    { title: "Kuala Lumpur", image: klDestination },
    { title: "Gunung Mulu National Park", image: gunungMulu },
    { title: "Kuala Lumpur", image: templeImage },
    { title: "Kuala Lumpur", image: klDestination },
    { title: "Kuala Lumpur", image: gunungMulu },
    { title: "Kuala Lumpur", image: templeImage },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header spacing */}
      <div className="pt-8 pb-16">
        {/* Promotional Carousel Section */}
        <section className="px-6 mb-16">
          <div className="max-w-7xl mx-auto">
            <PromoCarousel promos={promoData} />
          </div>
        </section>

        {/* Malaysia City Section */}
        <section className="px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Malaysia City</h2>
            </div>
            
            <DestinationGrid destinations={destinationData} />
            
            <div className="flex justify-center mt-12">
              <Button 
                variant="outline" 
                size="lg"
                className="px-12 py-3 rounded-xl border-2 hover:scale-105 transition-all duration-200"
              >
                See more
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;