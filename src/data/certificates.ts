// EXPORTS: ICertificate, MOCK_CERTIFICATES
import type { Bilingual } from '@/lib/content';

/** 资质证书条目（证书名保留英文原文 + 中文名对照） */
export interface ICertificate {
  id: string;
  nameEn: string;
  nameZh: string;
  code: string;
  issuer: Bilingual;
  scope: Bilingual;
  validity: string;
  group: 'eu-welding' | 'system-domestic';
}

/** 来自《惠州东弘钢构资质文件（含欧标认证）》与《将作重工简介》的真实证书记录 */
export const MOCK_CERTIFICATES: ICertificate[] = [
  // ── 欧标与焊接体系认证 (eu-welding) ──
  {
    id: 'cert-en1090-cpr',
    nameEn: 'EN 1090-1 CPR — Certificate of Conformity of the Factory Production Control',
    nameZh: 'EN 1090-1 工厂生产控制符合性证书（CPR 认证）',
    code: '1381-CPR-1204',
    issuer: { en: 'SGS ICS Italia S.r.l. (Notified Body 1381)', zh: 'SGS ICS Italia（公告机构 1381）' },
    scope: {
      en: 'EN 1090-1:2009+A1:2011 · Execution of steel structures · EXC2 / EXC3 / EXC4 · welding process included',
      zh: 'EN 1090-1:2009+A1:2011 · 钢结构制作安装 · EXC2 / EXC3 / EXC4 等级 · 含焊接工艺',
    },
    validity: '2027-08-25',
    group: 'eu-welding',
  },
  {
    id: 'cert-en1090-surveillance',
    nameEn: 'EN 1090-1 — Factory Production Control Attestation of Surveillance',
    nameZh: 'EN 1090-1 工厂生产控制监督证明',
    code: 'AS-1090-1204',
    issuer: { en: 'SGS ICS Italia S.r.l.', zh: 'SGS ICS Italia' },
    scope: {
      en: 'EN 1090-2:2018+A1:2024 · Welding process 135 · Materials group 1.1 / 1.2 · Responsible welding coordinator: Mr. Zhang Zhengbin (IWE)',
      zh: 'EN 1090-2:2018+A1:2024 · 焊接工艺 135 · 材料组 1.1 / 1.2 · 焊接协调负责人：张正斌（IWE）',
    },
    validity: '2027-08-25',
    group: 'eu-welding',
  },
  {
    id: 'cert-iso3834-donghong',
    nameEn: 'EN ISO 3834-2 — Certificate of Conformity (Comprehensive Quality Requirements for Fusion Welding)',
    nameZh: 'EN ISO 3834-2 焊接质量体系认证证书',
    code: 'N°26/1354-3834',
    issuer: { en: 'SGS ICS Italia S.r.l.', zh: 'SGS ICS Italia' },
    scope: {
      en: 'EN ISO 3834-2:2021 · Fusion welding of metallic materials — welding parts and components of steel structures',
      zh: 'EN ISO 3834-2:2021 · 金属材料熔焊——钢结构焊接零部件',
    },
    validity: '2029-08-24',
    group: 'eu-welding',
  },
  {
    id: 'cert-en1090-changtsuo',
    nameEn: 'EN 1090 CPR — Execution of Structural Steel Components',
    nameZh: 'EN 1090 建筑钢结构产品 CPR 认证',
    code: '1381-CPR-809 (File No. 18.14671)',
    issuer: { en: 'SGS Italia S.r.l.', zh: 'SGS Italia' },
    scope: {
      en: 'EN 1090-2:2018 · Execution of structural steel components · Responsible welding coordinator: Mr. Chang Weixin (IWE)',
      zh: 'EN 1090-2:2018 · 建筑钢结构制作安装 · 焊接协调负责人：常伟新（IWE）',
    },
    validity: 'Issued 2022',
    group: 'eu-welding',
  },
  {
    id: 'cert-iso3834-changtsuo',
    nameEn: 'EN ISO 3834-2 — Certificate of Conformity (SGS Italia)',
    nameZh: 'EN ISO 3834-2 焊接质量体系认证证书',
    code: 'N 2918344',
    issuer: { en: 'SGS Italia S.r.l.', zh: 'SGS Italia' },
    scope: {
      en: 'EN ISO 3834-2 · Fusion welding of steel structures · Materials group 1.1 / 1.2 · Qualified per EN ISO 15614-1 & ISO 14731',
      zh: 'EN ISO 3834-2 · 钢结构熔化焊 · 材料组 1.1 / 1.2 · 依据 EN ISO 15614-1 与 ISO 14731 评定',
    },
    validity: 'Issued 2021',
    group: 'eu-welding',
  },
  {
    id: 'cert-csa-w471',
    nameEn: 'CSA W47.1 — Welding Certification (Canada Market)',
    nameZh: 'CSA W47.1 钢结构焊接认证（加拿大市场）',
    code: '—',
    issuer: { en: 'Certified per CSA W47.1', zh: 'CSA W47.1 标准认证' },
    scope: {
      en: 'Welding of steel structures for Canadian-standard projects',
      zh: '面向加拿大标准项目的钢结构焊接',
    },
    validity: '—',
    group: 'eu-welding',
  },
  {
    id: 'cert-wpqr-welders',
    nameEn: 'WPQR (EN ISO 15614-1) & Welder Qualification Certificates (EN ISO 9606-1)',
    nameZh: '焊接工艺评定（EN ISO 15614-1）与焊工资质证书（EN ISO 9606-1）',
    code: 'SGS-WPQR-D260131 / D260132 · SGS-WPQ-D260221–224',
    issuer: { en: 'SGS-CSTC Standards Technical Services (Guangzhou)', zh: 'SGS-CSTC 通标标准技术服务（广州）' },
    scope: {
      en: 'Level 2 · Welding process 135/138 · Material groups 1.1, 1.2 · Plate 3–40 mm · 4 certified welders',
      zh: '2 级评定 · 焊接工艺 135/138 · 材料组 1.1 / 1.2 · 板厚 3–40mm · 4 名持证焊工',
    },
    validity: '2029-07-14',
    group: 'eu-welding',
  },
  // ── 管理体系与国内资质 (system-domestic) ──
  {
    id: 'cert-iso9001',
    nameEn: 'ISO 9001:2015 Quality Management System Certificate',
    nameZh: 'ISO 9001:2015 质量管理体系认证证书',
    code: '21326000973R101',
    issuer: { en: 'Guangdong Zhongyu Certification (CNAS C186-M · IAF)', zh: '广东中誉认证（CNAS C186-M · IAF）' },
    scope: { en: 'Fabrication of steel structure components', zh: '钢结构件的加工' },
    validity: '2029-10-05',
    group: 'system-domestic',
  },
  {
    id: 'cert-iso14001',
    nameEn: 'ISO 14001:2015 Environmental Management System Certificate',
    nameZh: 'ISO 14001:2015 环境管理体系认证证书',
    code: '21326E00572R101',
    issuer: { en: 'Guangdong Zhongyu Certification (CNAS C186-M · IAF)', zh: '广东中誉认证（CNAS C186-M · IAF）' },
    scope: { en: 'Environmental management of steel structure fabrication', zh: '钢结构件加工的环境管理活动' },
    validity: '2029-10-05',
    group: 'system-domestic',
  },
  {
    id: 'cert-iso45001',
    nameEn: 'ISO 45001:2018 Occupational Health & Safety Management System Certificate',
    nameZh: 'ISO 45001:2018 职业健康安全管理体系认证证书',
    code: '21326S00495R101',
    issuer: { en: 'Guangdong Zhongyu Certification (CNAS C186-M · IAF)', zh: '广东中誉认证（CNAS C186-M · IAF）' },
    scope: { en: 'OH&S management of steel structure fabrication', zh: '钢结构件加工的职业健康安全管理活动' },
    validity: '2029-10-05',
    group: 'system-domestic',
  },
  {
    id: 'cert-iso9001-changtsuo',
    nameEn: 'ISO 9001:2015 Quality Management System Certificate',
    nameZh: 'ISO 9001:2015 质量管理体系认证证书',
    code: '46621Q1011310ROM',
    issuer: { en: 'Shenzhen Zhongxin Certification & Testing', zh: '深圳市中鑫认证检测有限公司' },
    scope: { en: 'Fabrication of general steel structures', zh: '一般钢结构的制作' },
    validity: 'Issued 2021-12-29',
    group: 'system-domestic',
  },
  {
    id: 'cert-steel-grade1',
    nameEn: 'China Steel Structure Manufacturing Enterprise Qualification — Grade I',
    nameZh: '中国钢结构制造企业资质证书（一级）',
    code: '中钢构(制)-A394',
    issuer: { en: 'China Steel Structure Association', zh: '中国钢结构协会' },
    scope: {
      en: 'Buildings ≤100 m high or spans ≤100 m; bridge main span ≤150 m; boiler steel structures ≤600 MW',
      zh: '高度 100m 以下高层或跨度 100m 以下大跨度钢结构；主跨 150m 以下桥梁钢结构；600MW 以下锅炉钢结构',
    },
    validity: '2030-12',
    group: 'system-domestic',
  },
  {
    id: 'cert-steel-grade2',
    nameEn: 'China Steel Structure Manufacturing Enterprise Qualification — Grade II',
    nameZh: '中国钢结构制造企业资质证书（二级）',
    code: '中钢构(制)-B076',
    issuer: { en: 'China Steel Structure Association', zh: '中国钢结构协会' },
    scope: {
      en: 'Buildings ≤100 m; truss spans ≤36 m; space frames ≤80 m; bridge main span ≤25 m; general tower structures',
      zh: '高度 100m 以下建筑钢结构；跨度 36m 以下桁架与 80m 以下网架；中跨 25m 以下桥梁及一般塔桅钢结构',
    },
    validity: '2025-12',
    group: 'system-domestic',
  },
  {
    id: 'cert-hightech',
    nameEn: 'National High-Tech Enterprise Certificate',
    nameZh: '高新技术企业证书',
    code: 'GR202444010971',
    issuer: { en: 'Guangdong Provincial Department of Science and Technology', zh: '广东省科学技术厅' },
    scope: { en: 'Three-year recognition term', zh: '三年有效期认定' },
    validity: '2027-12',
    group: 'system-domestic',
  },
  {
    id: 'cert-safety',
    nameEn: 'Safety Production License',
    nameZh: '安全生产许可证',
    code: '(粤)JZ安许证字[2024]1004869',
    issuer: { en: 'Housing and Urban-Rural Development Authority', zh: '住房和城乡建设主管部门' },
    scope: { en: 'Construction safety production', zh: '建筑施工安全生产许可' },
    validity: '2027-08-13',
    group: 'system-domestic',
  },
];
