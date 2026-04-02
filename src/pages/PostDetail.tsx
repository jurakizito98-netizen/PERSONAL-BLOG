import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS } from '@/src/constants';
import { Calendar, Clock, User, Share2, Twitter, Facebook, Linkedin, ArrowLeft, Bookmark } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export function PostDetail() {
  const { id } = useParams();
  const post = BLOG_POSTS.find((p) => p.id === id);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    // Simple way to extract headings for TOC
    const contentHeadings = post?.content
      .split('\n')
      .filter((line) => line.startsWith('## '))
      .map((line) => {
        const text = line.replace('## ', '');
        return { id: text.toLowerCase().replace(/\s+/g, '-'), text };
      }) || [];
    setHeadings(contentHeadings);
    
    window.scrollTo(0, 0);
  }, [post]);

  if (!post) {
    return (
      <div className="container mx-auto px-4 py-40 text-center">
        <h1 className="text-4xl font-bold mb-4">Post not found</h1>
        <Link to="/" className="text-blue-600 hover:underline">Return to home</Link>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Reading Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-flame-600 z-[60] origin-left shadow-[0_0_10px_rgba(234,88,12,0.5)]"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <header className="relative py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900/30 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 -z-10 opacity-30 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-flame-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-500/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-sm font-bold text-flame-600 dark:text-flame-400 mb-8 hover:-translate-x-1 transition-transform group"
            >
              <ArrowLeft size={16} className="group-hover:scale-110 transition-transform" />
              <span>Back to Articles</span>
            </Link>

            <div className="flex items-center space-x-2 mb-6">
              <span className="bg-flame-100 dark:bg-flame-900/30 text-flame-600 dark:text-flame-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-flame-200 dark:border-flame-800">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-8 leading-[1.1]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-flame-500 to-red-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                  JK
                </div>
                <span className="font-bold text-zinc-900 dark:text-white">{post.author}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={16} className="text-flame-500" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock size={16} className="text-flame-500" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 mt-[-60px] relative z-20">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 mb-12"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar - TOC & Share */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="sticky top-32 space-y-10">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center space-x-2">
                    <div className="w-1 h-4 bg-flame-500 rounded-full"></div>
                    <span>Table of Contents</span>
                  </h3>
                  <nav className="space-y-3">
                    {headings.map((heading) => (
                      <a
                        key={heading.id}
                        href={`#${heading.id}`}
                        className="block text-sm text-zinc-500 dark:text-zinc-400 hover:text-flame-600 dark:hover:text-flame-400 transition-colors py-1 border-l-2 border-transparent hover:border-flame-500 pl-4"
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-6 flex items-center space-x-2">
                    <div className="w-1 h-4 bg-flame-500 rounded-full"></div>
                    <span>Share Article</span>
                  </h3>
                  <div className="flex flex-col space-y-4">
                    <button className="flex items-center space-x-3 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-flame-600 transition-colors group">
                      <Twitter size={18} className="group-hover:scale-110 transition-transform" />
                      <span>Twitter</span>
                    </button>
                    <button className="flex items-center space-x-3 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-flame-600 transition-colors group">
                      <Facebook size={18} className="group-hover:scale-110 transition-transform" />
                      <span>Facebook</span>
                    </button>
                    <button className="flex items-center space-x-3 text-sm font-medium text-zinc-500 dark:text-zinc-400 hover:text-flame-600 transition-colors group">
                      <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
                      <span>LinkedIn</span>
                    </button>
                  </div>
                </div>

                <button className="flex items-center space-x-3 text-sm font-bold text-zinc-900 dark:text-white hover:text-flame-600 transition-colors group">
                  <Bookmark size={18} className="group-hover:fill-flame-500 group-hover:text-flame-500 transition-all" />
                  <span>Save for later</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <article className="lg:col-span-9 max-w-none">
              <div className="prose prose-lg dark:prose-invert prose-zinc prose-headings:tracking-tight prose-headings:font-extrabold prose-a:text-flame-600 dark:prose-a:text-flame-400 prose-img:rounded-3xl prose-blockquote:border-l-4 prose-blockquote:border-flame-500 prose-blockquote:bg-flame-50 dark:prose-blockquote:bg-flame-900/10 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:italic">
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => {
                      const id = String(children).toLowerCase().replace(/\s+/g, '-');
                      return <h2 id={id} className="scroll-mt-32">{children}</h2>;
                    }
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>

              {/* Engagement Section */}
              <div className="mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-10 bg-zinc-900 dark:bg-black rounded-[2.5rem] border border-zinc-800 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-flame-600/10 rounded-full blur-3xl"></div>
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-2">Enjoyed this article?</h3>
                    <p className="text-zinc-400">
                      Join 5,000+ others who get my weekly insights on tech and design.
                    </p>
                  </div>
                  <Link
                    to="/#newsletter"
                    className="relative z-10 bg-flame-600 hover:bg-flame-700 text-white font-bold px-10 py-5 rounded-2xl transition-all shadow-xl shadow-flame-600/30 hover:scale-105"
                  >
                    Join Newsletter
                  </Link>
                </div>
              </div>

              {/* Comments Section Placeholder */}
              <div className="mt-20">
                <h3 className="text-2xl font-bold mb-8">Comments</h3>
                <div className="p-12 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl text-center">
                  <p className="text-zinc-500">Comments are currently disabled for this post.</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
