import { Header } from './Header';
import { Footer } from './Footer';
import { CustomCursor } from './CustomCursor';
import { BackToTop } from './BackToTop';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col selection:bg-flame-500 selection:text-white">
      <CustomCursor />
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="flex-grow"
      >
        {children}
      </motion.main>
      <Footer />
      <BackToTop />
    </div>
  );
}
