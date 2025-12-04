import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Diploma in Hotel Management, 2024",
    company: "Now at Taj Hotels",
    content: "EduVerse transformed my career. The practical training in hotel management helped me land my dream job at Taj Hotels. The faculty support was exceptional.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Diploma in Food Production, 2023",
    company: "Head Chef at Taj Hotels",
    content: "The practical culinary training and industry connections at EduVerse prepared me well for the hospitality industry. Best decision I ever made!",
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
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            What Our <span className="text-gradient">Students Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join thousands of successful alumni who transformed their careers with EduVerse
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 card-shadow hover:card-shadow-hover transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/10" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>
              
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full hero-gradient flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  <p className="text-xs text-primary">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
