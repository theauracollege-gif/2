const partners = [
  "Google", "Microsoft", "Amazon", "IBM", "Infosys", 
  "TCS", "Wipro", "Accenture", "Deloitte", "KPMG"
];

export function PartnersSection() {
  return (
    <section className="py-16 bg-card border-y border-border">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Our Recruiting Partners
          </h2>
          <p className="text-muted-foreground">500+ companies hire our graduates</p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="text-xl md:text-2xl font-bold text-muted-foreground/50 hover:text-primary transition-colors cursor-default"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
