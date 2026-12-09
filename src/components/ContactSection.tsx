import React, { useEffect, useState } from 'react';
import { GuestMessage, Lang, PROFILE, UI_TEXT } from '../data/profile';

interface ContactSectionProps {
  lang: Lang;
  onCopy: (text: string, feedback: string) => void;
  onOpenQr: () => void;
  onOpenOfficialQr: () => void;
  onNotify: (msg: string) => void;
  prefillSignal?: { topicIndex: number; text: string; nonce: number } | null;
}

const STORAGE_KEY = 'personal_homepage_guest_messages_v2';

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  onCopy,
  onOpenQr,
  onOpenOfficialQr,
  onNotify,
  prefillSignal,
}) => {
  const topics = UI_TEXT.contact.topics[lang];
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const selectedTopic = topics[selectedTopicIdx] ?? topics[0];
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [botcheck, setBotcheck] = useState('');

  const [messages, setMessages] = useState<GuestMessage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return PROFILE.initialMessages;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (!prefillSignal) return;
    setSelectedTopicIdx(prefillSignal.topicIndex);
    setContent(prefillSignal.text);
  }, [prefillSignal]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (botcheck) return;

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();
    const trimmedContent = content.trim();
    if (!trimmedName || !trimmedContent) {
      onNotify(
        lang === 'zh'
          ? '请先填写你的称呼和留言内容'
          : 'Please enter your name and message'
      );
      return;
    }

    setSubmitting(true);
    const today = new Date().toISOString().slice(0, 10);
    const newMessage: GuestMessage = {
      id: `msg-${Date.now()}`,
      name: trimmedName,
      contact: trimmedContact || undefined,
      topic: selectedTopic,
      content: trimmedContent,
      createdAt: today,
    };

    const requests: Promise<unknown>[] = [];

    const web3formsKey = (
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
      PROFILE.contact.web3formsAccessKey ||
      ''
    ).trim();

    if (web3formsKey) {
      const emailPayload: Record<string, string> = {
        access_key: web3formsKey,
        subject: `【kamisama.si 新留言】${selectedTopic} - 来自 ${trimmedName}`,
        from_name: 'kamisama.si 个人主页',
        name: trimmedName,
        topic: selectedTopic,
        contact: trimmedContact || '未填写',
        message: [
          `主题：${selectedTopic}`,
          `称呼：${trimmedName}`,
          `联系方式：${trimmedContact || '未填写'}`,
          '',
          '留言内容：',
          trimmedContent,
        ].join('\n'),
      };
      if (trimmedContact.includes('@')) {
        emailPayload.replyto = trimmedContact;
      }
      requests.push(
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(emailPayload),
        })
      );
    }

    requests.push(
      fetch('/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          contact: trimmedContact,
          topic: selectedTopic,
          content: trimmedContent,
          createdAt: today,
          botcheck: '',
        }),
      })
    );

    if (PROFILE.contact.messageWebhookUrl) {
      requests.push(
        fetch(PROFILE.contact.messageWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newMessage),
        })
      );
    }

    try {
      await Promise.allSettled(requests);
    } finally {
      setMessages((prev) => [newMessage, ...prev].slice(0, 12));
      setName('');
      setContact('');
      setContent('');
      setSubmitting(false);
      onNotify(
        lang === 'zh'
          ? '留言已发送，感谢来访！'
          : 'Message sent — thank you for reaching out!'
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-9">
        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-start">
          {/* Left: Direct channels (CSDN blog lives cleanly here only) */}
          <div>
            <h2 className="font-editorial text-[32px] sm:text-[38px] font-bold leading-[1.2] text-[#171614] dark:text-[#EFECE6] mb-3.5">
              {UI_TEXT.contact.heading[lang]}
            </h2>
            <p className="text-[15px] text-[#534F49] dark:text-[#A6A198] leading-relaxed">
              {UI_TEXT.contact.subheading[lang]}
            </p>

            <div className="mt-7 border-t border-[#171614]/15 dark:border-[#EFECE6]/15">
              <div className="py-4 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#534F49] dark:text-[#A6A198]">
                  {lang === 'zh' ? '个人微信' : 'WeChat'} ·{' '}
                  <strong className="text-[#171614] dark:text-[#EFECE6] font-medium">
                    {PROFILE.contact.wechatId}
                  </strong>
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onCopy(
                        PROFILE.contact.wechatId,
                        lang === 'zh'
                          ? `已复制微信号：${PROFILE.contact.wechatId}`
                          : `Copied WeChat: ${PROFILE.contact.wechatId}`
                      )
                    }
                    className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
                  >
                    {lang === 'zh' ? '复制' : 'Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenQr}
                    className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
                  >
                    {lang === 'zh' ? '扫码' : 'QR'}
                  </button>
                </div>
              </div>

              <div className="py-4 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#534F49] dark:text-[#A6A198]">
                  {lang === 'zh' ? '微信公众号' : 'Official Account'} ·{' '}
                  <strong className="text-[#171614] dark:text-[#EFECE6] font-medium">
                    {PROFILE.contact.officialAccountName}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={onOpenOfficialQr}
                  className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors shrink-0"
                >
                  {lang === 'zh' ? '关注二维码' : 'Scan QR'}
                </button>
              </div>

              <div className="py-4 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#534F49] dark:text-[#A6A198]">
                  {lang === 'zh' ? '抖音主号' : 'Douyin'} ·{' '}
                  <strong className="text-[#171614] dark:text-[#EFECE6] font-medium">
                    {PROFILE.contact.douyinName} ({PROFILE.contact.douyinId})
                  </strong>
                </span>
                <a
                  href={PROFILE.contact.douyinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors shrink-0"
                >
                  {lang === 'zh' ? '前往主页' : 'Open'}
                </a>
              </div>

              <div className="py-4 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#534F49] dark:text-[#A6A198]">
                  {lang === 'zh' ? '电子邮箱' : 'Email'} ·{' '}
                  <strong className="text-[#171614] dark:text-[#EFECE6] font-medium">
                    {PROFILE.contact.email}
                  </strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onCopy(
                      PROFILE.contact.email,
                      lang === 'zh' ? '已复制邮箱地址' : 'Copied email address'
                    )
                  }
                  className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors shrink-0"
                >
                  {lang === 'zh' ? '复制' : 'Copy'}
                </button>
              </div>

              <div className="py-4 border-b border-[#171614]/10 dark:border-[#EFECE6]/10 flex items-center justify-between gap-3 text-sm">
                <span className="text-[#534F49] dark:text-[#A6A198]">
                  GitHub & {PROFILE.contact.blogName[lang]}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={PROFILE.contact.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href={PROFILE.contact.blogUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3.5 py-1 rounded-full text-xs border border-[#171614]/20 dark:border-[#EFECE6]/20 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614] dark:hover:border-[#EFECE6] hover:text-[#171614] dark:hover:text-[#EFECE6] transition-colors"
                  >
                    CSDN
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Darkroom Guestbook Card */}
          <div className="rounded-2xl bg-[#FAF8F3] dark:bg-[#141412] border border-[#171614]/15 dark:border-[#EFECE6]/15 p-7 sm:p-9">
            <h3 className="font-editorial text-[22px] font-bold text-[#171614] dark:text-[#EFECE6] mb-4">
              {lang === 'zh' ? '写一张暗房留言签' : 'Leave a Note'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot */}
              <input
                type="text"
                name="botcheck"
                value={botcheck}
                onChange={(e) => setBotcheck(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
              />

              {/* Topic selection */}
              <div className="flex flex-wrap gap-2">
                {topics.map((topic, idx) => {
                  const active = idx === selectedTopicIdx;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopicIdx(idx)}
                      className={[
                        'px-3.5 py-1 rounded-full text-xs border transition-colors',
                        active
                          ? 'bg-[#171614] dark:bg-[#EFECE6] text-[#F4F1EA] dark:text-[#0B0B0A] border-[#171614] dark:border-[#EFECE6] font-medium'
                          : 'border-[#171614]/15 dark:border-[#EFECE6]/15 text-[#534F49] dark:text-[#A6A198] hover:border-[#171614]/40 dark:hover:border-[#EFECE6]/40',
                      ].join(' ')}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="guest-name"
                    className="block text-xs text-[#78736A] dark:text-[#A6A198] mb-1.5"
                  >
                    {lang === 'zh' ? '你的称呼' : 'Your Name'}
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={UI_TEXT.contact.namePlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F4F1EA] dark:bg-[#0B0B0A] border border-[#171614]/20 dark:border-[#EFECE6]/20 text-sm text-[#171614] dark:text-[#EFECE6] placeholder:text-[#78736A]/70 dark:placeholder:text-[#6D6861] focus:outline-none focus:border-[#C83E2B] dark:focus:border-[#E04F33]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="guest-contact"
                    className="block text-xs text-[#78736A] dark:text-[#A6A198] mb-1.5"
                  >
                    {lang === 'zh' ? '微信 / 邮箱（选填）' : 'WeChat / Email (Optional)'}
                  </label>
                  <input
                    id="guest-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={UI_TEXT.contact.contactPlaceholder[lang]}
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#F4F1EA] dark:bg-[#0B0B0A] border border-[#171614]/20 dark:border-[#EFECE6]/20 text-sm text-[#171614] dark:text-[#EFECE6] placeholder:text-[#78736A]/70 dark:placeholder:text-[#6D6861] focus:outline-none focus:border-[#C83E2B] dark:focus:border-[#E04F33]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="guest-content"
                  className="block text-xs text-[#78736A] dark:text-[#A6A198] mb-1.5"
                >
                  {lang === 'zh' ? '留言内容' : 'Message'}
                </label>
                <textarea
                  id="guest-content"
                  rows={4}
                  required
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder={UI_TEXT.contact.messagePlaceholder[lang]}
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#F4F1EA] dark:bg-[#0B0B0A] border border-[#171614]/20 dark:border-[#EFECE6]/20 text-sm text-[#171614] dark:text-[#EFECE6] placeholder:text-[#78736A]/70 dark:placeholder:text-[#6D6861] focus:outline-none focus:border-[#C83E2B] dark:focus:border-[#E04F33] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs text-[#78736A] dark:text-[#6D6861]">
                  {lang === 'zh'
                    ? '提交后自动邮件与微信推送提醒作者'
                    : 'Notifies me directly via email & push'}
                </span>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-2.5 rounded-md bg-[#C83E2B] dark:bg-[#E04F33] hover:bg-[#B03221] dark:hover:bg-[#EA5E42] disabled:opacity-60 text-white text-sm font-medium transition-colors"
                >
                  {submitting
                    ? lang === 'zh'
                      ? '发送中...'
                      : 'Sending...'
                    : UI_TEXT.contact.submit[lang]}
                </button>
              </div>
            </form>

            {/* Recent messages compact preview */}
            {messages.length > 0 && (
              <div className="mt-7 pt-6 border-t border-[#171614]/10 dark:border-[#EFECE6]/10">
                <div className="font-code text-xs text-[#78736A] dark:text-[#6D6861] mb-3.5">
                  {UI_TEXT.contact.recentMessages[lang]}
                </div>
                <div className="space-y-3">
                  {messages.slice(0, 2).map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 rounded-lg bg-[#F4F1EA]/70 dark:bg-[#0B0B0A]/75 border border-[#171614]/10 dark:border-[#EFECE6]/10 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1">
                        <span className="font-medium text-[#171614] dark:text-[#EFECE6]">
                          {m.name}
                          <span className="ml-2 text-[#78736A] dark:text-[#6D6861] font-normal">
                            {m.topic}
                          </span>
                        </span>
                        <span className="font-code text-[11px] text-[#78736A] dark:text-[#6D6861]">
                          {m.createdAt}
                        </span>
                      </div>
                      <p className="text-[#534F49] dark:text-[#A6A198] leading-relaxed">
                        {m.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
