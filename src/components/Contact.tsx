import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  Copy,
  Check,
  Send,
  MessageSquare,
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";

export const Contact: React.FC = (): React.ReactElement => {
  const { theme } = useTheme();
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const copyToClipboard = (
    text: string,
    type: string,
    e: React.MouseEvent
  ) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => {
      setCopiedType(null);
    }, 2000);
  };

  const contactMethods = [
    {
      id: "email",
      title: "Email",
      value: "saikumarreddy4681@gmail.com",
      link: "mailto:saikumarreddy4681@gmail.com",
      icon: Mail,
      actionLabel: "Send Email",
      copyable: true,
      iconColor: "text-orange-400",
    },
    {
      id: "phone",
      title: "Phone",
      value: "6300574681",
      link: "tel:6300574681",
      icon: Phone,
      actionLabel: "Call Directly",
      copyable: true,
      iconColor: "text-violet-400",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      value: "linkedin.com/in/sai-kumar-reddy-peddireddy-052807377",
      link: "https://www.linkedin.com/in/sai-kumar-reddy-peddireddy-052807377",
      icon: Linkedin,
      actionLabel: "Connect on LinkedIn",
      copyable: false,
      iconColor: "text-orange-400",
    },
    {
      id: "github",
      title: "GitHub",
      value: "github.com/saikumarreddy4681-hub",
      link: "https://github.com/saikumarreddy4681-hub",
      icon: Github,
      actionLabel: "View GitHub Profile",
      copyable: false,
      iconColor: "text-zinc-200",
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="obsidian-divider absolute top-0 inset-x-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-orange-400 mb-3"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>07 // Contact</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight"
          >
            Let&apos;s{" "}
            <span
              className={`text-transparent bg-clip-text bg-gradient-to-r ${theme.textGradient}`}
            >
              Connect
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto mt-4 leading-relaxed"
          >
            I&apos;m always interested in learning, building projects, and exploring opportunities to grow as a developer.
          </motion.p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contactMethods.map((method, index) => {
            const Icon = method.icon;
            const isCopied = copiedType === method.id;
            const isExternal = method.link.startsWith("http");

            return (
              <motion.a
                key={method.id}
                href={method.link}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                className="group flex flex-col justify-between p-6 rounded-2xl obsidian-card obsidian-card-hover hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-xl bg-[#09090b] border border-white/[0.08] group-hover:border-orange-500/40 transition-colors">
                      <Icon className={`w-5 h-5 ${method.iconColor}`} />
                    </div>

                    <div className="flex items-center gap-2">
                      {method.copyable && (
                        <button
                          onClick={(e) => copyToClipboard(method.value, method.id, e)}
                          title={`Copy ${method.title}`}
                          className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] text-zinc-300 hover:text-white border border-white/[0.08] transition-colors"
                          aria-label={`Copy ${method.title}`}
                        >
                          {isCopied ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      )}

                      <div className="p-2 rounded-lg bg-white/[0.05] text-zinc-400 group-hover:text-white group-hover:bg-white/[0.1] border border-white/[0.08] transition-all">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
                    {method.title}
                  </span>
                  <p className="text-base sm:text-lg font-semibold text-white tracking-wide mt-1 break-all">
                    {method.value}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs">
                  <span className="text-zinc-300 font-medium group-hover:text-white transition-colors">
                    {method.actionLabel}
                  </span>
                  {isCopied ? (
                    <span className="text-emerald-400 font-mono text-[11px] font-semibold">
                      Copied to clipboard!
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono text-zinc-500">
                      {method.copyable ? "Click card or copy icon" : "Opens in new tab"}
                    </span>
                  )}
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Direct Email CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-12 p-8 rounded-2xl obsidian-card obsidian-card-hover text-center"
        >
          <div className="max-w-xl mx-auto space-y-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              Open to Software Developer &amp; Internship Opportunities
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Computer Science Engineering student at Aurora Deemed to be University, eager to collaborate, build real-world full-stack applications, and contribute to engineering teams.
            </p>
            <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:saikumarreddy4681@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider text-white shadow-lg transition-all duration-200 hover:opacity-95"
                style={{ backgroundColor: theme.primary }}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Email Me Directly</span>
              </a>

              <button
                onClick={(e) =>
                  copyToClipboard("saikumarreddy4681@gmail.com", "cta-email", e)
                }
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs text-zinc-200 bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.1] transition-colors cursor-pointer"
              >
                {copiedType === "cta-email" ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-orange-400" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
