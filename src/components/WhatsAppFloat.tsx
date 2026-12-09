import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { MOCK_COMPANY } from '@/data/company';
import { useT } from '@/lib/i18n';

// 右下角浮动 WhatsApp 按钮, 带脉冲动画, 点击打开 wa.me 预填咨询语 (随语言切换)
export default function WhatsAppFloat() {
  const t = useT();
  const waNumber = MOCK_COMPANY.whatsapp.replace(/\D/g, '');
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(t('common.whatsappPrefill'))}`;

  return (
    <motion.a
      href={waUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={t('common.whatsapp')}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 h-12 px-4 rounded-full bg-success text-success-foreground shadow-lg"
      animate={{ scale: [1, 1.06, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <span className="relative flex size-5 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-success-foreground/40 animate-ping" />
        <MessageCircle className="relative size-5" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
    </motion.a>
  );
}
