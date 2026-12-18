import React from 'react';
import { motion } from 'motion/react';
import { Ruler, FileCheck, ShieldCheck } from 'lucide-react';
import { TEAM } from '../data/surfaces';
import { useLang } from '../LangContext';

export const AboutSection: React.FC = () => {
  const { t, lang } = useLang();

  const values = [
    { icon: Ruler, title: t.about.value1Title, body: t.about.value1Body },
    { icon: FileCheck, title: t.about.value2Title, body: t.about.value2Body },
    { icon: ShieldCheck, title: t.about.value3Title, body: t.about.value3Body },
  ];

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-28 bg-[#F7F5F1]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[13px] font-medium tracking-[0.06em] text-[#8A6A3D] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
              {t.about.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#14181C] max-w-[620px]">
              {t.about.title}
            </h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-[#4A4E54] max-w-[600px]">
              {t.about.body}
            </p>
            <p className="mt-4 text-[16px] leading-[1.8] text-[#4A4E54] max-w-[600px]">
              {t.about.body2}
            </p>

            <div className="mt-12">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#6A6E74] uppercase mb-6" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.about.leadership}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TEAM.map((person) => (
                  <div key={person.name} className="flex items-start gap-4 border-t border-[#E3DDD3] pt-5">
                    <div className="w-12 h-12 shrink-0 bg-[#14181C] text-[#F7F5F1] flex items-center justify-center text-[14px] font-medium tracking-[0.04em]">
                      {person.initials}
                    </div>
                    <div>
                      <p className="text-[16px] font-medium text-[#14181C] leading-snug">
                        {lang === 'ur' ? person.nameUr : person.name}
                      </p>
                      <p className="mt-1 text-[13px] text-[#6A5A3A]">
                        {lang === 'ur' ? person.roleUr : person.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="bg-[#EFECE6] border border-[#E3DDD3] p-6 sm:p-8 lg:p-10">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#6A6E74] uppercase mb-8" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.about.valuesTitle}
              </p>
              <div className="space-y-8">
                {values.map((v) => {
                  const Icon = v.icon;
                  return (
                    <div key={v.title} className="flex gap-4">
                      <div className="w-10 h-10 shrink-0 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#6A5A3A]">
                        <Icon className="w-4.5 h-4.5" strokeWidth={1.5} />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-medium text-[#14181C]">{v.title}</h3>
                        <p className="mt-2 text-[14px] leading-[1.75] text-[#4A4E54] max-w-[420px]">{v.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-10 pt-8 border-t border-[#D6D0C6] flex items-center gap-4">
                <img src="./images/siddiqui-crest.png" alt="Siddiqui Enterprises crest" className="w-14 h-14 object-contain" />
                <div>
                  <p className="font-serif text-[18px] text-[#14181C]">Siddiqui Enterprises</p>
                  <p className="text-[13px] text-[#6A6E74] mt-1">Private Limited · Dina, Punjab</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
