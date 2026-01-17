import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const SponsorForm = () => {
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you! We'll get back to you soon.");
    setFormData({
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      onSubmit={handleSubmit}
      className="bg-card rounded-2xl p-8 shadow-ocean border border-border max-w-xl mx-auto"
    >
      <h3 className="font-display font-bold text-2xl mb-6 text-center text-foreground">
        Sponsorship Inquiry
      </h3>
      
      <div className="space-y-4">
        <div>
          <Input
            placeholder="Company Name"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            required
            className="bg-background"
          />
        </div>
        <div>
          <Input
            placeholder="Contact Name"
            value={formData.contactName}
            onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
            required
            className="bg-background"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="bg-background"
          />
          <Input
            type="tel"
            placeholder="Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="bg-background"
          />
        </div>
        <Textarea
          placeholder="Tell us about your sponsorship interests..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          rows={4}
          className="bg-background"
        />
        <Button 
          type="submit" 
          className="w-full bg-gradient-ocean hover:opacity-90 transition-opacity shadow-ocean"
        >
          Submit Inquiry
        </Button>
      </div>
    </motion.form>
  );
};

export default SponsorForm;
