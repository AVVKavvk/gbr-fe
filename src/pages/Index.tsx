import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Waves,
  Sunrise,
  Timer,
  Medal,
  Droplets,
  Shirt,
  Users,
  MapPin,
  AlertTriangle,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CountdownTimer from "@/components/CountdownTimer";
import HighlightCard from "@/components/HighlightCard";
import SponsorForm from "@/components/SponsorForm";
import heroImage from "@/assets/hero-beach-run.jpg";
import beachYoga from "@/assets/beach-yoga.jpg";

const Index = () => {
  const highlights = [
    {
      icon: Waves,
      title: "Run Along the Shoreline",
      description:
        "A unique beach run on pristine white sand with the Arabian Sea by your side from start to finish.",
    },
    {
      icon: Sunrise,
      title: "Sunrise Start",
      description:
        "Begin your run at first light, with cool sea breeze and stunning coastal views at Colva.",
    },
    {
      icon: MapPin,
      title: "Three Race Distances",
      description:
        "Choose from 12 KM, 6 KM, or 3 KM — suitable for competitive runners, fitness enthusiasts, and beginners.",
    },
    {
      icon: MapPin,
      title: "Iconic Location",
      description:
        "Start and finish at Colva Beach, one of Goa's most scenic coastal stretches.",
    },
    {
      icon: Timer,
      title: "Professional Timing",
      description:
        "Chip-timed runs with accurate results for 6 and 12 km runs.",
    },
    {
      icon: Medal,
      title: "Finisher Medals",
      description: "Every finisher takes home a Goa Beach Run medal.",
    },
    {
      icon: Droplets,
      title: "Hydration & Medical",
      description:
        "Well-placed hydration points and on-ground medical assistance for runner safety.",
    },
    {
      icon: Shirt,
      title: "Official Event T-Shirt",
      description:
        "High-quality event T-shirts available for purchase separately during registration.",
    },
    {
      icon: Users,
      title: "Community Vibes",
      description:
        "A high-energy yet relaxed beach atmosphere bringing together runners, families, and fitness lovers.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Runners on Goa beach at sunrise"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-background" />
        </div>

        <div className="container relative z-10 px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-white/95 backdrop-blur-sm text-primary rounded-full text-sm font-medium mb-6 border border-primary/20 shadow-ocean">
              March 22nd, 2026 • Sunday
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold mb-6 text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.4)]"
          >
            Goa Beach Run
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/95 font-light mb-8 italic drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
          >
            "Feel the Sand. Find Your Stride."
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center mb-12"
          >
            <CountdownTimer />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button
              size="lg"
              className="bg-gradient-ocean hover:opacity-90 transition-opacity shadow-ocean text-lg px-8"
            >
              Register Now
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
            >
              <Link to="/event">Event Details</Link>
            </Button>
          </motion.div>
        </div>

        {/* Wave decoration */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 120"
            className="w-full h-16 md:h-24"
            preserveAspectRatio="none"
          >
            <path
              fill="hsl(var(--background))"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            />
          </svg>
        </div>
      </section>

      {/* Event Highlights */}
      <section id="highlights" className="py-20 md:py-28">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Event Highlights
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Experience running at its purest form, where the sea meets the
              sand
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <HighlightCard
                key={index}
                icon={highlight.icon}
                title={highlight.title}
                description={highlight.description}
                delay={index * 0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Limited Registrations */}
      <section className="py-16 bg-gradient-ocean">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-primary-foreground"
          >
            <div className="flex justify-center mb-4">
              <AlertTriangle size={48} className="animate-float" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Limited Registrations
            </h2>
            <p className="text-xl md:text-2xl font-semibold mb-2">
              Only 1,000 Slots Available
            </p>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-6">
              To preserve the quality of the beach route and ensure a safe,
              premium running experience, Goa Beach Run is capped at 1,000
              participants only.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-sm">
              <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
                First-come, first-served
              </span>
              <span className="bg-primary-foreground/20 px-4 py-2 rounded-full">
                Early registration recommended
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="py-16 bg-secondary">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-2 text-foreground">
              Run Where the Sea Meets the Sand
            </h2>
            <p className="text-muted-foreground text-lg">
              3rd year | 1000+ runners | 12 countries represented | 100% beach
              vibes
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section id="story" className="py-20 md:py-28">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-5xl font-bold mb-6 text-foreground">
                Our Story
              </h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Goa Beach Run is proudly organized by the{" "}
                <strong className="text-foreground">Vasco Sports Club</strong> —
                one of Goa's most respected and enduring sporting institutions.
                Founded in 1951 as Clube de Desportos Vasco da Gama, the club
                has a rich legacy in Goan sports and community life that spans
                75+ years.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Originally established to promote football and athletic
                participation in the region, today Vasco Sports Club continues
                to champion fitness, sport, and healthy living across diverse
                disciplines.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                For many years, the Club has been the driving force behind the{" "}
                <strong className="text-foreground">Goa River Marathon</strong>{" "}
                — one of India's most scenic and well-organized destination
                running events.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our roots in sport, decades of event-management experience, and
                love for the Goan landscape ensure that Goa Beach Run isn't just
                another race — it's an experience shaped by tradition,
                excellence, and the joy of motion.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={beachYoga}
                alt="Beach yoga session at sunrise"
                className="rounded-2xl shadow-ocean-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-6 shadow-ocean border border-border">
                <p className="font-display text-4xl font-bold text-primary">
                  75+
                </p>
                <p className="text-muted-foreground text-sm">
                  Years of Sports Legacy
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Join the Conversation */}
      <section className="py-16 bg-secondary">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Join the Conversation
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Follow us on social media for updates, training tips, and
              behind-the-scenes action from the Goa Beach Run community.
            </p>
            <div className="flex justify-center gap-4">
              <a
                href="#"
                className="w-14 h-14 rounded-full bg-card shadow-ocean flex items-center justify-center hover:scale-110 transition-transform border border-border"
                aria-label="Instagram"
              >
                <Instagram className="text-primary" size={24} />
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-full bg-card shadow-ocean flex items-center justify-center hover:scale-110 transition-transform border border-border"
                aria-label="Facebook"
              >
                <Facebook className="text-primary" size={24} />
              </a>
              <a
                href="#"
                className="w-14 h-14 rounded-full bg-card shadow-ocean flex items-center justify-center hover:scale-110 transition-transform border border-border"
                aria-label="Twitter"
              >
                <Twitter className="text-primary" size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sponsorship Form */}
      <section className="py-20 md:py-28">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Partner With Us
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Interested in sponsoring Goa Beach Run? Connect with runners,
              fitness enthusiasts, and the coastal community.
            </p>
          </motion.div>
          <SponsorForm />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
