import { useState } from 'react';
import { convertOffsetToTimes, motion } from 'framer-motion';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/sarthakcode01',
    handle: '@sarthakcode01',
    color: 'hover:text-slate-900 dark:hover:text-white',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sarthak-up/',
    handle: 'Sarthak Upadhyay',
    color: 'hover:text-blue-600',
  },
  // {
  //   icon: Twitter,
  //   label: 'Twitter',
  //   href: 'https://twitter.com',
  //   handle: '@alexchen',
  //   color: 'hover:text-sky-500',
  // },
  {
    icon: Mail,
    label: 'Email',
    href: 'mailto:sarthakupadhyay303@gmail.com',
    handle: 'sarthakupadhyay303@gmail.com',
    color: 'hover:text-primary-600',
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true)
      const response = await fetch("https://script.google.com/macros/s/AKfycbwi46yUWWZVmPSUmV2Tgw4YsxwPs0tj6fT0pOXUxkpDD6NoJrnzPefnmZb-ZQCC_pR-/exec", {
        method: "POST",
        body: new URLSearchParams(formData)
      });
      if (!response.ok) {
        alert("Sumission is failed.try again")
        throw new Error(`Request failed: ${response.status}`);
      }
      alert("✅ Thank you for your message! We will get back to you soon.");
    } catch (error) {
      console.error("Submission error:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.";

      alert(`❌ ${message}`);

    }
    finally{
      setLoading(false);
      setFormData({
        name:"",
        email:"",
        message:""
      })
    }


  };

  return (
    <SectionWrapper id="contact">
      <SectionTitle
        title="Get In Touch"
        subtitle="Have a project in mind? Let's talk and build something great together."
      />

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 space-y-8"
        >
          <div>
            <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2">
              Let's Connect
            </h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              I'm always interested in hearing about new projects, opportunities,
              or just having a chat about tech and design.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
              <div className="w-10 h-10 rounded-xl bg-primary-50 dark:bg-primary-950/30 flex items-center justify-center">
                <Mail className="w-5 h-5 text-primary-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">Email</p>
                <a href="mailto:alex@example.com" className="text-sm font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  sarthakupadhyay303@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-medium">Location</p>
                <p className="text-sm font-medium">Gopalganj , Sagar</p>
              </div>
            </div>
          </div>

          {/* Social links */}
          <div>
            <h4 className="font-display font-semibold text-sm text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
              Find me on
            </h4>
            <div className="space-y-2">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all duration-200 text-slate-500 dark:text-slate-400 ${social.color}`}
                >
                  <div className="flex items-center gap-3">
                    <social.icon size={18} />
                    <div>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-current transition-colors">
                        {social.label}
                      </p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{social.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3"
        >
          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800"
          >
            <div className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-500 transition-all"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 dark:focus:border-primary-500 transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5  text-white font-semibold rounded-xl  hover:-translate-y-0.5 cursor-pointer ${loading? "bg-gray-400":"bg-linear-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600  shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30"}`}
              >
                
                {loading?"Sending" :` Send Message`} 
              </button>

              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center p-4 rounded-xl bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 text-sm font-medium border border-green-200 dark:border-green-800"
                >
                  ✅ Thank you! Your message has been sent successfully.
                </motion.div>
              )}
            </div>
          </form>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
