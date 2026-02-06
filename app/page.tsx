'use client';

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Zap, Palette, Type } from 'lucide-react';

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center px-4">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-500/20 rounded-full px-4 py-2 text-blue-400 text-sm">
            <Sparkles size={16} />
            AI-Powered Landing Page Generator
          </div>
          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent leading-tight">
            Build stunning landing pages in minutes
          </h1>
          <p className="text-lg text-gray-400 max-w-xl mx-auto">
            Click through a simple wizard, let AI generate the content, and get a professional landing page. No coding required.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <button
            onClick={() => router.push('/builder')}
            className="group inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-blue-600/25 transition-all hover:shadow-xl hover:shadow-blue-600/30"
          >
            Start Building
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-3 gap-6 pt-12"
        >
          {[
            { icon: <Zap size={24} />, title: '7-Step Wizard', desc: 'Click through simple choices' },
            { icon: <Palette size={24} />, title: 'Custom Design', desc: 'Colors, fonts & layouts' },
            { icon: <Type size={24} />, title: 'AI Content', desc: 'Professional copy generated' },
          ].map((feature, i) => (
            <div key={i} className="p-4 rounded-2xl bg-gray-800/30 border border-gray-700/30 space-y-2">
              <div className="text-blue-400">{feature.icon}</div>
              <h3 className="text-sm font-semibold">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
