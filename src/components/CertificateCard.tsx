import React from "react";
import { motion } from "motion/react";
import { Eye, Download, Calendar, Award } from "lucide-react";
import { CertificateData } from "./CertificateModal";

interface CertificateCardProps {
  certificate: CertificateData;
  onPreview: (certificate: CertificateData) => void;
  index: number;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onPreview,
  index,
}): React.ReactElement => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.12 }}
      className="flex"
    >
      <div className="group relative w-full flex flex-col rounded-2xl overflow-hidden border border-purple-500/30 bg-[#0d0d1a] hover:border-purple-400/60 transition-all duration-300 hover:shadow-[0_0_28px_rgba(139,92,246,0.25)]">

        {/* Certificate Image Thumbnail */}
        <div
          className="relative w-full overflow-hidden cursor-pointer bg-[#070710]"
          style={{ aspectRatio: "16/10" }}
          onClick={() => onPreview(certificate)}
          title="Click to view fullscreen"
        >
          <img
            src={certificate.image}
            alt={certificate.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />

          {/* Dark gradient at bottom of image */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-[#0d0d1a]/10 to-transparent" />

          {/* Hover overlay — View fullscreen hint */}
          <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
            <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600/90 text-white text-xs font-semibold shadow-lg">
              <Eye className="w-4 h-4" />
              View Fullscreen
            </span>
          </div>

          {/* Certificate ID badge — top left */}
          <div className="absolute top-3 left-3 z-10">
            <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/80 text-purple-300 border border-purple-500/40 backdrop-blur-md flex items-center gap-1">
              <Award className="w-3 h-3 text-yellow-400" />
              ID: {certificate.certificateId}
            </span>
          </div>

          {/* Partner badge — top right */}
          {certificate.credentialPartner && (
            <div className="absolute top-3 right-3 z-10">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-blue-600/90 text-white font-semibold shadow-md backdrop-blur-md">
                Partner: {certificate.credentialPartner}
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-col flex-1 px-5 pt-4 pb-5 gap-3">
          {/* Organization */}
          <p className="text-purple-400 text-xs font-semibold uppercase tracking-widest font-mono">
            {certificate.organization}
          </p>

          {/* Title */}
          <h3 className="text-white font-bold text-base sm:text-lg leading-snug group-hover:text-purple-200 transition-colors duration-200">
            {certificate.title}
          </h3>

          {/* Description */}
          <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
            {certificate.description}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-1">
            {/* Download */}
            <a
              href={certificate.image}
              download
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-zinc-200 hover:text-white text-xs font-semibold transition-all duration-200 flex-1"
              title="Download Certificate"
            >
              <Download className="w-3.5 h-3.5 text-purple-400" />
              <span>Download</span>
            </a>

            {/* View */}
            <button
              onClick={() => onPreview(certificate)}
              className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-600/80 hover:bg-purple-500 border border-purple-500/50 text-white text-xs font-semibold transition-all duration-200 flex-1 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>View</span>
            </button>
          </div>

          {/* Date at bottom */}
          <div className="flex items-center gap-1.5 text-zinc-500 text-[11px] font-mono pt-1">
            <Calendar className="w-3 h-3 text-purple-500" />
            <span>{certificate.duration}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CertificateCard;
