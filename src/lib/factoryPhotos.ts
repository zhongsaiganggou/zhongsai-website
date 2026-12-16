// 工厂实拍素材（现场照片，2026-12 用户提供）
// 🔴 所有 public 静态路径 MUST 经 assetUrl() 标准化，裸写 '/images/...' 在发布态会 404。
// 🔴 剔除规则：天车梁 / 工装 / 工衣上带有第三方钢构公司字样的照片不植入（见 docs/照片植入说明.md）。
import { assetUrl } from '@/lib/images';

export interface BilingualText {
  en: string;
  zh: string;
}

export interface FactoryPhoto {
  id: string;
  src: string;
  /** alt 描述画面内容本身，不堆砌关键词 */
  alt: BilingualText;
  caption: BilingualText;
}

interface PhotoSeed {
  file: string;
  altEn: string;
  altZh: string;
  capEn: string;
  capZh: string;
}

const toPhoto = ({ file, altEn, altZh, capEn, capZh }: PhotoSeed): FactoryPhoto => ({
  id: file.replace(/\.jpg$/, ''),
  src: assetUrl(`/images/factory/${file}`),
  alt: { en: altEn, zh: altZh },
  caption: { en: capEn, zh: capZh },
});

const SEEDS: PhotoSeed[] = [
  {
    file: '01-box-column-assembly.jpg',
    altEn: 'Box column segments with bolted end plates in a fabrication workshop',
    altZh: '车间内的箱型柱分段，端板已钻孔待组装',
    capEn: 'Box columns assembled from plates, end plates drilled and ready for the next station.',
    capZh: '钢板组立的箱型柱，端板螺栓孔已加工完成、待转下一道工序。',
  },
  {
    file: '02-box-column-splice-plates.jpg',
    altEn: 'Box column with bolted splice plates standing in a steel fabrication bay',
    altZh: '车间内的箱型柱，拼接处已配高强螺栓连接板',
    capEn: 'Box column with splice plates and high-strength bolts prepared for site assembly.',
    capZh: '带拼接连接板与高强螺栓的箱型柱，为现场拼装做准备。',
  },
  {
    file: '03-crane-lifting-plate.jpg',
    altEn: 'Overhead crane lifting a heavy steel plate while a welder works beside it',
    altZh: '天车吊起厚钢板，旁边焊工正在施焊',
    capEn: 'Overhead crane handling a thick plate while a welder works on the adjacent member.',
    capZh: '天车吊运厚板，相邻构件上的焊工同时作业。',
  },
  {
    file: '04-girder-welding-jigs.jpg',
    altEn: 'Plate girders clamped in yellow welding jigs on the workshop floor',
    altZh: '黄色焊接胎架上夹持的焊接板梁',
    capEn: 'Plate girders held in welding jigs to keep distortion under control.',
    capZh: '板梁夹持在焊接胎架上，控制焊接变形。',
  },
  {
    file: '05-workshop-bay-box-columns.jpg',
    altEn: 'Row of welded box columns along a long workshop bay',
    altZh: '长跨车间内成排的焊接箱型柱',
    capEn: 'Welded box columns staged along the bay, ready for surface preparation.',
    capZh: '焊接完成的箱型柱沿跨排开，等待表面处理。',
  },
  {
    file: '06-long-box-girder.jpg',
    altEn: 'Close-up of a long welded box girder with a worker checking the top flange',
    altZh: '长箱型梁近景，工人正在检查上翼缘',
    capEn: 'Long box girder after welding, checked along the top flange.',
    capZh: '焊接完成的长箱型梁，工人沿上翼缘逐段检查。',
  },
  {
    file: '07-box-column-closeup.jpg',
    altEn: 'Worker inspecting a box column beside a stack of finished girders',
    altZh: '工人检查箱型柱，旁边是已完成的梁构件',
    capEn: 'Dimensional check on a box column before it moves to painting.',
    capZh: '箱型柱转油漆工序前的尺寸复核。',
  },
  {
    file: '08-truss-welding.jpg',
    altEn: 'Two welders assembling a steel truss under the workshop roof',
    altZh: '两名焊工在车间内组焊钢桁架',
    capEn: 'Truss chords and braces welded on the assembly bed.',
    capZh: '桁架弦杆与腹杆在拼装台上焊接。',
  },
  {
    file: '09-end-plate-inspection.jpg',
    altEn: 'Worker checking bolt holes on the end plates of box columns',
    altZh: '工人核对箱型柱端板的螺栓孔位',
    capEn: 'Bolt-hole alignment checked on end plates before dispatch.',
    capZh: '发货前端板螺栓孔位的对位检查。',
  },
  {
    file: '10-h-frame-column-assembly.jpg',
    altEn: 'H-shaped steel columns being assembled with a ladder against them',
    altZh: 'H 型钢柱拼装，梯子靠在柱身上',
    capEn: 'H-section columns assembled with brackets and base plates.',
    capZh: 'H 型钢柱与连接件、柱脚底板的拼装。',
  },
  {
    file: '11-truss-node-primer.jpg',
    altEn: 'Welded truss nodes in red primer standing on the workshop floor',
    altZh: '刷过红色底漆的桁架节点',
    capEn: 'Truss node assemblies after welding and primer coating.',
    capZh: '焊接并涂装底漆后的桁架节点组件。',
  },
  {
    file: '12-box-girder-and-truss.jpg',
    altEn: 'Box girders and truss members lined up in the assembly bay',
    altZh: '拼装跨内排列的箱型梁与桁架构件',
    capEn: 'Box girders and truss members staged side by side in the bay.',
    capZh: '箱型梁与桁架构件在同一跨内并列摆放。',
  },
  {
    file: '14-cnc-plate-cutting.jpg',
    altEn: 'Multi-torch CNC flame cutting machine cutting a steel plate',
    altZh: '多头数控火焰切割机正在切割钢板',
    capEn: 'Multi-torch CNC cutting on a stacked plate, strip by strip.',
    capZh: '多头数控切割机逐条切割叠放钢板。',
  },
  {
    file: '16-truss-frame-assembly.jpg',
    altEn: 'Steel truss frame assembled inside the workshop near a wall banner',
    altZh: '车间内组装的钢桁架框架',
    capEn: 'Large truss frame assembled on the floor before coating.',
    capZh: '大型桁架框架在地面完成组装，等待涂装。',
  },
  {
    file: '17-primed-girders.jpg',
    altEn: 'Primed steel girders resting on trestles after painting',
    altZh: '涂装后搁置在支架上的钢梁',
    capEn: 'Girders on trestles after primer application, drying before topcoat.',
    capZh: '涂底漆后的钢梁搁在支架上，等待面漆。',
  },
  {
    file: '18-painted-truss-girder.jpg',
    altEn: 'Long painted truss girder with an overhead crane above it',
    altZh: '完成涂装的长桁架梁，上方为天车',
    capEn: 'Long span truss girder coated in the final colour.',
    capZh: '完成面漆的长跨桁架梁。',
  },
  {
    file: '19-storage-yard.jpg',
    altEn: 'Outdoor storage yard with a gantry crane and stacked steel members',
    altZh: '室外堆场：龙门吊与码放的钢构件',
    capEn: 'Outdoor yard where finished members are stored before shipment.',
    capZh: '成品构件室外存放区，发运前集中堆放。',
  },
  {
    file: '20-workshop-aisle.jpg',
    altEn: 'Workshop aisle with overhead cranes and box columns on both sides',
    altZh: '车间通道，两侧为箱型柱与天车',
    capEn: 'Main aisle between fabrication bays, served by overhead cranes.',
    capZh: '生产跨之间的主通道，由天车覆盖吊运。',
  },
  {
    file: '21-crane-bay.jpg',
    altEn: 'Wide crane bay inside the fabrication workshop',
    altZh: '车间内的宽跨吊装区域',
    capEn: 'Wide bay with crane coverage over the assembly area.',
    capZh: '宽跨区域，吊装覆盖整个拼装场地。',
  },
  {
    file: '22-flame-cutting-closeup.jpg',
    altEn: 'Flame cutting head cutting a thick steel plate',
    altZh: '火焰切割割嘴正在切割厚钢板',
    capEn: 'Cutting head at work on a thick plate.',
    capZh: '割嘴在厚板上作业。',
  },
  {
    file: '23-painted-members.jpg',
    altEn: 'Painted steel members waiting in the workshop aisle',
    altZh: '车间通道内待发的涂装构件',
    capEn: 'Coated members staged in the aisle, tagged for dispatch.',
    capZh: '涂装完成的构件停在通道内，已标注待发。',
  },
  {
    file: '26-workshop-bay.jpg',
    altEn: 'Empty workshop bay with steel beams stacked on the floor',
    altZh: '车间空跨，地面码放钢梁',
    capEn: 'Bay cleared for the next batch, beams stacked along the floor.',
    capZh: '为下一批构件腾空的跨区，钢梁沿地面码放。',
  },
  {
    file: '27-pipe-cutting-machine.jpg',
    altEn: 'Pipe and tube cutting machine with rails and rollers',
    altZh: '管材切割设备，配轨道与滚轮',
    capEn: 'Tube cutting station used for pipe members and bracing.',
    capZh: '管材切割工位，用于圆管构件与支撑。',
  },
  {
    file: '28-hydraulic-power-unit.jpg',
    altEn: 'Hydraulic power unit on a work table beside welding equipment',
    altZh: '工作台上的液压泵站，旁边是焊接设备',
    capEn: 'Hydraulic power unit on a work table beside the fabrication line.',
    capZh: '生产线旁工作台上的液压泵站。',
  },
  {
    file: '29-h-beam-welding-line.jpg',
    altEn: 'H-beam welding line with rollers and clamping units',
    altZh: 'H 型钢焊接线，配滚轮与夹紧装置',
    capEn: 'H-beam assembly and welding line with roller supports.',
    capZh: 'H 型钢组立焊接线，配滚轮支撑。',
  },
  {
    file: '30-shot-blasting-machine.jpg',
    altEn: 'Shot blasting machine for surface preparation',
    altZh: '抛丸除锈设备',
    capEn: 'Shot blasting before priming, so the coating holds.',
    capZh: '涂装前抛丸除锈，保证涂层附着力。',
  },
];

const BY_ID: Record<string, FactoryPhoto> = Object.fromEntries(
  SEEDS.map((seed) => [seed.file.replace(/\.jpg$/, ''), toPhoto(seed)]),
);

/** 按 id 取图，缺失时抛出便于构建期发现拼写错误 */
export function factoryPhoto(id: string): FactoryPhoto {
  const photo = BY_ID[id];
  if (!photo) throw new Error(`Unknown factory photo id: ${id}`);
  return photo;
}

export function factoryPhotos(ids: readonly string[]): FactoryPhoto[] {
  return ids.map(factoryPhoto);
}

/** 首页「工厂实力」区块 */
export const HOME_FACTORY_PHOTO_IDS = [
  '05-workshop-bay-box-columns',
  '14-cnc-plate-cutting',
  '08-truss-welding',
  '18-painted-truss-girder',
  '21-crane-bay',
  '19-storage-yard',
] as const;

/** 关于页「生产现场」画廊 */
export const ABOUT_FACTORY_PHOTO_IDS = [
  '01-box-column-assembly',
  '02-box-column-splice-plates',
  '06-long-box-girder',
  '07-box-column-closeup',
  '09-end-plate-inspection',
  '10-h-frame-column-assembly',
  '12-box-girder-and-truss',
  '16-truss-frame-assembly',
  '17-primed-girders',
  '20-workshop-aisle',
  '23-painted-members',
  '26-workshop-bay',
  '28-hydraulic-power-unit',
  '30-shot-blasting-machine',
] as const;

/** 产品页「构件怎么做出来」区块 */
export const PRODUCT_FABRICATION_PHOTO_IDS = [
  '03-crane-lifting-plate',
  '04-girder-welding-jigs',
  '11-truss-node-primer',
  '22-flame-cutting-closeup',
  '27-pipe-cutting-machine',
  '29-h-beam-welding-line',
] as const;
