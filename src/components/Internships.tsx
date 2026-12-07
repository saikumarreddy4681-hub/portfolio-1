import React, { useState } from "react";
import { motion } from "motion/react";
import { Award, Sparkles } from "lucide-react";
import { CertificateCard } from "./CertificateCard";
import { CertificateModal, CertificateData } from "./CertificateModal";

export const CERTIFICATES_DATA: CertificateData[] = [
  {
    id: "cert-industrial-training",
    title: "Full Stack Web Development Industrial Training",
    organization: "VED UpSkilling",
    duration: "05/06/2026 to 05/08/2026",
    certificateId: "VEDIO1163",
    description:
      "Successfully completed Full Stack Web Development Industrial Training with commendable performance.",
    image: "/assets/certificates/industrial-training.png",
    badges: ["VED UpSkilling", "MSME", "#startupindia"],
  },
  {
    id: "cert-full-stack-internship",
    title: "Full Stack Web Development Internship",
    organization: "VED UpSkilling",
    credentialPartner: "Wipro",
    duration: "05/06/2026 to 05/08/2026",
    certificateId: "VEDIO1152",
    description:
      "Successfully completed Full Stack Web Development Internship. Credential Partner: Wipro.",
    image: "/assets/certificates/full-stack-internship.png",
    badges: ["VED UpSkilling", "Partner: Wipro", "AICTE", "MSME"],
  },
];

export const Internships: React.FC = (): React.ReactElement => {
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateData | null>(null);

  return (
    <section
      id="internships"
      className="relative py-24 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #09091a 0%, #0a0a1e 100%)" }}
    >
      {/* Subtle matrix-style top divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.10) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Section Header ── */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-purple-400 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Credentials</span>
            <Sparkles className="w-3.5 h-3.5" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4"
          >
            Certification{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
              Achievements
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto"
          >
            Learning, building and growing through real-world experience.
          </motion.p>
        </div>

        {/* ── Certificate Cards Grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {CERTIFICATES_DATA.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(c) => setSelectedCertificate(c)}
              index={index}
            />
          ))}
        </div>

        {/* ── Footer hint ── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.28 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] border border-purple-500/20 text-xs text-zinc-400">
            <Award className="w-3.5 h-3.5 text-purple-400" />
            <span>Click &ldquo;View&rdquo; on any card to open the full-screen certificate viewer.</span>
          </div>
        </motion.div>
      </div>

      {/* ── Modal ── */}
      <CertificateModal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        certificate={selectedCertificate}
      />

      {/* Subtle bottom divider glow */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />
    </section>
  );
};

export default Internships;
