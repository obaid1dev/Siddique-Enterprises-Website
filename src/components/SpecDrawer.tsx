import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, MessageCircle } from 'lucide-react';
import { SurfaceItem } from '../data/surfaces';
import { buildServiceWhatsAppMessage, buildWhatsAppHref } from '../utils/whatsapp';
import { SurfaceSpecimenVisual } from './SurfaceSpecimenVisual';
import { useLang } from '../LangContext';

interface Props {
  item: SurfaceItem | null;
  onClose: () => void;
  onInquire: (serviceName: string) => void;
}

export const SpecDrawer: React.FC<Props> = ({ item, onClose, onInquire }) => {
  const [selectedFinish, setSelectedFinish] = useState(0);
  const [imgError, setImgError] = useState(false);
  const { t, lang } = useLang();

  useEffect(() => {
    setSelectedFinish(0);
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  const activeFinish = item?.finishes[selectedFinish];
  const title = item ? (lang === 'ur' ? item.titleUr : item.title) : '';
  const summary = item ? (lang === 'ur' ? item.summaryUr : item.summary) : '';
  const warranty = item ? (lang === 'ur' ? item.warrantyLabelUr : item.warrantyLabel) : '';

  const whatsappHref = item
    ? buildWhatsAppHref(
        buildServiceWhatsAppMessage({
          serviceTitle: lang === 'ur' ? item.title : item.title,
          finishName: activeFinish ? (lang === 'ur' ? activeFinish.nameUr : activeFinish.name) : undefined,
          lang,
        })
      )
    : '#';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key={item.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-title"
        >
          <div onClick={onClose} className="fixed inset-0 bg-[#14181C]/45 backdrop-blur-[2px]" />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[620px] bg-[#F7F5F1] border-l border-[#DDD7CB] h-full overflow-y-auto flex flex-col"
          >
            <div className="sticky top-0 z-20 bg-[#F7F5F1]/96 backdrop-blur-sm border-b border-[#DDD7CB] px-5 sm:px-7 py-4 flex items-center justify-between gap-4">
              <p className="text-[12px] tracking-[0.12em] uppercase text-[#6A6E74]" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>{t.drawer.specs}</p>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.drawer.close}
                className="p-2.5 border border-[#D6D0C6] bg-white text-[#14181C] hover:bg-[#14181C] hover:text-[#F7F5F1] transition-colors duration-150 rounded-none cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="p-5 sm:p-7 lg:p-8 space-y-8 flex-1">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#DCD6CB]">
                {!imgError ? (
                  <img src={item.imageUrl} alt={item.imageAlt} onError={() => setImgError(true)} className="w-full h-full object-cover" />
                ) : (
                  <SurfaceSpecimenVisual type={item.specimenType} title={title} />
                )}
              </div>

              <div>
                <p className="text-[12px] tracking-[0.12em] uppercase text-[#7A5C35] mb-4" style={{ letterSpacing: lang === 'ur' ? '0' : undefined }}>
                  {lang === 'ur' ? item.specLineUr : item.specLine}
                </p>
                <h2 id="drawer-title" className="font-serif text-[36px] sm:text-[42px] font-medium leading-[1.1] text-[#14181C] tracking-[-0.02em]">
                  {title}
                </h2>
                <p className="mt-4 text-[15px] leading-[1.85] text-[#4A4E54]">{summary}</p>
                <div className="mt-5 inline-flex px-3 py-2 bg-[#EFECE6] border border-[#DDD7CB] text-[12px] font-medium text-[#6A5A3A]">
                  {warranty}
                </div>
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#14181C] mb-4">{t.drawer.finish}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {item.finishes.map((f, idx) => {
                    const active = idx === selectedFinish;
                    return (
                      <button
                        key={f.code}
                        type="button"
                        onClick={() => setSelectedFinish(idx)}
                        className={`p-3 text-left border rounded-none transition-colors duration-150 cursor-pointer flex sm:block items-center gap-3 ${
                          active ? 'border-[#14181C] bg-white' : 'border-[#DDD7CB] bg-white/60 hover:border-[#8A6A3D]'
                        }`}
                      >
                        <div className="w-10 h-10 sm:w-full sm:h-10 border border-[#14181C]/10 shrink-0" style={{ backgroundColor: f.swatchHex }} />
                        <div className="sm:mt-3">
                          <p className="text-[12px] font-medium text-[#14181C] leading-snug">
                            {lang === 'ur' ? f.nameUr : f.name}
                          </p>
                          <p className="mt-1 text-[11px] text-[#6A6E74] tabular-nums">{f.code}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[13px] font-medium text-[#14181C] mb-4">{t.drawer.specs}</p>
                <dl className="divide-y divide-[#DDD7CB] border-t border-b border-[#DDD7CB]">
                  {[
                    { label: lang === 'ur' ? 'موٹائی / بناوٹ' : 'Build / thickness', value: lang === 'ur' ? item.specs.thicknessUr : item.specs.thickness },
                    { label: lang === 'ur' ? 'موسم مزاحمت' : 'Weather resistance', value: lang === 'ur' ? item.specs.weatherOrFireRatingUr : item.specs.weatherOrFireRating },
                    { label: lang === 'ur' ? 'مواد' : 'Material', value: lang === 'ur' ? item.specs.coreMaterialUr : item.specs.coreMaterial },
                    { label: lang === 'ur' ? 'مدت' : 'Typical timeline', value: lang === 'ur' ? item.specs.turnaroundUr : item.specs.turnaround },
                    { label: lang === 'ur' ? 'وارنٹی' : 'Warranty', value: lang === 'ur' ? item.specs.warrantyUr : item.specs.warranty },
                    { label: t.drawer.application, value: lang === 'ur' ? item.specs.applicationUr : item.specs.application },
                  ].map((row) => (
                    <div key={row.label} className="py-4 grid grid-cols-3 gap-4 text-[13px]">
                      <dt className="text-[#6A6E74] col-span-1">{row.label}</dt>
                      <dd className="text-[#14181C] col-span-2 leading-[1.75]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div className="sticky bottom-0 bg-[#F7F5F1]/96 backdrop-blur-sm border-t border-[#DDD7CB] p-5 sm:p-7 flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-4 bg-[#1F4A3A] text-[#F7F5F1] text-[14px] font-medium rounded-none hover:bg-[#183A2E] transition-colors duration-150"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                {t.drawer.inquire}
              </a>
              <button
                type="button"
                onClick={() => onInquire(lang === 'ur' ? item.titleUr : item.title)}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-4 bg-transparent text-[#14181C] border border-[#14181C] text-[14px] font-medium rounded-none hover:bg-[#14181C] hover:text-[#F7F5F1] transition-colors duration-150 cursor-pointer"
              >
                {lang === 'ur' ? 'سائٹ وزٹ بک کریں' : 'Book a site visit'}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
