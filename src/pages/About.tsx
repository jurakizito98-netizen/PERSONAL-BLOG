import { motion } from 'motion/react';
import { Mail, Github, Twitter, Linkedin, MapPin, ExternalLink, Instagram, Heart, MessageCircle } from 'lucide-react';

export function About() {
  const igPosts = [
    { id: 1, image: 'https://picsum.photos/seed/ig1/400/400', likes: '1.2k', comments: '45' },
    { id: 2, image: 'https://picsum.photos/seed/ig2/400/400', likes: '850', comments: '22' },
    { id: 3, image: 'https://picsum.photos/seed/ig3/400/400', likes: '2.1k', comments: '89' },
    { id: 4, image: 'https://picsum.photos/seed/ig4/400/400', likes: '1.5k', comments: '34' },
    { id: 5, image: 'https://picsum.photos/seed/ig5/400/400', likes: '920', comments: '18' },
    { id: 6, image: 'https://picsum.photos/seed/ig6/400/400', likes: '3.4k', comments: '120' },
    { id: 7, image: 'https://picsum.photos/seed/ig7/400/400', likes: '1.1k', comments: '28' },
    { id: 8, image: 'https://picsum.photos/seed/ig8/400/400', likes: '2.5k', comments: '67' },
    { id: 9, image: 'https://picsum.photos/seed/ig9/400/400', likes: '1.8k', comments: '52' },
  ];

  return (
    <div className="pb-20">
      <section className="py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-8">
                I'm Jura Kizito.
              </h1>
              <p className="text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed mb-12">
                A software engineer and designer focused on building high-performance, 
                accessible, and beautiful digital experiences.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a href="#" className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">
                  <Twitter size={20} />
                  <span>@jurakizito</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">
                  <Github size={20} />
                  <span>github.com/jurakizito</span>
                </a>
                <a href="#" className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">
                  <Linkedin size={20} />
                  <span>linkedin.com/in/jurakizito</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 md:px-6 py-20">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-8 space-y-8">
            <div className="prose prose-lg dark:prose-invert prose-zinc" data-aos="fade-right">
              <p>
                I've been building for the web for over a decade. My journey started with a curiosity about how things work, 
                which led me to explore everything from low-level systems to high-level design patterns.
              </p>
              <p>
                Today, I focus on the intersection of design and technology. I believe that great software is not just about 
                the code, but about the human experience it enables. My work is driven by a commitment to performance, 
                accessibility, and aesthetic excellence.
              </p>
              <h2 className="text-2xl font-bold mt-12 mb-6">Experience-Driven Approach</h2>
              <p>
                In 2026, the digital landscape is more crowded than ever. To stand out, you need more than just technical 
                skills; you need a unique perspective. This blog is where I share my personal anecdotes, case studies, 
                and insights that AI cannot replicate.
              </p>
            </div>

            {/* Instagram Feed Section */}
            <div className="mt-20 pt-20 border-t border-zinc-200 dark:border-zinc-800" data-aos="fade-up">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <Instagram className="text-pink-600" size={28} />
                  <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">Instagram Feed</h2>
                </div>
                <a href="https://www.instagram.com/juradokidz/" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-blue-600 hover:underline">
                  Follow @juradokidz
                </a>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {igPosts.map((post) => (
                  <div key={post.id} className="group relative aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                    <img 
                      src={post.image} 
                      alt="IG Post" 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-6 text-white font-bold">
                      <div className="flex items-center space-x-1">
                        <Heart size={18} fill="currentColor" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MessageCircle size={18} fill="currentColor" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-4 space-y-12" data-aos="fade-left">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Current Location</h3>
              <div className="flex items-center space-x-3 text-zinc-900 dark:text-white font-medium">
                <MapPin size={20} className="text-blue-600" />
                <span>London, United Kingdom</span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Figma', 'Motion', 'Next.js', 'GraphQL'].map((skill) => (
                  <span key={skill} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 text-xs font-medium rounded-md">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6">Contact</h3>
              <a 
                href="mailto:jurakizito98@gmail.com"
                className="group flex items-center justify-between p-4 bg-blue-600 rounded-xl text-white font-bold hover:bg-blue-700 transition-all"
              >
                <span>Get in touch</span>
                <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
