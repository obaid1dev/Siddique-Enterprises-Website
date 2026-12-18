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
    <section id="about" className="py-20 sm:py-28 bg-[#F7F5F1]">
      <div className="max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-[#8A6A3D]" aria-hidden="true" />
              <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.14em] text-[#7A5C35] uppercase" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.about.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-[clamp(2.1rem,4vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14181C] max-w-[620px]">
              {t.about.title}
            </h2>
            <p className="mt-7 text-[16px] leading-[1.9] text-[#4A4E54] max-w-[560px]">
              {t.about.body}
            </p>
            <p className="mt-4 text-[16px] leading-[1.9] text-[#4A4E54] max-w-[560px]">
              {t.about.body2}
            </p>

            <div className="mt-10 flex items-center gap-4 pt-8 border-t border-[#DDD7CB]">
              <img src="./images/siddiqui-crest.png" alt="Siddiqui Enterprises crest" className="w-14 h-14 object-contain" />
              <div>
                <p className="font-serif text-[22px] text-[#14181C] leading-none">Siddiqui Enterprises</p>
                <p className="text-[13px] text-[#6A6E74] mt-2">Private Limited · Dina, Punjab</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            <div className="sm:col-span-2 bg-[#14181C] text-[#F7F5F1] p-7 sm:p-8">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#C8A97A] uppercase mb-6" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.about.leadership}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {TEAM.map((person) => (
                  <div key={person.name} className="border-t border-[#F7F5F1]/15 pt-5">
                    <p className="text-[12px] text-[#C8A97A] mb-3 tabular-nums">{person.initials}</p>
                    <p className="font-serif text-[28px] leading-[1.15] text-[#F7F5F1]">
                      {lang === 'ur' ? person.nameUr : person.name}
                    </p>
                    <p className="mt-3 text-[13px] text-[#CFC9BF]">
                      {lang === 'ur' ? person.roleUr : person.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2 bg-[#EFECE6] border border-[#DDD7CB] p-7 sm:p-8">
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#6A6E74] uppercase mb-8" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                {t.about.valuesTitle}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {values.map((v, i) => {
                  const Icon = v.icon;
                  return (
                    <div key={v.title} className="border-t border-[#D6D0C6] pt-5">
                      <div className="flex items-center justify-between gap-4 mb-5">
                        <div className="w-10 h-10 border border-[#D6D0C6] bg-[#F7F5F1] flex items-center justify-center text-[#7A5C35]">
                          <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
                        </div>
                        <span className="text-[12px] text-[#8A6A3D] tabular-nums">0{i + 1}</span>
                      </div>
                      <h3 className="text-[16px] font-medium text-[#14181C] leading-snug">{v.title}</h3>
                      <p className="mt-3 text-[14px] leading-[1.8] text-[#4A4E54]">{v.body}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

