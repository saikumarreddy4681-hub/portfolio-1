import React from "react";
import { motion } from "motion/react";
import {
  Eye,
  Download,
  Calendar,
  Award,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { TiltCard } from "@/components/ui/tilt-card";
import { CertificateData } from "./CertificateModal";
import { useTheme } from "@/context/ThemeContext";

interface CertificateCardProps {
  certificate: CertificateData;
  onPreview: (certificate: CertificateData) => void;
  index: number;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onPreview,
  index,
}) => {
  const { theme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className="flex"
    >
      <TiltCard className="w-full flex" maxTilt={4}>
        <div className="group relative w-full flex flex-col rounded-2xl obsidian-card obsidian-card-hover overflow-hidden">
          {/* Certificate Image Preview */}
          <div
            className="relative aspect-[16/10] w-full overflow-hidden bg-[#09090b] border-b border-white/[0.08] cursor-pointer"
            onClick={() => onPreview(certificate)}
          >
            <img
              src={certificate.image}
              alt={certificate.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 opacity-95 group-hover:opacity-100"
              loading="lazy"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-transparent opacity-45" />

            {/* Hover Action Overlay */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
              <span
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs font-semibold shadow-lg transition-transform duration-200 hover:scale-105"
                style={{ backgroundColor: theme.primary }}
              >
                <Eye className="w-4 h-4" />
                <span>View Fullscreen</span>
              </span>
            </div>

            {/* Certificate ID Badge */}
            <div className="absolute top-3 left-3 z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/80 text-zinc-200 border border-white/15 backdrop-blur-md flex items-center gap-1">
                <Award className="w-3 h-3 text-orange-400" />
                <span>ID: {certificate.certificateId}</span>
              </span>
            </div>

            {/* Partner Badge */}
            {certificate.credentialPartner && (
              <div className="absolute top-3 right-3 z-10">
                <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-violet-600/90 text-white font-semibold shadow-md backdrop-blur-md">
                  Partner: {certificate.credentialPartner}
                </span>
              </div>
            )}
          </div>

          {/* Card Content */}
          <div className="p-6 flex flex-col flex-1 justify-between gap-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400 mb-2.5 font-mono">
                <span className="flex items-center gap-1.5 text-orange-400 font-semibold">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{certificate.organization}</span>
                </span>

                <span className="flex items-center gap-1.5 text-zinc-300">
                  <Calendar className="w-3.5 h-3.5 text-violet-400" />
                  <span>{certificate.duration}</span>
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-white tracking-tight leading-snug group-hover:text-orange-200 transition-colors">
                {certificate.title}
              </h3>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mt-2.5">
                {certificate.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {certificate.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[11px] font-mono bg-[#09090b] text-zinc-200 border border-white/[0.08]"
                  >
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
              <button
                onClick={() => onPreview(certificate)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-white shadow-md transition-all duration-200 cursor-pointer hover:opacity-95"
                style={{ backgroundColor: theme.primary }}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Certificate</span>
              </button>

              <a
                href={certificate.image}
                download
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-mono font-medium text-zinc-300 hover:text-white bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] transition-colors"
                title="Download Certificate"
              >
                <Download className="w-3.5 h-3.5 text-orange-400" />
                <span className="hidden sm:inline">Save</span>
              </a>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default CertificateCard;
