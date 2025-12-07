import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

export function HeroSection() {
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) {
      return;
    }

    // Autoplay functionality
    const interval = setInterval(() => {
      api.scrollNext();
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [api]);

  const images = [
    {
      src: "/hero-image-1.jpg",
      alt: "The Aura College of Hotel Management",
    },
    {
      src: "/hero-image-2.png",
      alt: "The Aura College of Hotel Management Admissions",
    },
  ];

  return (
    <>
      <section className="relative overflow-hidden w-full">
        <Carousel
          setApi={setApi}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="ml-0">
            {images.map((image, index) => (
              <CarouselItem key={index} className="pl-0">
                {/* Mobile: Show full image using img tag */}
                <div className="relative w-full md:hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-auto block"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
                {/* Desktop: Use background with full fill */}
                <div 
                  className="hidden md:block relative w-full h-screen bg-no-repeat bg-center"
                  style={{
                    backgroundImage: `url(${image.src})`,
                    backgroundSize: '100% 100%',
                  }}
                  role="img"
                  aria-label={image.alt}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="sr-only"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-4 md:left-8" />
          <CarouselNext className="right-4 md:right-8" />
        </Carousel>
      </section>
    </>
  );
}
