import { Github, Twitter, Linkedin, Mail, ArrowUp, Facebook, Instagram, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 py-12 md:py-20 relative overflow-hidden">
      {/* Animated SVG Decorations */}
      <div className="absolute inset-0 pointer-events-none opacity-20 dark:opacity-10">
        <motion.svg 
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-20 -left-20 text-flame-500" 
          width="400" height="400" viewBox="0 0 100 100"
        >
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="4 4" />
        </motion.svg>
        <motion.svg 
          animate={{ 
            y: [0, -50, 0],
            x: [0, 30, 0]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-20 -right-20 text-red-500" 
          width="300" height="300" viewBox="0 0 100 100"
        >
          <rect x="20" y="20" width="60" height="60" stroke="currentColor" strokeWidth="0.5" fill="none" strokeDasharray="2 2" />
        </motion.svg>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white mb-4 block">
              JK<span className="text-flame-600">.</span>BLOG
            </Link>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-md mb-6">
              A personal space for thoughts on technology, design, and building for the future. 
              Join the journey of continuous learning and exploration.
            </p>
            <div className="flex space-x-4">
              <a href="https://x.com" className="text-zinc-500 hover:text-flame-600 transition-colors"><Twitter size={20} /></a>
              <a href="https://www.facebook.com/juradokidz" className="text-zinc-500 hover:text-flame-600 transition-colors"><Facebook size={20} /></a>
              <a href="https://www.instagram.com/juradokidz/" className="text-zinc-500 hover:text-flame-600 transition-colors"><Instagram size={20} /></a>
              <a href="https://youtube.com" className="text-zinc-500 hover:text-flame-600 transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Home</Link></li>
              <li><Link to="/#blog" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Articles</Link></li>
              <li><Link to="/about" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">About Me</Link></li>
              <li><Link to="/#newsletter" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Newsletter</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-zinc-600 dark:text-zinc-400 hover:text-flame-600 transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-900 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-zinc-500 dark:text-zinc-600 mb-4 md:mb-0">
            © 2026 Jura Kizito. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-sm font-medium text-zinc-900 dark:text-white hover:text-flame-600 transition-colors group"
          >
            <span>Back to top</span>
            <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
