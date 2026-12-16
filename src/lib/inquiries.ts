import { scopedStorage } from '@lark-apaas/client-toolkit-lite';

// 报价询盘记录 (localStorage 持久化, scopedStorage 按 appId 自动隔离)
export interface IInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  wechatId: string; // 微信号 (必填, 便于快速联系)
  country: string;
  productType: string; // 6 大产品系列之一或 Other
  buildingArea: string;
  usage: string;
  specialRequirements?: string;
  message: string;
  attachments?: string[]; // 附件文件名列表 (文件本体经 WhatsApp / 邮件发送)
  submittedAt: string; // ISO 时间戳
  source: 'mock' | 'user';
}

const STORAGE_KEY = 'zhongsai_inquiries';

export function loadInquiries(): IInquiry[] {
  try {
    const raw = scopedStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as IInquiry[];
  } catch {
    return [];
  }
}

export function saveInquiry(inquiry: IInquiry): IInquiry[] {
  const list = loadInquiries();
  const next = [inquiry, ...list];
  scopedStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
