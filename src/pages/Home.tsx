import { BLOG_POSTS } from '@/src/constants';
import { BlogCard } from '@/src/components/BlogCard';
import { NewsletterForm } from '@/src/components/NewsletterForm';
import { GlowingCard } from '@/src/components/GlowingCard';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { useState, useRef } from 'react';
import { ArrowDown, Zap, Shield, Globe, Cpu, Flame, TrendingUp, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { Typed } from 'react-typed-component';

export function Home() {
  const [activeCategory, setActiveCategory] = useState('All');
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const filteredPosts = activeCategory === 'All' 
    ? BLOG_POSTS 
    : BLOG_POSTS.filter(post => post.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-[95vh] flex items-center pt-20 overflow-hidden">
        {/* Floating Shapes */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            style={{ y: y1 }}
            className="absolute top-1/4 left-10 w-24 h-24 bg-flame-500/10 rounded-full blur-2xl"
          />
          <motion.div 
            style={{ y: y2 }}
            className="absolute bottom-1/4 right-10 w-32 h-32 bg-red-500/10 rounded-full blur-3xl"
          />
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/3 right-1/4 w-16 h-16 border-2 border-flame-500/20 rounded-xl"
          />
        </div>

        {/* Background Image (Facebook Profile Style) */}
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 -z-20 opacity-10 dark:opacity-5 grayscale pointer-events-none"
        >
          <img 
            src="https://picsum.photos/seed/juradokidz/1920/1080" 
            alt="Background Profile" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-flame-500/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-red-500/20 rounded-full blur-[120px] animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-400/10 rounded-full blur-[150px] animate-pulse delay-700"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6" data-aos="fade-up">
          <div className="max-w-5xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <span className="inline-flex items-center space-x-2 bg-flame-50 dark:bg-flame-900/30 text-flame-600 dark:text-flame-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-8 border border-flame-200 dark:border-flame-800">
                <Flame size={14} className="animate-bounce" />
                <span>Igniting Digital Innovation</span>
              </span>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-8 leading-[1.05]">
                The Future is <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-flame-500 via-red-500 to-yellow-500 animate-gradient">
                  <Typed
                    strings={['Glowing.', 'Interactive.', 'Dynamic.', 'Yours.']}
                    typeSpeed={80}
                    backSpeed={50}
                    loop
                  />
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-zinc-600 dark:text-zinc-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                A professional personal blog dedicated to high-performance web development, 
                modern design principles, and the future of digital experiences.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a
                  href="#blog"
                  className="w-full sm:w-auto bg-flame-600 hover:bg-flame-700 text-white font-bold px-10 py-5 rounded-2xl transition-all shadow-xl shadow-flame-600/30 flex items-center justify-center space-x-3 group relative overflow-hidden"
                >
                  <span className="relative z-10">Explore Articles</span>
                  <ArrowDown size={20} className="relative z-10 group-hover:translate-y-1 transition-transform" />
                  <motion.div 
                    className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-full transition-transform duration-500"
                  />
                </a>
                <a
                  href="/about"
                  className="w-full sm:w-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-flame-600 dark:hover:border-flame-400 text-zinc-900 dark:text-white font-bold px-10 py-5 rounded-2xl transition-all hover:scale-105"
                >
                  About Me
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Glowing Features */}
      <section className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
            Core Principles
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            These are the pillars that define every project and article I create.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GlowingCard glowColor="flame">
            <div className="w-14 h-14 bg-flame-100 dark:bg-flame-900/50 rounded-2xl flex items-center justify-center mb-6 text-flame-600 dark:text-flame-400">
              <Zap size={28} />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">High Performance</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Optimized for speed and efficiency. Every millisecond counts in the modern web landscape.
            </p>
          </GlowingCard>

          <GlowingCard glowColor="red">
            <div className="w-14 h-14 bg-red-100 dark:bg-red-900/50 rounded-2xl flex items-center justify-center mb-6 text-red-600 dark:text-red-400">
              <Shield size={28} />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">Secure & Trusted</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Built with security-first principles to ensure data integrity and user trust.
            </p>
          </GlowingCard>

          <GlowingCard glowColor="yellow">
            <div className="w-14 h-14 bg-yellow-100 dark:bg-yellow-900/50 rounded-2xl flex items-center justify-center mb-6 text-yellow-600 dark:text-yellow-400">
              <Sparkles size={28} />
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-4">AI-Driven Design</h3>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Leveraging the latest in AI technology to create smarter, more intuitive user experiences.
            </p>
          </GlowingCard>
        </div>
      </section>

      {/* Trending Section */}
      <section className="bg-zinc-900 py-24 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-flame-600/10 to-transparent pointer-events-none"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div>
              <div className="flex items-center space-x-2 text-flame-400 font-bold uppercase tracking-widest text-sm mb-4">
                <TrendingUp size={18} />
                <span>Trending Now</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                Hot Topics in Tech
              </h2>
            </div>
            <div className="flex gap-4">
              {['Web3', 'AI', 'Edge', 'UX'].map((tag) => (
                <span key={tag} className="px-6 py-2 bg-zinc-800 border border-zinc-700 rounded-full text-sm font-medium hover:border-flame-500 transition-colors cursor-default">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              {[
                { title: "The Rise of Edge Computing", date: "2 mins ago", color: "flame" },
                { title: "AI-First Design Patterns", date: "1 hour ago", color: "yellow" },
                { title: "Security in the Age of LLMs", date: "3 hours ago", color: "red" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ x: 10 }}
                  className="flex items-center space-x-6 p-6 bg-zinc-800/50 border border-zinc-700 rounded-2xl hover:border-flame-500/50 transition-all cursor-pointer group"
                >
                  <div className={`w-3 h-3 rounded-full bg-${item.color}-500 group-hover:animate-ping`}></div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <span className="text-zinc-500 text-sm">{item.date}</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative aspect-square md:aspect-video lg:aspect-auto bg-zinc-800 rounded-3xl overflow-hidden border border-zinc-700">
              <img 
                src="https://picsum.photos/seed/flame/800/600" 
                alt="Trending" 
                className="w-full h-full object-cover opacity-60"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <h3 className="text-3xl font-bold mb-4">Why 2026 is the year of the "Glow"</h3>
                <p className="text-zinc-400 mb-6">Exploring the shift towards high-vibrancy, high-interaction digital interfaces.</p>
                <button className="bg-white text-zinc-900 font-bold px-6 py-3 rounded-xl hover:bg-flame-500 hover:text-white transition-all">
                  Read More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Feed */}
      <section id="blog" className="container mx-auto px-4 md:px-6 pt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4 tracking-tight">
              Latest Articles
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg">
              Deep dives into technology, design, and the future of the web. 
              Updated weekly with fresh insights and personal experiences.
            </p>
          </div>
          <div className="flex space-x-2">
            {['All', 'Tech', 'Design', 'Marketing'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "px-6 py-2 text-sm font-bold rounded-full border transition-all",
                  activeCategory === cat 
                    ? "bg-flame-500 text-white border-flame-500" 
                    : "border-zinc-200 dark:border-zinc-800 hover:bg-flame-500 hover:text-white hover:border-flame-500"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          <AnimatePresence mode="popLayout">
            {filteredPosts.map((post, index) => (
              <div key={post.id} className="break-inside-avoid">
                <BlogCard post={post} index={index} />
              </div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* Newsletter Section */}
      <div className="container mx-auto px-4 md:px-6">
        <NewsletterForm />
      </div>
    </div>
  );
}
