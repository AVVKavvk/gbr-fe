import { motion } from "framer-motion";
import {
  Clock,
  MapPin,
  Users,
  Footprints,
  Zap,
  Dumbbell,
  Heart,
  Brain,
  Sunrise,
  Droplets,
  CheckCircle2,
  Waves,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RaceCard from "@/components/RaceCard";
import CountdownTimer from "@/components/CountdownTimer";
import beachRunners from "@/assets/beach-runners.jpg";
import beachYoga from "@/assets/beach-yoga.jpg";

const Event = () => {
  const expoActivities = [
    {
      icon: CheckCircle2,
      title: "Bib Collection & Help Desk",
      description: "Smooth, hassle-free pickup with on-ground support",
    },
    {
      icon: Dumbbell,
      title: "Beach Warm-Up Sessions",
      description: "Guided mobility, stretching, and light activation workouts",
    },
    {
      icon: Sunrise,
      title: "Sunrise Yoga & Breathwork",
      description:
        "Calm the mind, loosen the body, and tune into the rhythm of the ocean",
    },
    {
      icon: Heart,
      title: "Recovery & Wellness Zone",
      description:
        "Foam rolling, assisted stretching, and recovery tips for beach running",
    },
    {
      icon: Zap,
      title: "Fun Beach Activities",
      description: "Interactive games and movement challenges for runners and families",
    },
    {
      icon: Users,
      title: "Community Meet-Ups",
      description: "Connect with fellow runners, share stories, and build race-day energy",
    },
  ];

  const whatToExpect = [
    {
      icon: Footprints,
      title: "Soft, Shifting Sand",
      description: "Absorbs impact but demands more effort from your legs",
    },
    {
      icon: Dumbbell,
      title: "Full Body Engagement",
      description: "Greater engagement of calves, ankles, hamstrings, and core",
    },
    {
      icon: Clock,
      title: "Adjusted Pace",
      description: "Pace may be slower — effort feels higher than road running",
    },
    {
      icon: Zap,
      title: "Strength Building",
      description: "Every step builds strength, stability, and mental resilience",
    },
  ];

  const preparationTips = [
    {
      title: "Train Smart",
      tips: [
        "Strengthen calves and ankles with basic balance exercises",
        "Gradually adapt your legs to softer surfaces",
        "Add trail running into your training rather than just running on the road",
      ],
    },
    {
      title: "Pace Yourself",
      tips: [
        "Forget road personal bests — run by effort, not speed",
        "Maintain a steady rhythm rather than pushing early",
      ],
    },
    {
      title: "Choose the Right Footwear",
      tips: [
        "Lightweight running shoes with good grip are recommended",
        "Barefoot running is not advised for longer distances",
      ],
    },
  ];

  const raceDayTips = [
    {
      icon: Sunrise,
      text: "Run the Firmer Line - Firmer sand closer to waterline is easier to run",
    },
    {
      icon: Droplets,
      text: "Hydrate Early - Coastal conditions can be deceptively draining",
    },
    {
      icon: Brain,
      text: "Listen to Your Body - Expect more calf and ankle fatigue than usual",
    },
    {
      icon: Heart,
      text: "Slow down or walk briefly if needed — finish strong",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 border border-primary/20">
              March 22nd, 2026 • Colva Beach
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl font-bold mb-6 text-foreground"
          >
            The Beach Run Experience
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
          >
            This isn't just a race — it's running in its purest form. Open horizons, 
            sea breeze, sunrise energy, and the sound of waves make every kilometre memorable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center"
          >
            <CountdownTimer />
          </motion.div>
        </div>
      </section>

      {/* Pre-Run Expo */}
      <section className="py-20 md:py-28">
        <div className="container px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
                Day Before Race
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Pre-Run Expo & Beach Activities
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Kick off the Goa Beach Run weekend with a vibrant Pre-Run Expo by 
                the Sea, set against the stunning backdrop of Colva Beach. Designed 
                to ease you into race mode while soaking up true coastal vibes.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed italic">
                Set to the sound of waves and early-morning music, the Pre-Run Expo 
                is more than preparation — it's the start of the experience.
              </p>

              <div className="space-y-4">
                {expoActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex gap-4 items-start"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <activity.icon className="text-primary" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{activity.title}</h4>
                      <p className="text-muted-foreground text-sm">{activity.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={beachYoga}
                alt="Beach yoga and warm-up sessions"
                className="rounded-2xl shadow-ocean-lg w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Race Categories */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Choose Your Challenge
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Three distances designed for every level of runner — from first-timers to seasoned athletes
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <RaceCard
              distance="12 KM"
              title="The Shoreline Challenge"
              description="Timed race for endurance-focused runners who want to test their limits on the sand."
              reportingTime="6:00 AM"
              startTime="6:30 AM"
              ageRequirement="18+ Years"
              isTimed={true}
              accent="primary"
              delay={0}
            />
            <RaceCard
              distance="6 KM"
              title="The Coastal Dash"
              description="Timed race with speed and rhythm along the sand for intermediate runners."
              reportingTime="6:00 AM"
              startTime="6:45 AM"
              ageRequirement="16+ Years"
              isTimed={true}
              accent="accent"
              delay={0.1}
            />
            <RaceCard
              distance="3 KM"
              title="The Beach Fun Run"
              description="Non-timed, relaxed run for beginners, families & first-timers."
              reportingTime="6:30 AM"
              startTime="7:00 AM"
              ageRequirement="All ages (Under 12 needs adult supervision)"
              isTimed={false}
              accent="seafoam"
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Important Information */}
      <section className="py-16 bg-gradient-ocean">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-primary-foreground mb-10"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Important Information
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6"
            >
              <h3 className="font-display font-semibold text-xl text-primary-foreground mb-4">
                Age Requirements
              </h3>
              <ul className="space-y-2 text-primary-foreground/90">
                <li className="flex items-center gap-2">
                  <span className="font-semibold">12K:</span> 18+ years
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-semibold">6K:</span> 16+ years
                </li>
                <li className="flex items-center gap-2">
                  <span className="font-semibold">3K:</span> All ages (under 12 needs adult supervision)
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6"
            >
              <h3 className="font-display font-semibold text-xl text-primary-foreground mb-4">
                Start & Finish Location
              </h3>
              <p className="text-primary-foreground/90 mb-2">
                All races start and end at
              </p>
              <p className="text-2xl font-display font-bold text-primary-foreground flex items-center gap-2">
                <MapPin size={24} /> Colva Beach
              </p>
              <p className="text-primary-foreground/70 text-sm mt-2">
                Easy access with parking facilities
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-20 md:py-28">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-foreground">
              Beach Running — What to Expect
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Running on sand is a completely different experience from road and trail running — 
              more engaging, more demanding, and more scenic!
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="font-display text-2xl font-bold mb-6 text-foreground flex items-center gap-2">
                <Waves className="text-primary" size={28} />
                A Different Surface, A Different Challenge
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {whatToExpect.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-xl p-5 shadow-ocean border border-border"
                  >
                    <item.icon className="text-primary mb-3" size={24} />
                    <h4 className="font-semibold mb-1 text-foreground">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-display text-2xl font-bold mb-6 text-foreground">
                How to Prepare for a Beach Run
              </h3>
              <div className="space-y-6">
                {preparationTips.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-card rounded-xl p-5 shadow-ocean border border-border"
                  >
                    <h4 className="font-semibold text-foreground mb-3">{section.title}</h4>
                    <ul className="space-y-2">
                      {section.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="flex items-start gap-2 text-muted-foreground text-sm">
                          <CheckCircle2 className="text-seafoam flex-shrink-0 mt-0.5" size={16} />
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Race Day Tips */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-16 bg-secondary rounded-2xl p-8"
          >
            <h3 className="font-display text-2xl font-bold mb-6 text-center text-foreground">
              Race Day Tips
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {raceDayTips.map((tip, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-card rounded-lg p-4 shadow-ocean border border-border"
                >
                  <tip.icon className="text-accent flex-shrink-0" size={20} />
                  <p className="text-foreground text-sm">{tip.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Beach Run Experience CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={beachRunners}
            alt="Beach runners"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-primary-foreground"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              The Beach Run Experience
            </h2>
            <p className="text-lg mb-4 text-primary-foreground/90">
              This isn't just a race — it's running in its purest form.
            </p>
            <p className="mb-8 text-primary-foreground/80">
              Open horizons, sea breeze, sunrise energy, and the sound of waves 
              make every kilometre memorable. Respect the sand. Embrace the rhythm. 
              Enjoy the run.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Event;
