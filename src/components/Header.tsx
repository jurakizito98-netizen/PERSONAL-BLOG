import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X, Search, Facebook, Instagram, Youtube, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '@/src/hooks/useTheme';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/#blog' },
    { name: 'About', path: '/about' },
    { name: 'Newsletter', path: '/#newsletter' },
  ];

  const [followerIndex, setFollowerIndex] = useState(0);
  const followers = [
    { platform: 'Facebook', count: '10K+', color: 'text-blue-600' },
    { platform: 'Instagram', count: '25K+', color: 'text-pink-600' },
    { platform: 'TikTok', count: '50K+', color: 'text-zinc-900 dark:text-white' },
    { platform: 'YouTube', count: '5K+', color: 'text-red-600' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setFollowerIndex((prev) => (prev + 1) % followers.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 border-b',
        isScrolled
          ? 'bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-zinc-200 dark:border-zinc-800 py-3'
          : 'bg-transparent border-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex flex-col">
          <Link to="/" className="text-2xl font-bold tracking-tighter text-zinc-900 dark:text-white">
            JK<span className="text-flame-600">.</span>BLOG
          </Link>
          <div className="flex items-center space-x-4 mt-2">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-flame-600 transition-colors">
              <Twitter size={20} />
            </a>
            <a href="https://www.facebook.com/juradokidz" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-flame-600 transition-colors">
              <Facebook size={20} />
            </a>
            <a href="https://www.instagram.com/juradokidz/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-flame-600 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://www.tiktok.com/@jurado_kidz?lang=en-GB" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-flame-600 transition-colors">
              <svg 
                viewBox="0 0 24 24" 
                width="20" 
                height="20" 
                stroke="currentColor" 
                strokeWidth="2" 
                fill="none" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-flame-600 transition-colors">
              <Youtube size={20} />
            </a>
          </div>
        </div>

        {/* Animating Follower Counter */}
        <div className="hidden lg:flex items-center bg-zinc-100 dark:bg-zinc-800/50 px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700">
          <AnimatePresence mode="wait">
            <motion.div
              key={followerIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center space-x-2 text-xs font-bold"
            >
              <span className="text-zinc-500 uppercase tracking-widest">Join</span>
              <span className={cn("transition-colors duration-500", followers[followerIndex].color)}>
                {followers[followerIndex].count}
              </span>
              <span className="text-zinc-500 uppercase tracking-widest">on {followers[followerIndex].platform}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="relative text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-flame-600 dark:hover:text-flame-400 transition-colors group py-2"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-flame-600 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <div className="flex items-center space-x-4 pl-4 border-l border-zinc-200 dark:border-zinc-800">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
              <Search size={20} />
            </button>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center space-x-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors relative w-10 h-10 flex items-center justify-center"
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-5">
              <motion.span
                animate={isMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="absolute top-0 left-0 w-full h-0.5 bg-zinc-900 dark:bg-white rounded-full"
              />
              <motion.span
                animate={isMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-0.5 bg-zinc-900 dark:bg-white rounded-full"
              />
              <motion.span
                animate={isMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="absolute bottom-0 left-0 w-full h-0.5 bg-zinc-900 dark:bg-white rounded-full"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 overflow-hidden"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-lg font-medium text-zinc-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
