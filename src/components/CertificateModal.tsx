import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Download, ExternalLink, Award, Calendar, CheckCircle2 } from "lucide-react";

export interface CertificateData {
  id: string;
  title: string;
  organization: string;
  credentialPartner?: string;
  duration: string;
  certificateId: string;
  description: string;
  image: string;
  badges: string[];
}

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  certificate: CertificateData | null;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  certificate,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && certificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-4xl obsidian-card border border-white/[0.15] rounded-2xl shadow-2xl overflow-hidden z-10 my-auto flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08] bg-[#121216]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                    {certificate.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-mono">
                    {certificate.organization}{" "}
                    {certificate.credentialPartner && (
                      <span className="text-orange-400">
                        • Credential Partner: {certificate.credentialPartner}
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={certificate.image}
                  download
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-xs font-mono text-zinc-200 hover:text-white transition-colors"
                  title="Download Certificate"
                >
                  <Download className="w-4 h-4 text-orange-400" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
                  aria-label="Close certificate modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Image Display */}
            <div className="relative bg-[#09090b] p-3 sm:p-6 flex items-center justify-center max-h-[72vh] overflow-auto">
              <img
                src={certificate.image}
                alt={certificate.title}
                className="max-h-[65vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/[0.08]"
              />
            </div>

            {/* Footer */}
            <div className="px-5 py-3.5 bg-[#111114] border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-4 text-zinc-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-orange-400" />
                  <span>{certificate.duration}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>ID: {certificate.certificateId}</span>
                </span>
              </div>

              <a
                href={certificate.image}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-mono text-orange-400 hover:underline"
              >
                <span>Open Raw Image</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CertificateModal;
