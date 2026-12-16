import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { MOCK_COMPANY } from '@/data/company';
import { WeChatIcon, WhatsAppIcon } from '@/components/BrandIcons';
import { useT } from '@/lib/i18n';

// 右下角悬浮联系入口 (纵向堆叠, 三按钮统一 size-12 圆形 / size-6 官方品牌图标):
// 企业微信 (官方深链添加) / 邮箱 (mailto) / WhatsApp (脉冲动画, wa.me 预填咨询语, 随语言切换)
export default function WhatsAppFloat() {
  const t = useT();
  const waNumber = MOCK_COMPANY.whatsapp.replace(/\D/g, '');
  const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(t('common.whatsappPrefill'))}`;

  // 移动端 bottom-20 (80px): 避开平台预览环境注入的底部标识角标; 桌面端无角标保持 bottom-6
  return (
    <div className="fixed bottom-20 right-6 z-50 flex flex-col items-end gap-3 md:bottom-6">
      {/* 企业微信: 点击跳转官方添加页 (桌面端显示二维码, 移动端唤起添加流程) */}
      <motion.a
        href={MOCK_COMPANY.wecomUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t('common.wecom')}
        title={t('common.wecom')}
        whileHover={{ scale: 1.08 }}
        className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
      >
        <WeChatIcon className="size-6" />
      </motion.a>

      {/* 邮箱: mailto 直达邮件客户端 */}
      <motion.a
        href={`mailto:${MOCK_COMPANY.email}?subject=${encodeURIComponent('Steel Structure Quote Request')}`}
        aria-label={t('common.emailUs')}
        title={t('common.emailUs')}
        whileHover={{ scale: 1.08 }}
        className="flex size-12 items-center justify-center rounded-full bg-foreground text-background shadow-lg"
      >
        <Mail className="size-6" />
      </motion.a>

      {/* WhatsApp: 主推入口, 脉冲光圈 */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t('common.whatsapp')}
        title={t('common.whatsapp')}
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="flex size-12 items-center justify-center rounded-full bg-success text-success-foreground shadow-lg"
      >
        <span className="relative flex size-6 items-center justify-center">
          <span className="absolute inline-flex h-full w-full rounded-full bg-success-foreground/40 animate-ping" />
          <WhatsAppIcon className="relative size-6" />
        </span>
      </motion.a>
    </div>
  );
}
