import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

const FAQComponent = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center py-20"
          >
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
              <HelpCircle className="w-10 h-10 text-primary" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              FAQ
            </h1>

            <p className="text-2xl md:text-3xl text-muted-foreground font-medium mb-4">
              Coming soon...
            </p>

            <p className="text-muted-foreground">
              We're preparing answers to your frequently asked questions. Check
              back soon!
            </p>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQComponent;
