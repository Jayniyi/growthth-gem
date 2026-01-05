import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, MessageCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const ContactPage = () => {
  const navigate = useNavigate();
  return (
    <section className="min-h-screen bg-gradient-to-b from-purple-50 via-white to-indigo-50 py-20">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Back Button */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Button>
        </div>
        {/* Heading */}
        <h1 className="text-5xl font-extrabold text-center bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent mb-6">
          Get in Touch
        </h1>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Have questions, ideas, or feedback? We’d love to hear from you!  
          Reach out via the form or connect with us on social media ✨
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border transition hover:shadow-2xl">
            <h2 className="text-2xl font-semibold mb-6 text-primary">Send Us a Message</h2>
            <form className="space-y-4">
              <Input placeholder="Your Name" className="rounded-lg" />
              <Input type="email" placeholder="Your Email" className="rounded-lg" />
              <Textarea placeholder="Your Message" className="rounded-lg" rows={5} />
              <Button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90 shadow-lg text-lg">
                Send Message
              </Button>
            </form>
          </div>
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border transition hover:shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 text-primary">Contact Information</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="flex items-center gap-3"><Mail className="w-5 h-5 text-primary" /> support@growthsuite.com</p>
                <p className="flex items-center gap-3"><Phone className="w-5 h-5 text-primary" /> +234 707 988 8893</p>
                <p className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /> Lagos, Nigeria</p>
              </div>
            </div>
            {/* Social Links */}
            <div className="bg-white/90 backdrop-blur-lg p-6 rounded-2xl shadow-2xl border transition hover:shadow-2xl">
              <h2 className="text-xl font-semibold mb-4 text-primary">Connect with Us</h2>
              <div className="flex flex-wrap gap-4">
                <a href="https://facebook.com" target="_blank" className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 text-white hover:scale-110 transition">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="https://twitter.com" target="_blank" className="p-3 rounded-full bg-gradient-to-r from-sky-400 to-blue-500 text-white hover:scale-110 transition">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com" target="_blank" className="p-3 rounded-full bg-gradient-to-r from-blue-700 to-indigo-600 text-white hover:scale-110 transition">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="https://instagram.com" target="_blank" className="p-3 rounded-full bg-gradient-to-r from-pink-500 to-yellow-500 text-white hover:scale-110 transition">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="https://wa.me/2347079888893" target="_blank" className="p-3 rounded-full bg-gradient-to-r from-green-400 to-green-600 text-white hover:scale-110 transition">
                  <MessageCircle className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactPage;