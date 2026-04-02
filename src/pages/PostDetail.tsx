import { useParams, Link } from 'react-router-dom';
import { BLOG_POSTS, BlogPost } from '@/src/constants';
import { Calendar, Clock, User, Share2, Twitter, Facebook, Linkedin, ArrowLeft, Bookmark } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { fetchWordPressPostById } from '@/src/services/wordpressService';

export function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [headings, setHeadings] = useState<{ id: string; text: string }[]>([]);

  useEffect(() => {
    async function loadPost() {
      setIsLoading(true);
      // Try local first
      const localPost = BLOG_POSTS.find((p) => p.id === id);
      if (localPost) {
        setPost(localPost);
      } else if (id) {
        // Try WordPress
        const wpPost = await fetchWordPressPostById(id);
        if (wpPost) {
          setPost(wpPost);
        }
      }
      setIsLoading(false);
    }
    loadPost();
  }, [id]);

  useEffect(() => {
    if (!post) return;
    
    // Simple way to extract headings for TOC
    const contentHeadings = post.content
      .split('\n')
      .filter((line) => line.startsWith('## '))
      .map((line) => {
        const text = line.replace('## ', '');
        return { id: text.toLowerCase().replace(/\s+/g, '-'), text };
      }) || [];
    setHeadings(contentHeadings);
    
    window.scrollTo(0, 0);
  }, [post]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-40 text-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-zinc-500">Loading article...</p>
      </div>
    );
  }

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
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 z-[60] origin-left"
        style={{ scaleX }}
      />

      {/* Hero Section */}
      <header className="relative py-20 md:py-32 bg-zinc-50 dark:bg-zinc-900/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/"
              className="inline-flex items-center space-x-2 text-sm font-medium text-blue-600 dark:text-blue-400 mb-8 hover:-translate-x-1 transition-transform"
            >
              <ArrowLeft size={16} />
              <span>Back to Articles</span>
            </Link>

            <div className="flex items-center space-x-2 mb-6">
              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                {post.category}
              </span>
            </div>

            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-8 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600 dark:text-zinc-400">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                  JK
                </div>
                <span className="font-semibold text-zinc-900 dark:text-white">{post.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar size={16} />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={16} />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 md:px-6 mt-[-40px] relative z-20">
        <div className="max-w-5xl mx-auto">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border border-zinc-200 dark:border-zinc-800 mb-12">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar - TOC & Share */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="sticky top-32 space-y-10">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Table of Contents</h3>
                  <nav className="space-y-3">
                    {headings.map((heading) => (
                      <a
                        key={heading.id}
                        href={`#${heading.id}`}
                        className="block text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors"
                      >
                        {heading.text}
                      </a>
                    ))}
                  </nav>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Share Article</h3>
                  <div className="flex flex-col space-y-3">
                    <button className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-400 transition-colors">
                      <Twitter size={18} />
                      <span>Twitter</span>
                    </button>
                    <button className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-700 transition-colors">
                      <Facebook size={18} />
                      <span>Facebook</span>
                    </button>
                    <button className="flex items-center space-x-3 text-sm text-zinc-600 dark:text-zinc-400 hover:text-blue-600 transition-colors">
                      <Linkedin size={18} />
                      <span>LinkedIn</span>
                    </button>
                  </div>
                </div>

                <button className="flex items-center space-x-2 text-sm font-bold text-zinc-900 dark:text-white hover:text-blue-600 transition-colors">
                  <Bookmark size={18} />
                  <span>Save for later</span>
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <article className="lg:col-span-9 max-w-none">
              <div className="prose prose-lg dark:prose-invert prose-zinc prose-headings:tracking-tight prose-headings:font-extrabold prose-a:text-blue-600 dark:prose-a:text-blue-400 prose-img:rounded-2xl prose-blockquote:border-l-4 prose-blockquote:border-blue-600 prose-blockquote:bg-blue-50 dark:prose-blockquote:bg-blue-900/10 prose-blockquote:py-1 prose-blockquote:px-6">
                {post.content.includes('<') && post.content.includes('>') ? (
                  <div dangerouslySetInnerHTML={{ __html: post.content }} />
                ) : (
                  <ReactMarkdown
                    components={{
                      h2: ({ children }) => {
                        const id = String(children).toLowerCase().replace(/\s+/g, '-');
                        return <h2 id={id}>{children}</h2>;
                      }
                    }}
                  >
                    {post.content}
                  </ReactMarkdown>
                )}
              </div>

              {/* Related Content Section */}
              <div className="mt-20 pt-20 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="text-2xl font-bold mb-10">Related Articles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {BLOG_POSTS.filter(p => p.id !== post.id).slice(0, 2).map((relatedPost) => (
                    <Link 
                      key={relatedPost.id} 
                      to={`/post/${relatedPost.id}`}
                      className="group block space-y-4"
                    >
                      <div className="aspect-video rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                        <img 
                          src={relatedPost.image} 
                          alt={relatedPost.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">
                          {relatedPost.category}
                        </span>
                        <h4 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 transition-colors">
                          {relatedPost.title}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Engagement Section */}
              <div className="mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-zinc-50 dark:bg-zinc-900/50 rounded-3xl">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Enjoyed this article?</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">
                      Join 5,000+ others who get my weekly insights on tech and design.
                    </p>
                  </div>
                  <Link
                    to="/#newsletter"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20"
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
