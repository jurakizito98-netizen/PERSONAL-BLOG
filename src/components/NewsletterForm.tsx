import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section id="newsletter" className="py-20 bg-zinc-900 dark:bg-black rounded-3xl overflow-hidden relative border border-zinc-800">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-64 h-64 bg-flame-600 rounded-full -translate-x-1/2 -translate-y-1/2 blur-[100px]"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600 rounded-full translate-x-1/2 translate-y-1/2 blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            Join the <span className="text-flame-500">Newsletter</span>
          </h2>
          <p className="text-zinc-400 text-lg mb-8">
            Get the latest articles, resources, and insights delivered straight to your inbox. 
            No spam, just pure value.
          </p>

          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col items-center"
              >
                <CheckCircle2 size={48} className="text-flame-500 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">You're on the list!</h3>
                <p className="text-zinc-400">Check your inbox for a confirmation email.</p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-medium text-white underline underline-offset-4 hover:text-flame-500 transition-colors"
                >
                  Subscribe another email
                </button>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4"
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow bg-white/5 backdrop-blur-md border border-white/10 rounded-xl px-6 py-4 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-flame-500/50 transition-all"
                />
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  animate={{ 
                    boxShadow: ["0 0 0 0 rgba(234, 88, 12, 0)", "0 0 0 10px rgba(234, 88, 12, 0.2)", "0 0 0 0 rgba(234, 88, 12, 0)"]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="bg-flame-600 text-white font-bold px-8 py-4 rounded-xl hover:bg-flame-700 transition-colors flex items-center justify-center space-x-2 disabled:opacity-70"
                >
                  {status === 'loading' ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>Subscribe Now</span>
                      <Send size={18} />
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
          
          <p className="mt-6 text-zinc-500 text-xs">
            By subscribing, you agree to our Privacy Policy and consent to receive updates.
          </p>
        </div>
      </div>
    </section>
  );
}
