import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '@/src/constants';
import { motion } from 'motion/react';
import Tilt from 'react-parallax-tilt';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full"
    >
      <Tilt
        perspective={1000}
        glareEnable={true}
        glareMaxOpacity={0.1}
        glareColor="#ffffff"
        glarePosition="all"
        scale={1.02}
        className="h-full"
      >
        <article className="group flex flex-col h-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-flame-500/10 transition-all duration-500">
          <Link to={`/post/${post.id}`} className="relative aspect-video overflow-hidden">
            <img
              src={post.image}
              alt={post.title}
              className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-4 left-4">
              <span className="bg-flame-600 text-white text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded shadow-lg">
                {post.category}
              </span>
            </div>
          </Link>

          <div className="p-6 flex flex-col flex-grow relative">
            <motion.div 
              initial={{ opacity: 0.6 }}
              whileHover={{ opacity: 1, x: 5 }}
              className="flex items-center space-x-4 text-xs text-zinc-500 dark:text-zinc-400 mb-3 transition-all"
            >
              <div className="flex items-center space-x-1">
                <Calendar size={14} className="text-flame-500" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={14} className="text-flame-500" />
                <span>{post.readTime}</span>
              </div>
            </motion.div>

            <Link to={`/post/${post.id}`}>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-flame-600 transition-colors line-clamp-2 leading-tight">
                {post.title}
              </h3>
            </Link>
            
            <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 line-clamp-3 flex-grow">
              {post.excerpt}
            </p>

            <Link
              to={`/post/${post.id}`}
              className="inline-flex items-center space-x-2 text-sm font-bold text-flame-600 dark:text-flame-400 group/link mt-auto"
            >
              <span className="relative">
                Read Article
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-flame-600 transition-all duration-300 group-hover/link:w-full" />
              </span>
              <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
            </Link>
          </div>
        </article>
      </Tilt>
    </motion.div>
  );
}
