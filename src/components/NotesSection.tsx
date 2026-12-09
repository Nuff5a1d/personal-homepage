import React, { useCallback, useState } from 'react';
import { Copy, X } from 'lucide-react';
import { Lang, NoteItem, PROFILE, UI_TEXT } from '../data/profile';
import { useModalEffect } from '../hooks/useModalEffect';

interface NotesSectionProps {
  lang: Lang;
  onCopy: (text: string, feedback: string) => void;
}

export const NotesSection: React.FC<NotesSectionProps> = ({ lang, onCopy }) => {
  const [selectedNote, setSelectedNote] = useState<NoteItem | null>(null);

  const closeNote = useCallback(() => setSelectedNote(null), []);
  useModalEffect(Boolean(selectedNote), closeNote);

  return (
    <section
      id="notes"
      className="scroll-mt-20 py-20 sm:py-24 border-b border-[#171614]/10 dark:border-[#EFECE6]/10"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-9">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <h2 className="font-editorial text-[30px] sm:text-[40px] font-bold leading-[1.2] text-[#171614] dark:text-[#EFECE6]">
            {UI_TEXT.notes.heading[lang]}
          </h2>
          <p className="text-[15px] text-[#534F49] dark:text-[#A6A198] max-w-[440px] lg:text-right">
            {UI_TEXT.notes.subheading[lang]}
          </p>
        </div>

        {/* Single-column darkroom editorial journal list */}
        <div className="border-t border-[#171614]/15 dark:border-[#EFECE6]/15">
          {PROFILE.notes.map((note) => (
            <button
              key={note.id}
              type="button"
              onClick={() => setSelectedNote(note)}
              className="w-full text-left py-7 px-2 sm:px-3 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 grid grid-cols-1 md:grid-cols-[160px_1fr_108px] gap-3 md:gap-6 items-center hover:bg-black/[0.02] dark:hover:bg-[#141412] md:hover:pl-5 transition-all group"
            >
              <span className="font-code text-xs text-[#78736A] dark:text-[#6D6861]">
                {note.date} · {note.tag[lang]}
              </span>
              <div>
                <h3 className="font-editorial text-xl sm:text-[22px] font-medium text-[#171614] dark:text-[#EFECE6] group-hover:text-[#C83E2B] dark:group-hover:text-[#E04F33] transition-colors mb-1.5">
                  {note.title[lang]}
                </h3>
                <p className="text-sm text-[#534F49] dark:text-[#A6A198] leading-relaxed">
                  {note.excerpt[lang]}
                </p>
              </div>
              <span className="text-[13px] font-medium text-[#C83E2B] dark:text-[#E04F33] md:text-right">
                {UI_TEXT.notes.readMore[lang]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Note reader modal */}
      {selectedNote && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={closeNote}
        >
          <div
            className="w-full max-w-[660px] rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/20 p-6 sm:p-8 max-h-[88vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="font-code text-xs text-[#78736A] dark:text-[#6D6861] mb-2">
                  {selectedNote.date} · {selectedNote.tag[lang]} · {selectedNote.readTime[lang]}
                </div>
                <h3 className="font-editorial text-2xl font-bold leading-snug text-[#171614] dark:text-[#EFECE6]">
                  {selectedNote.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeNote}
                aria-label="Close note"
                className="p-2 rounded-full border border-[#171614]/15 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:text-[#171614] dark:hover:text-[#EFECE6] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-[15px] leading-[1.85] text-[#433F3A] dark:text-[#A6A198]">
              {selectedNote.paragraphs.map((p, idx) => (
                <p key={idx}>{p[lang]}</p>
              ))}
            </div>

            {selectedNote.takeaways.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#171614]/10 dark:border-[#EFECE6]/10">
                <div className="text-xs font-code text-[#78736A] dark:text-[#6D6861] mb-3">
                  {UI_TEXT.notes.takeaways[lang]}
                </div>
                <ul className="space-y-2 text-sm text-[#171614] dark:text-[#EFECE6]/90">
                  {selectedNote.takeaways.map((t, i) => (
                    <li key={i} className="pl-4 relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[9px] w-1.5 h-1.5 rounded-full bg-[#C83E2B] dark:bg-[#E04F33]"
                      />
                      {t[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-7 pt-5 border-t border-[#171614]/10 dark:border-[#EFECE6]/10 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  onCopy(selectedNote.shareCopy[lang], UI_TEXT.notes.copiedShare[lang])
                }
                className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#C83E2B] dark:bg-[#E04F33] hover:bg-[#B03221] dark:hover:bg-[#EA5E42] text-white text-sm font-medium transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{UI_TEXT.notes.copyShare[lang]}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
