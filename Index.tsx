import { useEffect, useRef } from "react";
import arcadeGaming from "@/assets/arcade-gaming.png";
import gamingSetup from "@/assets/gaming-setup-rgb.jpg";
import friendsGaming from "@/assets/friends-gaming.jpg";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, User, Twitter, Linkedin, Github, Gamepad2, Globe, Brain, Users } from "lucide-react";

const useReveal = () => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const Reveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal-section ${className}`}>
      {children}
    </div>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent opacity-90" />
        <img
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1600&q=80"
          alt="Gaming setup with neon lights"
          className="absolute inset-0 w-full h-full object-cover mix-blend-overlay"
          loading="eager"
        />
        <div className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-16 pt-32 hero-content">
          <Badge className="mb-4 bg-accent text-accent-foreground text-sm px-4 py-1">
            <Gamepad2 className="w-4 h-4 mr-1" /> Gaming & Personal Growth
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold text-primary-foreground leading-tight mb-6">
            The Power of Gaming: More Than a Hobby
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 text-sm">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> April 10, 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> 4 min read
            </span>
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" /> Alami Gherabi
            </span>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <article className="max-w-3xl mx-auto px-6 py-16 space-y-12">
        <Reveal>
          <p className="text-xl leading-relaxed text-muted-foreground">
            Have you ever thought about how a hobby can actually improve your skills? A lot of people think gaming is just for fun, but humans have always looked for new ways to connect with each other. To me, online gaming is one of the best ways to improve yourself and connect with others.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-7 h-7 text-primary" />
            <h2 className="text-3xl font-bold text-foreground">
              Connecting with People Worldwide
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground mb-6">
            First, gaming helps us connect with people from all over the world. For example, when I play games I have to talk to teammates who don't speak my language. It's pretty cool to be in the middle of a game and need to come up with a plan together — even with someone on the other side of the planet.
          </p>
        </Reveal>

        <Reveal>
          <figure className="my-8 overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&q=80"
              alt="Friends playing games together online"
              className="w-full rounded-xl shadow-lg"
              loading="lazy"
            />
          </figure>
        </Reveal>

        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-7 h-7 text-secondary" />
            <h2 className="text-3xl font-bold text-foreground">
              Learning a New Language
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground mb-6">
            This also has an advantage: learning a new language. I've gotten better at English because of gaming. I started playing because I wanted to understand the story and talk to players in group chats. Now I'm way more confident when speaking English. I've made friends from different countries — all thanks to gaming.
          </p>
        </Reveal>

        <Reveal>
          <Card className="border-l-4 border-l-accent bg-muted/50">
            <CardContent className="py-6">
              <blockquote className="text-xl italic text-foreground leading-relaxed">
                "I started playing because I wanted to understand the story and talk to players in group chats. Now I'm way more confident when speaking English."
              </blockquote>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal>
          <figure className="my-8 overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=1200&q=80"
              alt="Gamer with headphones playing on computer"
              className="w-full rounded-xl shadow-lg"
              loading="lazy"
            />
          </figure>
        </Reveal>

        <Reveal>
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-7 h-7 text-accent" />
            <h2 className="text-3xl font-bold text-foreground">
              No Age Limit
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground mb-6">
            Another good thing about gaming is that there's no age limit. Whether you're a kid or an adult, you can learn something new every day. Some people use gaming to keep their minds sharp or to share a hobby with their family. Gaming platforms also help us find people who like the same things as us, no matter where they live or how old they are.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <figure className="overflow-hidden rounded-xl">
              <img
                src={gamingSetup}
                alt="RGB gaming setup"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
            </figure>
          </Reveal>
          <Reveal>
            <figure className="overflow-hidden rounded-xl">
              <img
                src={friendsGaming}
                alt="Friends gaming together"
                className="w-full h-64 object-cover rounded-xl shadow-lg"
                loading="lazy"
              />
            </figure>
          </Reveal>
        </div>

        <Reveal>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Conclusion
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            It's clear that gaming is not just about playing games — it's about growing and connecting with others. In conclusion, I think gaming is a great way to learn English, stay connected, and it's easy and fun to do.
          </p>
        </Reveal>

        <Separator className="my-12" />

        <Reveal>
          <Card className="bg-muted/30">
            <CardContent className="flex flex-col sm:flex-row items-center sm:items-start gap-6 py-8">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                  AG
                </AvatarFallback>
              </Avatar>
              <div className="text-center sm:text-left">
                <p className="text-sm font-medium text-primary uppercase tracking-wide mb-1">Written by</p>
                <h3 className="text-xl font-bold text-foreground mb-2">Alami Gherabi</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Passionate gamer who believes video games are much more than just a hobby. Gamer, student, and communicator.
                </p>
                <div className="flex items-center justify-center sm:justify-start gap-3">
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-200">
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </article>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30">
        <div className="max-w-4xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 The Power of Gaming. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
