'use client';

import { FormEvent, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Mail, MessageCircle, MessageSquare, Phone, Send } from 'lucide-react';
import { CONTACT_ENDPOINT, WEB3FORMS_KEY } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactForm() {
  const t = useTranslations('Contact');
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    const fields = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...fields,
          access_key: WEB3FORMS_KEY,
          subject: `Nueva solicitud de demostración — ${String(fields.name || '')}`,
          from_name: 'ZakForeigner Web',
          replyto: fields.email,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || 'send_failed');
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  const label = 'block eyebrow text-faint mb-2';
  const channels = [
    { value: 'email', icon: Mail, text: t('chEmail') },
    { value: 'phone', icon: Phone, text: t('chPhone') },
    { value: 'whatsapp', icon: MessageCircle, text: t('chWhatsapp') },
    { value: 'imessage', icon: MessageSquare, text: t('chImessage') },
  ];

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid md:grid-cols-2 gap-6">
        <div><label className={label}>{t('name')}</label><input type="text" name="name" required className="paper-input" placeholder={t('namePh')} /></div>
        <div><label className={label}>{t('company')}</label><input type="text" name="company" className="paper-input" placeholder={t('companyPh')} /></div>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div><label className={label}>{t('email')}</label><input type="email" name="email" required className="paper-input" placeholder={t('emailPh')} /></div>
        <div><label className={label}>{t('phone')}</label><input type="tel" name="phone" className="paper-input" placeholder={t('phonePh')} /></div>
      </div>
      <div>
        <label className={label}>{t('channel')}</label>
        <div className="flex flex-wrap gap-2.5">
          {channels.map((c, i) => (
            <label key={c.value} className="channel-chip">
              <input type="radio" name="channel" value={c.value} defaultChecked={i === 0} />
              <c.icon size={14} />
              <span>{c.text}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label className={label}>{t('size')}</label>
        <select name="companySize" className="paper-input" defaultValue="">
          <option value="">{t('sizePh')}</option>
          <option value="1-10">{t('size1')}</option>
          <option value="11-50">{t('size2')}</option>
          <option value="51-200">{t('size3')}</option>
          <option value="200+">{t('size4')}</option>
        </select>
      </div>
      <div><label className={label}>{t('message')}</label><textarea rows={4} name="message" required className="paper-input" placeholder={t('messagePh')} /></div>
      <button type="submit" disabled={status === 'sending'} className="btn-rust w-full px-8 py-3.5 rounded-md text-sm font-semibold text-white flex items-center justify-center gap-2">
        <Send size={16} />
        <span>{status === 'sending' ? t('sending') : t('submit')}</span>
      </button>
      <p className={`text-xs font-mono text-center min-h-[1em] ${status === 'error' ? 'text-rust-2' : 'text-amber'}`} role="status">
        {status === 'sent' ? t('sent') : status === 'error' ? t('error') : ''}
      </p>
    </form>
  );
}
