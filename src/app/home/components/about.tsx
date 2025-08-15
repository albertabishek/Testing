import Image from "next/image"

export const About = () => {
  return (
    <section id="about" className="py-16 md:py-32 bg-muted/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              About{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">CodeSA</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Based in South Australia, CodeSA is a leading IT services company dedicated to helping small businesses
              and startups leverage technology for growth. Our team of experts combines deep technical knowledge with a
              passion for innovation.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We understand the unique challenges facing Australian businesses and provide tailored solutions that drive
              real results. From cybersecurity to automation, we're your trusted technology partner.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">5+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">200+</div>
                <div className="text-muted-foreground">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <div className="text-muted-foreground">Support Available</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                <div className="text-muted-foreground">Uptime SLA</div>
              </div>
            </div>
          </div>
          <div className="relative">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              alt="CodeSA Team"
              width={600}
              height={400}
              className="rounded-2xl hover:-translate-y-1 hover:shadow-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <div className="text-2xl font-bold">AU</div>
                <div className="text-sm">Based</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
