import type { MoodDefinition } from '../types/bible';

export const MOODS: MoodDefinition[] = [
  {
    id: 'anxious',
    label: { en: 'Anxious', th: 'กังวล' },
    subtitle: { en: 'Unsettled thoughts', th: 'ใจว้าวุ่น ไม่สงบ' },
    reflectionPrompt: {
      en: 'Lay each worry gently into God’s steady hands.',
      th: 'วางความกังวลทีละเรื่องลงในพระหัตถ์อันมั่นคงของพระเจ้า',
    },
  },
  {
    id: 'sad',
    label: { en: 'Sad', th: 'เศร้า' },
    subtitle: { en: 'Heavy heart', th: 'ใจหม่นหมอง อาลัย' },
    reflectionPrompt: {
      en: 'The Lord draws near to the brokenhearted and holds every tear.',
      th: 'พระเจ้าทรงอยู่ใกล้ผู้ที่ใจแตกสลาย และทรงดูแลทุกหยาดน้ำตา',
    },
  },
  {
    id: 'exhausted',
    label: { en: 'Exhausted', th: 'เหนื่อยล้า' },
    subtitle: { en: 'Weary in body or soul', th: 'อ่อนแรงทั้งกายและใจ' },
    reflectionPrompt: {
      en: 'You do not have to strive right now; come and find rest.',
      th: 'คุณไม่จำเป็นต้องฝืนสู้ลำพังในตอนนี้ จงเข้ามาพักสงบในพระองค์',
    },
  },
  {
    id: 'grateful',
    label: { en: 'Grateful', th: 'ขอบคุณพระเจ้า' },
    subtitle: { en: 'Full of thanks', th: 'ใจเปี่ยมด้วยความซาบซึ้ง' },
    reflectionPrompt: {
      en: 'Let gratitude rise as a quiet song of worship today.',
      th: 'ให้คำขอบพระคุณลอยขึ้นเป็นบทเพลงสรรเสริญอันงดงามในวันนี้',
    },
  },
  {
    id: 'confused',
    label: { en: 'Confused', th: 'สับสน' },
    subtitle: { en: 'Seeking direction', th: 'กำลังมองหาทางออก' },
    reflectionPrompt: {
      en: 'Even when the path ahead is dim, His wisdom lights the next step.',
      th: 'แม้หนทางข้างหน้ายังไม่ชัดเจน พระปัญญาของพระองค์ส่องสว่างในก้าวถัดไปเสมอ',
    },
  },
  {
    id: 'peaceful',
    label: { en: 'Peaceful', th: 'สงบสุข' },
    subtitle: { en: 'Still and centered', th: 'จิตใจนิ่งสงบและมั่นคง' },
    reflectionPrompt: {
      en: 'Abide in this quiet stillness and let His peace guard your heart.',
      th: 'จงดำรงอยู่ในความสงบนี้ และให้สันติสุขของพระองค์คุ้มครองจิตใจคุณ',
    },
  },
  {
    id: 'lonely',
    label: { en: 'Lonely', th: 'เหงา' },
    subtitle: { en: 'Longing for presence', th: 'รู้สึกโดดเดี่ยว อ้างว้าง' },
    reflectionPrompt: {
      en: 'You are never unseen or forgotten; God walks beside you.',
      th: 'คุณไม่ได้อยู่ลำพังหรือถูกลืม พระเจ้าทรงเดินเคียงข้างคุณเสมอ',
    },
  },
  {
    id: 'hopeful',
    label: { en: 'Hopeful', th: 'มีความหวัง' },
    subtitle: { en: 'Looking forward', th: 'มองไปข้างหน้าด้วยความเชื่อ' },
    reflectionPrompt: {
      en: 'Anchor your expectation in the faithfulness of God.',
      th: 'ฝากความคาดหวังไว้ในความสัตย์ซื่ออันไม่เคยเปลี่ยนแปลงของพระเจ้า',
    },
  },
];
