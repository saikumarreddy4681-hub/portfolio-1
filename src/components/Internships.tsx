import React, { useState } from "react";
import { motion } from "motion/react";
import { Award, ShieldCheck } from "lucide-react";
import { CertificateCard } from "./CertificateCard";
import { CertificateModal, CertificateData } from "./CertificateModal";
import { useTheme } from "@/context/ThemeContext";

export const CERTIFICATES_DATA: CertificateData[] = [
  {
    id: "cert-industrial-training",
    title: "Full Stack Web Development Industrial Training",
    organization: "VED UpSkilling",
    duration: "05/06/2026 to 05/08/2026",
    certificateId: "VEDIO1163",
    description:
      "Successfully completed Full Stack Web Development Industrial Training.",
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
      "Successfully completed Full Stack Web Development Internship.",
    image: "/assets/certificates/full-stack-internship.png",
    badges: ["VED UpSkilling", "Partner: Wipro", "AICTE", "MSME"],
  },
];

export const Internships: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateData | null>(null);

  return (
    <section id="internships" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>05 // Verified Credentials</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Internships &amp;{" "}
              <span
                className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
              >
                Certifications
              </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-zinc-400 text-sm sm:text-base max-w-md"
          >
            Building practical skills through real-world learning experiences.
          </motion.p>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {CERTIFICATES_DATA.map((cert, index) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(c) => setSelectedCertificate(c)}
              index={index}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl obsidian-card text-xs text-zinc-400">
            <Award className="w-3.5 h-3.5 text-orange-400" />
            <span>Click &ldquo;View Certificate&rdquo; on any card to open the full-screen viewer.</span>
          </div>
        </motion.div>
      </div>

      {/* Full-Screen Certificate Viewer */}
      <CertificateModal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        certificate={selectedCertificate}
      />
    </section>
  );
};

export default Internships;
