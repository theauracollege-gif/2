import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Diploma in Hotel Management, 2024",
    company: "Now at Taj Hotels",
    content: "Aura College transformed my career. The practical training in hotel management helped me land my dream job at Taj Hotels. The faculty support was exceptional.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Diploma in Food Production, 2023",
    company: "Head Chef at Taj Hotels",
    content: "The practical culinary training and industry connections at Aura College prepared me well for the hotel management industry. Best decision I ever made!",
    rating: 5,
  },
  {
    name: "Anita Patel",
    role: "Advance Diploma in Hotel Management, 2024",
    company: "Hotel Manager at Marriott",
    content: "The comprehensive training experience was seamless. I could manage my job and studies effectively. Highly recommend to working professionals.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-gradient-to-b from-blue-50/20 to-white">
      {/* Subtle Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent"></div>

      <div className="container relative z-10">
        <div className={cn(
          "text-center mb-14 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient">Students Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful alumni who transformed their careers with Aura College
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 md:basis-1/2 lg:basis-1/3">
                  <div 
                    className={cn(
                      "relative overflow-hidden rounded-2xl p-6 md:p-8 border border-border/30 shadow-md hover:shadow-xl transition-all duration-500 h-full group",
                      isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
                    )}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* Gradient Background - Always Visible */}
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white"></div>
                    
                    {/* Subtle Glow Effect on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    <div className="relative">
                      <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/10" />
                      
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-blue-500 text-blue-500" />
                        ))}
                      </div>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
                      
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-full bg-white/80 shadow-sm flex items-center justify-center text-primary font-semibold border border-primary/20">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          <p className="text-xs text-primary">{testimonial.company}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12" />
            <CarouselNext className="hidden md:flex -right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
