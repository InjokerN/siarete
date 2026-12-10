/**
 * 通用 6 步生产与质检流程数据
 *
 * FILE: src/data/manufacturing-process.ts
 * ROLE: 供 8 个产品详情页的 Production & QC 板块共享调用
 */

export interface ProcessStage {
  no: string;
  title: string;
  summary: string;
  checkpoint: string;
}

export const standardProductionSixSteps: ProcessStage[] = [
  {
    no: '01',
    title: 'Design & Proof',
    summary: 'Artwork is translated into relief layers, metal cell widths and Pantone codes. Nothing moves forward until you sign the free digital proof.',
    checkpoint: 'CHECKPOINT: LINE WIDTH & PANTONE SIGN-OFF',
  },
  {
    no: '02',
    title: 'Mold & Tooling',
    summary: 'CNC-engraved hardened steel dies or casting cavities are cut in-house and stored free for 3–5 years for repeat orders.',
    checkpoint: 'CHECKPOINT: FIRST-SHOT BLANK GEOMETRY',
  },
  {
    no: '03',
    title: 'Forming',
    summary: 'High-tonnage die-striking or precision zinc-alloy die-casting forms the metal silhouette, relief depth and cutouts.',
    checkpoint: 'CHECKPOINT: UNPLATED RELIEF & EDGE TRIM',
  },
  {
    no: '04',
    title: 'Plating',
    summary: 'Nickel barrier plating followed by gold, silver, bronze, black nickel or hand-relieved antique finishes.',
    checkpoint: 'CHECKPOINT: COATING TONE & ADHESION',
  },
  {
    no: '05',
    title: 'Finishing & Inspection',
    summary: 'Enamel filling, kiln baking, stone polishing or UV printing — followed by piece-by-piece visual and functional QC.',
    checkpoint: 'CHECKPOINT: 100% SURFACE & ATTACHMENT QC',
  },
  {
    no: '06',
    title: 'Packing & Dispatch',
    summary: 'Mounted on backing cards, capsules or presentation boxes and shipped worldwide via DHL, FedEx, air or sea freight.',
    checkpoint: 'CHECKPOINT: COUNT & CARTON SEAL',
  },
];
