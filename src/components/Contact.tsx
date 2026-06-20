import { useState } from "react";
import { Send, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: "Message sent successfully!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });

    setFormData({ name: "", email: "", subject: "", message: "" });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const contactInfo = [
    {
      title: "Direct Email",
      value: "gabrielnwagu2002@gmail.com",
      href: "mailto:gabrielnwagu2002@gmail.com",
    },
    {
      title: "Telephone",
      value: "+234 814 139 3379",
      href: "tel:+2348141393379",
    },
    {
      title: "Location",
      value: "Lagos, Nigeria",
      href: "#",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20 flex flex-col justify-between min-h-[90vh]">
      <div>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/5 pb-8 mb-16 select-none">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#905df8] tracking-widest">05 // CONNECTION</span>
            <div className="h-[1px] w-12 bg-[#905df8]/30" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-white mt-2 md:mt-0">
            Get In Touch
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column: Direct links & availability */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide uppercase">
                Let's build something <br />
                <span className="text-[#905df8]">extraordinary</span>.
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm sm:text-base">
                I'm always excited to work on new projects and collaborate with
                talented individuals. Whether you have a specific project in
                mind or just want to explore possibilities, get in touch.
              </p>
            </div>

            {/* Direct Details List */}
            <div className="border-t border-white/5 divide-y divide-white/5 font-mono text-xs select-none">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.href}
                  className="flex items-center justify-between py-4 group px-1"
                >
                  <span className="text-slate-500 uppercase tracking-wider group-hover:text-slate-400 transition-colors">
                    {info.title}
                  </span>
                  <span className="text-white group-hover:text-[#905df8] transition-colors flex items-center gap-1">
                    {info.value}
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-30 group-hover:opacity-100 transition-opacity" />
                  </span>
                </a>
              ))}
            </div>

            {/* Availability Badge Row */}
            <div className="flex items-center gap-4 border border-white/5 bg-white/[0.005] p-5">
              <div className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                CURRENT STATUS: AVAILABLE FOR CONTRACTS
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid sm:grid-cols-2 gap-8">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="block font-mono text-[9px] uppercase tracking-widest text-slate-500 select-none">
                    [ 01 ] Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#905df8] text-white placeholder-slate-600 focus:outline-none focus:ring-0 rounded-none px-0 py-3 text-sm sm:text-base transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="email" className="block font-mono text-[9px] uppercase tracking-widest text-slate-500 select-none">
                    [ 02 ] Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#905df8] text-white placeholder-slate-600 focus:outline-none focus:ring-0 rounded-none px-0 py-3 text-sm sm:text-base transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="block font-mono text-[9px] uppercase tracking-widest text-slate-500 select-none">
                  [ 03 ] Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#905df8] text-white placeholder-slate-600 focus:outline-none focus:ring-0 rounded-none px-0 py-3 text-sm sm:text-base transition-colors"
                  placeholder="Project discussion, collaboration request"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="block font-mono text-[9px] uppercase tracking-widest text-slate-500 select-none">
                  [ 04 ] Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b border-white/10 hover:border-white/20 focus:border-[#905df8] text-white placeholder-slate-600 focus:outline-none focus:ring-0 rounded-none px-0 py-3 text-sm sm:text-base resize-none transition-colors"
                  placeholder="Tell me about your vision..."
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-4 bg-transparent hover:bg-[#905df8]/10 border border-white/10 hover:border-[#905df8] text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2 select-none"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full animate-spin" />
                    Transmitting...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-3.5 h-3.5 text-[#905df8]" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Website Footer */}
      <footer className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono uppercase text-slate-500 tracking-wider select-none w-full">
        <div>
          &copy; {new Date().getFullYear()} GABRIEL. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-4">
          <span>UTC: 2026-06-06</span>
          <span>//</span>
          <span>LAGOS_NG</span>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
