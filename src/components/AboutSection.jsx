import React from 'react';
import { Clock, Users, Award, Shield, Check } from 'lucide-react';

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: 'Erfahrenes Team',
      description: 'Qualifizierte Experten'
    }
  ];

  const benefits = [
    'Transparente Preisgestaltung',
    'Schnelle Anfahrtszeiten',
    'Versicherungsschutz',
    'Kostenlose Beratung'
  ];

  const certifications = [
    {
      icon: Shield,
      title: 'Versichert',
      description: 'Vollständiger Versicherungsschutz'
    },
    {
      icon: Award,
      title: 'Zertifiziert',
      description: 'Geprüfte Qualifikationen'
    },
    {
      icon: Users,
      title: 'Erfahren',
      description: 'Langjährige Expertise'
    }
  ];

  return (
    <section id="about" className="py-16 md:py-24 lg:py-32 relative overflow-hidden bg-background">
      {/* Background Blobs */}
      <div className="absolute top-1/2 -left-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] animate-float"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-16 md:mb-24">
          <div className="w-full lg:w-1/2 reveal-left">
            <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary font-bold text-xs uppercase tracking-widest rounded-full mb-6">
              Expertise & Vertrauen
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-8 text-foreground tracking-tight leading-tight">
              Seit über 20 Jahren Ihr <span className="text-primary ">verlässlicher Partner</span>
            </h2>
            <p className="text-lg md:text-xl text-foreground/70 mb-8 leading-relaxed">
              Die Celic GmbH steht für Qualität, Sicherheit und transparente Preise. Als traditionsreiches Familienunternehmen in Wien verbinden wir handwerkliches Können mit modernster Sicherheitstechnik.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 group reveal-up reveal-delay-${index + 1}`}
                >
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <Check size={18} className="text-primary group-hover:text-white" />
                  </div>
                  <span className="font-bold text-foreground tracking-tight">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative">
            <div className="absolute -top-3 -right-3 sm:-top-6 sm:-right-6 w-full h-full bg-secondary/10 rounded-2xl -z-10"></div>
            <img
              src="/images/outdoor.webp"
              alt="Celic GmbH Team"
              className="w-full h-full object-cover rounded-2xl shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Why Celic GmbH Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {certifications.map((cert, index) => {
            const IconComponent = cert.icon;
            return (
              <div
                key={index}
                className={`premium-card group p-6 sm:p-8 lg:p-10 text-center hover:bg-emerald-50/30 dark:hover:bg-primary/5 reveal-scale reveal-delay-${index + 2}`}
              >
                <div className="w-20 h-20 bg-[#131515]/5 dark:bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-[#131515] dark:group-hover:bg-primary transition-colors">
                  <IconComponent size={40} className="text-[#131515] dark:text-primary group-hover:text-white dark:group-hover:text-white transition-colors" />
                </div>
                <h4 className="text-xl lg:text-2xl font-extrabold mb-4 text-foreground">{cert.title}</h4>
                <p className="text-foreground/70 font-medium leading-relaxed">{cert.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;