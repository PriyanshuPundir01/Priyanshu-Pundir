import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ProjectLightboxModalProps {
  previewImage: { url: string; title: string } | null;
  onClose: () => void;
}

export const ProjectLightboxModal: React.FC<ProjectLightboxModalProps> = ({
  previewImage,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {previewImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl max-h-[90vh] w-full bg-[#111] rounded-[24px] sm:rounded-[32px] border border-white/20 p-2 sm:p-4 shadow-2xl flex flex-col items-center cursor-default"
          >
            <div className="w-full flex items-center justify-between px-3 py-2 border-b border-white/10 mb-2">
              <span className="text-white text-sm sm:text-base font-medium tracking-wide">
                {previewImage.title}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="relative w-full max-h-[80vh] overflow-y-auto rounded-[18px] sm:rounded-[24px] bg-[#0c0c0c] flex items-start justify-center p-1 sm:p-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-purple-500/40 [&::-webkit-scrollbar-thumb]:rounded-full">
              <img
                src={previewImage.url}
                alt={previewImage.title}
                className="w-full max-w-full h-auto max-h-none object-contain rounded-[14px]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectLightboxModal;
