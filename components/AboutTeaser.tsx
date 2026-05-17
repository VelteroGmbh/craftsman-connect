import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import teamImage from "../assets/team-portrait.png";

export function AboutTeaser() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-accent translate-x-4 translate-y-4 rounded-lg"></div>
              <img 
                src={teamImage} 
                alt="Andreas Goldberg - Dachdeckermeister" 
                className="relative z-10 w-full h-full object-cover rounded-lg border-2 border-background shadow-xl"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">Über Uns</span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
              Ein Handschlag, auf den Sie sich verlassen können.
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground mb-8">
              <p>
                Moin! Ich bin Andreas Goldberg. Seit über 30 Jahren stehe ich auf den Dächern dieser Stadt. Ich kenne das Hamburger Wetter, ich kenne die typischen Altbauten und ich weiß, worauf es ankommt, damit ein Dach Jahrzehnte hält.
              </p>
              <p>
                Wir sind kein anonymer Großbetrieb. Wenn Sie uns beauftragen, haben Sie es mit Handwerkern zu tun, die ihr Fach verstehen und ihre Arbeit mit Stolz machen. Wir reden nicht lange um den heißen Brei – wir machen es einfach richtig.
              </p>
            </div>
            <Link href="/ueber-uns" data-testid="link-about-teaser">
              <button className="inline-flex items-center font-bold text-primary border-b-2 border-accent pb-1 hover:text-accent transition-colors">
                Mehr über uns erfahren
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
