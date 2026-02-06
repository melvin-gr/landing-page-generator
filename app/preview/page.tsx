'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Monitor, Tablet, Smartphone } from 'lucide-react';
import PreviewFrame from '@/components/preview/PreviewFrame';
import { useLandingPageStore } from '@/lib/store';

type ViewportSize = 'desktop' | 'tablet' | 'mobile';

const viewportWidths: Record<ViewportSize, string> = {
  desktop: '100%',
  tablet: '768px',
  mobile: '375px',
};

export default function PreviewPage() {
  const router = useRouter();
  const { generatedContent } = useLandingPageStore();
  const [viewport, setViewport] = useState<ViewportSize>('desktop');

  if (!generatedContent) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-gray-400">No content generated yet.</p>
          <button
            onClick={() => router.push('/builder')}
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Go to Builder
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Toolbar */}
      <div className="sticky top-0 z-50 bg-gray-950 border-b border-gray-800 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.push('/builder')}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Editor</span>
          </button>

          {/* Viewport toggle */}
          <div className="flex items-center gap-1 bg-gray-800 rounded-xl p-1">
            {[
              { id: 'desktop' as ViewportSize, icon: <Monitor size={16} />, label: 'Desktop' },
              { id: 'tablet' as ViewportSize, icon: <Tablet size={16} />, label: 'Tablet' },
              { id: 'mobile' as ViewportSize, icon: <Smartphone size={16} />, label: 'Mobile' },
            ].map((vp) => (
              <button
                key={vp.id}
                onClick={() => setViewport(vp.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewport === vp.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {vp.icon}
                <span className="hidden sm:inline">{vp.label}</span>
              </button>
            ))}
          </div>

          <div className="text-sm text-gray-500">
            Preview Mode
          </div>
        </div>
      </div>

      {/* Preview area */}
      <div className="flex-1 flex justify-center p-4 overflow-auto">
        <motion.div
          className="bg-white overflow-auto shadow-2xl rounded-lg"
          animate={{
            width: viewportWidths[viewport],
            maxWidth: '100%',
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          style={{
            minHeight: '100vh',
          }}
        >
          <PreviewFrame />
        </motion.div>
      </div>

      {/* Floating back button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        onClick={() => router.push('/builder')}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-500 text-white px-5 py-3 rounded-full shadow-lg shadow-blue-600/25 flex items-center gap-2 text-sm font-medium transition-all hover:shadow-xl z-50"
      >
        <ArrowLeft size={16} />
        Back to Editor
      </motion.button>
    </div>
  );
}
