import { ALL_BIBLE_VERSES } from './youVersionService';
import type {
  BilingualVerseRecord,
  ExtractedKeyword,
  KeywordMatchResult,
  MoodId,
  VerseCountOption,
} from '../types/bible';

interface KeywordRule {
  /** Phrase to match (Thai substring or English stem/word) */
  pattern: string;
  isThai: boolean;
  moods: MoodId[];
  /** Optional specific USFM passages strongly linked to this keyword */
  boostUsfms?: string[];
  weight?: number;
}

/**
 * Curated bilingual emotion & life-situation keyword lexicon.
 * Ordered longest-first at runtime so compound Thai phrases (e.g. "นอนไม่หลับ", "ไม่มีใครเข้าใจ")
 * are captured cleanly before shorter substrings.
 */
const KEYWORD_RULES: KeywordRule[] = [
  // ===================== ANXIOUS / WORRY / FEAR =====================
  { pattern: 'กระวนกระวาย', isThai: true, moods: ['anxious'], boostUsfms: ['PHP.4.6-7', '1PE.5.7'], weight: 4 },
  { pattern: 'นอนไม่หลับ', isThai: true, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.4.8', 'PSA.127.2', 'PHP.4.6-7'], weight: 4 },
  { pattern: 'คิดมาก', isThai: true, moods: ['anxious', 'confused'], boostUsfms: ['PHP.4.6-7', 'PSA.94.19', 'MAT.6.34'], weight: 4 },
  { pattern: 'ตื่นตระหนก', isThai: true, moods: ['anxious'], boostUsfms: ['ISA.41.10', '2TI.1.7', 'PSA.56.3'], weight: 4 },
  { pattern: 'หวาดกลัว', isThai: true, moods: ['anxious'], boostUsfms: ['ISA.41.10', '2TI.1.7', 'PSA.56.3'], weight: 4 },
  { pattern: 'ไม่สบายใจ', isThai: true, moods: ['anxious', 'sad'], boostUsfms: ['JHN.14.27', 'PHP.4.6-7', '1PE.5.7'], weight: 4 },
  { pattern: 'กังวล', isThai: true, moods: ['anxious'], boostUsfms: ['PHP.4.6-7', '1PE.5.7', 'MAT.6.34', 'PSA.94.19'], weight: 4 },
  { pattern: 'ว้าวุ่น', isThai: true, moods: ['anxious', 'confused'], boostUsfms: ['PSA.94.19', '1CO.14.33', 'ISA.26.3'], weight: 3 },
  { pattern: 'เครียด', isThai: true, moods: ['anxious', 'exhausted'], boostUsfms: ['PHP.4.6-7', 'MAT.11.28-30', 'PSA.55.22'], weight: 4 },
  { pattern: 'กดดัน', isThai: true, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.55.22', 'MAT.11.28-30', '2CO.12.9'], weight: 3 },
  { pattern: 'หวั่นไหว', isThai: true, moods: ['anxious'], boostUsfms: ['PSA.55.22', 'ISA.41.10'], weight: 3 },
  { pattern: 'กลัว', isThai: true, moods: ['anxious'], boostUsfms: ['ISA.41.10', '2TI.1.7', 'PSA.56.3', 'ISA.43.1'], weight: 4 },
  { pattern: 'พรุ่งนี้', isThai: true, moods: ['anxious', 'hopeful'], boostUsfms: ['MAT.6.34', 'JER.29.11'], weight: 3 },
  { pattern: 'ห่วง', isThai: true, moods: ['anxious'], boostUsfms: ['1PE.5.7', 'PHP.4.6-7'], weight: 3 },
  { pattern: 'ปัญหา', isThai: true, moods: ['anxious', 'confused'], boostUsfms: ['PSA.55.22', 'JAS.1.5', '2CO.1.3-4'], weight: 2 },
  { pattern: 'การเงิน', isThai: true, moods: ['anxious', 'confused'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', 'PRO.3.5-6'], weight: 3 },
  { pattern: 'เรื่องเงิน', isThai: true, moods: ['anxious'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', 'HEB.13.5'], weight: 3 },
  { pattern: 'เจ็บป่วย', isThai: true, moods: ['anxious', 'sad'], boostUsfms: ['ISA.41.10', 'PSA.73.26', 'PSA.147.3'], weight: 3 },
  { pattern: 'ป่วย', isThai: true, moods: ['anxious', 'exhausted'], boostUsfms: ['ISA.41.10', 'PSA.73.26', '2CO.12.9'], weight: 3 },

  { pattern: 'overwhelmed', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.55.22', 'MAT.11.28-30', 'PSA.94.19'], weight: 4 },
  { pattern: 'anxious', isThai: false, moods: ['anxious'], boostUsfms: ['PHP.4.6-7', '1PE.5.7', 'PSA.94.19'], weight: 4 },
  { pattern: 'anxiety', isThai: false, moods: ['anxious'], boostUsfms: ['PHP.4.6-7', '1PE.5.7', 'PRO.12.25'], weight: 4 },
  { pattern: 'worried', isThai: false, moods: ['anxious'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', '1PE.5.7'], weight: 4 },
  { pattern: 'worry', isThai: false, moods: ['anxious'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', '1PE.5.7'], weight: 4 },
  { pattern: 'stressed', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['MAT.11.28-30', 'PHP.4.6-7', 'PSA.55.22'], weight: 4 },
  { pattern: 'stress', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['MAT.11.28-30', 'PHP.4.6-7', 'PSA.55.22'], weight: 4 },
  { pattern: 'nervous', isThai: false, moods: ['anxious'], boostUsfms: ['ISA.41.10', 'PHP.4.6-7', '2TI.1.7'], weight: 3 },
  { pattern: 'panic', isThai: false, moods: ['anxious'], boostUsfms: ['ISA.41.10', '2TI.1.7', 'PSA.46.10'], weight: 4 },
  { pattern: 'afraid', isThai: false, moods: ['anxious'], boostUsfms: ['ISA.41.10', 'PSA.56.3', 'ISA.43.1'], weight: 4 },
  { pattern: 'scared', isThai: false, moods: ['anxious'], boostUsfms: ['ISA.41.10', 'PSA.56.3', '2TI.1.7'], weight: 4 },
  { pattern: 'fear', isThai: false, moods: ['anxious'], boostUsfms: ['ISA.41.10', '2TI.1.7', 'PSA.56.3', 'ISA.43.1'], weight: 4 },
  { pattern: 'insomnia', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.4.8', 'PSA.127.2'], weight: 4 },
  { pattern: 'sleepless', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.4.8', 'PSA.127.2'], weight: 4 },
  { pattern: 'sleep', isThai: false, moods: ['exhausted', 'peaceful'], boostUsfms: ['PSA.4.8', 'PSA.127.2'], weight: 3 },
  { pattern: 'tomorrow', isThai: false, moods: ['anxious', 'hopeful'], boostUsfms: ['MAT.6.34', 'JER.29.11'], weight: 3 },
  { pattern: 'pressure', isThai: false, moods: ['anxious', 'exhausted'], boostUsfms: ['PSA.55.22', 'MAT.11.28-30'], weight: 3 },
  { pattern: 'money', isThai: false, moods: ['anxious'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', 'HEB.13.5'], weight: 3 },
  { pattern: 'finances', isThai: false, moods: ['anxious'], boostUsfms: ['MAT.6.34', 'PHP.4.6-7', 'PRO.3.5-6'], weight: 3 },
  { pattern: 'sick', isThai: false, moods: ['anxious', 'sad'], boostUsfms: ['ISA.41.10', 'PSA.73.26', 'PSA.147.3'], weight: 3 },

  // ===================== SAD / GRIEF / HEARTBREAK =====================
  { pattern: 'หัวใจแตกสลาย', isThai: true, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.147.3'], weight: 5 },
  { pattern: 'ใจสลาย', isThai: true, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.147.3'], weight: 5 },
  { pattern: 'ซึมเศร้า', isThai: true, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.42.11', 'PSA.30.5'], weight: 5 },
  { pattern: 'ร้องไห้', isThai: true, moods: ['sad'], boostUsfms: ['PSA.56.8', 'PSA.30.5', 'REV.21.4'], weight: 4 },
  { pattern: 'น้ำตา', isThai: true, moods: ['sad'], boostUsfms: ['PSA.56.8', 'REV.21.4', 'PSA.30.5'], weight: 4 },
  { pattern: 'เสียใจ', isThai: true, moods: ['sad'], boostUsfms: ['PSA.34.18', 'MAT.5.4', '2CO.1.3-4'], weight: 4 },
  { pattern: 'อกหัก', isThai: true, moods: ['sad', 'lonely'], boostUsfms: ['PSA.147.3', 'PSA.34.18', 'ROM.8.38-39'], weight: 4 },
  { pattern: 'สูญเสีย', isThai: true, moods: ['sad'], boostUsfms: ['MAT.5.4', 'REV.21.4', '2CO.1.3-4'], weight: 4 },
  { pattern: 'เจ็บปวด', isThai: true, moods: ['sad'], boostUsfms: ['PSA.147.3', 'REV.21.4', '2CO.1.3-4'], weight: 4 },
  { pattern: 'ผิดหวัง', isThai: true, moods: ['sad', 'hopeful'], boostUsfms: ['PSA.34.18', 'PSA.42.11', 'ROM.8.28'], weight: 4 },
  { pattern: 'หดหู่', isThai: true, moods: ['sad'], boostUsfms: ['PSA.42.11', 'PSA.30.5'], weight: 4 },
  { pattern: 'น้อยใจ', isThai: true, moods: ['sad', 'lonely'], boostUsfms: ['ISA.49.15-16', 'ZEP.3.17', 'PSA.34.18'], weight: 3 },
  { pattern: 'ทุกข์ใจ', isThai: true, moods: ['sad', 'anxious'], boostUsfms: ['2CO.1.3-4', 'JHN.14.27', 'PSA.34.18'], weight: 4 },
  { pattern: 'เศร้า', isThai: true, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.30.5', 'MAT.5.4', 'JHN.16.22'], weight: 4 },
  { pattern: 'ทุกข์', isThai: true, moods: ['sad'], boostUsfms: ['2CO.1.3-4', 'PSA.34.18'], weight: 3 },
  { pattern: 'ดิ่ง', isThai: true, moods: ['sad'], boostUsfms: ['PSA.42.11', 'PSA.34.18', 'PSA.73.26'], weight: 4 },

  { pattern: 'heartbroken', isThai: false, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.147.3'], weight: 5 },
  { pattern: 'brokenhearted', isThai: false, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.147.3'], weight: 5 },
  { pattern: 'depressed', isThai: false, moods: ['sad'], boostUsfms: ['PSA.42.11', 'PSA.34.18', 'PSA.30.5'], weight: 5 },
  { pattern: 'grief', isThai: false, moods: ['sad'], boostUsfms: ['MAT.5.4', 'JHN.16.22', 'REV.21.4'], weight: 4 },
  { pattern: 'grieving', isThai: false, moods: ['sad'], boostUsfms: ['MAT.5.4', '2CO.1.3-4', 'REV.21.4'], weight: 4 },
  { pattern: 'mourning', isThai: false, moods: ['sad'], boostUsfms: ['MAT.5.4', 'PSA.30.5'], weight: 4 },
  { pattern: 'crying', isThai: false, moods: ['sad'], boostUsfms: ['PSA.56.8', 'PSA.30.5', 'REV.21.4'], weight: 4 },
  { pattern: 'tears', isThai: false, moods: ['sad'], boostUsfms: ['PSA.56.8', 'REV.21.4', 'PSA.30.5'], weight: 4 },
  { pattern: 'cry', isThai: false, moods: ['sad'], boostUsfms: ['PSA.56.8', 'PSA.30.5'], weight: 4 },
  { pattern: 'hurt', isThai: false, moods: ['sad'], boostUsfms: ['PSA.147.3', 'PSA.34.18'], weight: 4 },
  { pattern: 'pain', isThai: false, moods: ['sad'], boostUsfms: ['REV.21.4', 'PSA.147.3', '2CO.1.3-4'], weight: 4 },
  { pattern: 'disappointed', isThai: false, moods: ['sad', 'hopeful'], boostUsfms: ['PSA.42.11', 'ROM.8.28'], weight: 4 },
  { pattern: 'loss', isThai: false, moods: ['sad'], boostUsfms: ['MAT.5.4', '2CO.1.3-4', 'REV.21.4'], weight: 4 },
  { pattern: 'down', isThai: false, moods: ['sad'], boostUsfms: ['PSA.42.11', 'PSA.34.18'], weight: 3 },
  { pattern: 'sad', isThai: false, moods: ['sad'], boostUsfms: ['PSA.34.18', 'PSA.30.5', 'JHN.16.22'], weight: 4 },
  { pattern: 'heavy', isThai: false, moods: ['sad', 'exhausted'], boostUsfms: ['MAT.11.28-30', 'PSA.55.22'], weight: 3 },

  // ===================== EXHAUSTED / WEARY / BURNOUT =====================
  { pattern: 'เหนื่อยล้า', isThai: true, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'ISA.40.31', 'JER.31.25'], weight: 5 },
  { pattern: 'หมดกำลังใจ', isThai: true, moods: ['exhausted', 'sad'], boostUsfms: ['GAL.6.9', 'ISA.40.29', 'PSA.31.24'], weight: 5 },
  { pattern: 'ไม่ไหวแล้ว', isThai: true, moods: ['exhausted', 'sad'], boostUsfms: ['MAT.11.28-30', '2CO.12.9', 'ISA.40.29'], weight: 5 },
  { pattern: 'หมดไฟ', isThai: true, moods: ['exhausted'], boostUsfms: ['ISA.40.31', 'MRK.6.31', 'JER.31.25'], weight: 4 },
  { pattern: 'หมดแรง', isThai: true, moods: ['exhausted'], boostUsfms: ['ISA.40.29', 'ISA.40.31', '2CO.12.9'], weight: 4 },
  { pattern: 'อ่อนแรง', isThai: true, moods: ['exhausted'], boostUsfms: ['ISA.40.29', 'PSA.73.26', '2CO.12.9'], weight: 4 },
  { pattern: 'อ่อนแอ', isThai: true, moods: ['exhausted'], boostUsfms: ['2CO.12.9', 'ISA.40.29', 'PSA.73.26'], weight: 4 },
  { pattern: 'งานหนัก', isThai: true, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'PSA.127.2', 'MRK.6.31'], weight: 4 },
  { pattern: 'อยากพัก', isThai: true, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'EXO.33.14', 'MRK.6.31'], weight: 4 },
  { pattern: 'เหนื่อย', isThai: true, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'ISA.40.31', 'ISA.40.29'], weight: 4 },
  { pattern: 'ท้อแท้', isThai: true, moods: ['exhausted', 'sad'], boostUsfms: ['GAL.6.9', 'ISA.40.31', 'PSA.42.11'], weight: 4 },
  { pattern: 'ท้อ', isThai: true, moods: ['exhausted', 'hopeful'], boostUsfms: ['GAL.6.9', 'ISA.40.31', 'PSA.31.24'], weight: 4 },
  { pattern: 'ล้า', isThai: true, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'JER.31.25'], weight: 3 },
  { pattern: 'แบกภาระ', isThai: true, moods: ['exhausted', 'anxious'], boostUsfms: ['MAT.11.28-30', 'PSA.55.22'], weight: 4 },

  { pattern: 'exhausted', isThai: false, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'ISA.40.31', 'JER.31.25'], weight: 5 },
  { pattern: 'burnout', isThai: false, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'MRK.6.31', 'ISA.40.31'], weight: 5 },
  { pattern: 'burned out', isThai: false, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'MRK.6.31', 'ISA.40.31'], weight: 5 },
  { pattern: 'drained', isThai: false, moods: ['exhausted'], boostUsfms: ['ISA.40.29', 'JER.31.25', '2CO.12.9'], weight: 4 },
  { pattern: 'weary', isThai: false, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'ISA.40.31', 'GAL.6.9'], weight: 4 },
  { pattern: 'tired', isThai: false, moods: ['exhausted'], boostUsfms: ['MAT.11.28-30', 'ISA.40.29', 'EXO.33.14'], weight: 4 },
  { pattern: 'weak', isThai: false, moods: ['exhausted'], boostUsfms: ['2CO.12.9', 'ISA.40.29', 'PSA.73.26'], weight: 4 },
  { pattern: 'discouraged', isThai: false, moods: ['exhausted', 'hopeful'], boostUsfms: ['GAL.6.9', 'PSA.31.24'], weight: 4 },
  { pattern: 'rest', isThai: false, moods: ['exhausted', 'peaceful'], boostUsfms: ['MAT.11.28-30', 'EXO.33.14', 'PSA.62.1'], weight: 3 },
  { pattern: 'work', isThai: false, moods: ['exhausted', 'anxious'], boostUsfms: ['MAT.11.28-30', 'PSA.127.2', 'COL.3.17'], weight: 2 },
  { pattern: 'burden', isThai: false, moods: ['exhausted', 'anxious'], boostUsfms: ['MAT.11.28-30', 'PSA.55.22'], weight: 4 },

  // ===================== GRATEFUL / JOYFUL / BLESSED =====================
  { pattern: 'ขอบคุณพระเจ้า', isThai: true, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.136.1', '2CO.9.15'], weight: 5 },
  { pattern: 'ขอบพระคุณ', isThai: true, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.107.1', 'PSA.100.4'], weight: 5 },
  { pattern: 'มีความสุข', isThai: true, moods: ['grateful', 'peaceful'], boostUsfms: ['PSA.118.24', 'PSA.100.4', 'JAS.1.17'], weight: 4 },
  { pattern: 'ขอบคุณ', isThai: true, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.136.1', 'COL.3.17'], weight: 4 },
  { pattern: 'ซาบซึ้ง', isThai: true, moods: ['grateful'], boostUsfms: ['PSA.103.2', '2CO.9.15', 'PSA.9.1'], weight: 4 },
  { pattern: 'ดีใจ', isThai: true, moods: ['grateful'], boostUsfms: ['PSA.118.24', 'PSA.9.1', 'PSA.100.4'], weight: 4 },
  { pattern: 'ชื่นชม', isThai: true, moods: ['grateful'], boostUsfms: ['PSA.118.24', 'PSA.100.4'], weight: 4 },
  { pattern: 'พระพร', isThai: true, moods: ['grateful'], boostUsfms: ['JAS.1.17', 'PSA.103.2', 'NUM.6.24-26'], weight: 4 },
  { pattern: 'สรรเสริญ', isThai: true, moods: ['grateful'], boostUsfms: ['PSA.100.4', 'PSA.9.1', 'PSA.136.1'], weight: 4 },
  { pattern: 'ปลื้มใจ', isThai: true, moods: ['grateful'], boostUsfms: ['PSA.118.24', '2CO.9.15'], weight: 3 },
  { pattern: 'อิ่มใจ', isThai: true, moods: ['grateful', 'peaceful'], boostUsfms: ['PSA.103.2', 'PSA.136.1'], weight: 3 },

  { pattern: 'grateful', isThai: false, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.136.1', 'PSA.103.2'], weight: 5 },
  { pattern: 'gratitude', isThai: false, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.100.4', 'COL.3.17'], weight: 5 },
  { pattern: 'thankful', isThai: false, moods: ['grateful'], boostUsfms: ['1TH.5.18', 'PSA.107.1', 'COL.3.15'], weight: 5 },
  { pattern: 'thanks', isThai: false, moods: ['grateful'], boostUsfms: ['1TH.5.18', '2CO.9.15', 'PSA.9.1'], weight: 4 },
  { pattern: 'blessed', isThai: false, moods: ['grateful'], boostUsfms: ['JAS.1.17', 'PSA.103.2', 'NUM.6.24-26'], weight: 4 },
  { pattern: 'happy', isThai: false, moods: ['grateful'], boostUsfms: ['PSA.118.24', 'PSA.100.4'], weight: 4 },
  { pattern: 'joyful', isThai: false, moods: ['grateful'], boostUsfms: ['PSA.118.24', 'ROM.15.13', 'PSA.9.1'], weight: 4 },
  { pattern: 'joy', isThai: false, moods: ['grateful', 'hopeful'], boostUsfms: ['PSA.118.24', 'ROM.15.13'], weight: 4 },
  { pattern: 'praise', isThai: false, moods: ['grateful'], boostUsfms: ['PSA.100.4', 'PSA.9.1', 'PSA.136.1'], weight: 4 },

  // ===================== CONFUSED / DIRECTION / WISDOM =====================
  { pattern: 'ไม่รู้จะไปทางไหน', isThai: true, moods: ['confused'], boostUsfms: ['PRO.3.5-6', 'ISA.30.21', 'PSA.119.105'], weight: 5 },
  { pattern: 'หาทางออก', isThai: true, moods: ['confused'], boostUsfms: ['PRO.3.5-6', 'PSA.32.8', 'ISA.30.21'], weight: 4 },
  { pattern: 'เลือกไม่ถูก', isThai: true, moods: ['confused'], boostUsfms: ['JAS.1.5', 'PRO.3.5-6', 'PSA.32.8'], weight: 4 },
  { pattern: 'ตัดสินใจ', isThai: true, moods: ['confused'], boostUsfms: ['JAS.1.5', 'PRO.3.5-6', 'PRO.16.9'], weight: 4 },
  { pattern: 'สติปัญญา', isThai: true, moods: ['confused'], boostUsfms: ['JAS.1.5', 'PRO.3.5-6'], weight: 4 },
  { pattern: 'หลงทาง', isThai: true, moods: ['confused'], boostUsfms: ['PSA.119.105', 'ISA.30.21', 'JHN.8.12'], weight: 4 },
  { pattern: 'มืดแปดด้าน', isThai: true, moods: ['confused', 'anxious'], boostUsfms: ['JHN.8.12', 'PSA.119.105', 'ISA.43.19'], weight: 5 },
  { pattern: 'ไม่แน่ใจ', isThai: true, moods: ['confused'], boostUsfms: ['PRO.3.5-6', 'JAS.1.5', 'PSA.25.4-5'], weight: 4 },
  { pattern: 'สับสน', isThai: true, moods: ['confused'], boostUsfms: ['1CO.14.33', 'PRO.3.5-6', 'JAS.1.5'], weight: 5 },
  { pattern: 'ลังเล', isThai: true, moods: ['confused'], boostUsfms: ['JAS.1.5', 'ISA.30.21', 'PSA.37.23'], weight: 4 },
  { pattern: 'สงสัย', isThai: true, moods: ['confused'], boostUsfms: ['PRO.3.5-6', 'JAS.1.5'], weight: 3 },
  { pattern: 'อนาคต', isThai: true, moods: ['confused', 'hopeful'], boostUsfms: ['JER.29.11', 'PRO.16.9', 'PRO.23.18'], weight: 4 },
  { pattern: 'ทางเลือก', isThai: true, moods: ['confused'], boostUsfms: ['ISA.30.21', 'PSA.32.8', 'PRO.16.9'], weight: 4 },

  { pattern: 'confused', isThai: false, moods: ['confused'], boostUsfms: ['1CO.14.33', 'PRO.3.5-6', 'JAS.1.5'], weight: 5 },
  { pattern: 'uncertain', isThai: false, moods: ['confused', 'anxious'], boostUsfms: ['PRO.3.5-6', 'PSA.119.105', 'PSA.25.4-5'], weight: 4 },
  { pattern: 'direction', isThai: false, moods: ['confused'], boostUsfms: ['ISA.30.21', 'PSA.32.8', 'PRO.3.5-6'], weight: 4 },
  { pattern: 'decision', isThai: false, moods: ['confused'], boostUsfms: ['JAS.1.5', 'PRO.16.9', 'PRO.3.5-6'], weight: 4 },
  { pattern: 'guidance', isThai: false, moods: ['confused'], boostUsfms: ['PSA.32.8', 'PSA.25.4-5', 'ISA.30.21'], weight: 4 },
  { pattern: 'wisdom', isThai: false, moods: ['confused'], boostUsfms: ['JAS.1.5', 'PRO.3.5-6'], weight: 4 },
  { pattern: 'lost', isThai: false, moods: ['confused', 'lonely'], boostUsfms: ['PSA.119.105', 'JHN.8.12', 'ISA.30.21'], weight: 4 },
  { pattern: 'doubt', isThai: false, moods: ['confused', 'anxious'], boostUsfms: ['PRO.3.5-6', 'HEB.11.1'], weight: 4 },
  { pattern: 'stuck', isThai: false, moods: ['confused', 'exhausted'], boostUsfms: ['ISA.43.19', 'PSA.32.8', 'PSA.37.23'], weight: 4 },
  { pattern: 'future', isThai: false, moods: ['confused', 'hopeful'], boostUsfms: ['JER.29.11', 'PRO.23.18', 'PRO.16.9'], weight: 4 },
  { pattern: 'career', isThai: false, moods: ['confused', 'hopeful'], boostUsfms: ['PRO.16.9', 'PRO.3.5-6', 'JER.29.11'], weight: 3 },

  // ===================== PEACEFUL / CALM / STILL =====================
  { pattern: 'สันติสุข', isThai: true, moods: ['peaceful'], boostUsfms: ['JHN.14.27', 'ISA.26.3', 'COL.3.15', '2TH.3.16'], weight: 5 },
  { pattern: 'สงบสุข', isThai: true, moods: ['peaceful'], boostUsfms: ['JHN.14.27', 'PSA.23.2-3', 'PSA.29.11'], weight: 5 },
  { pattern: 'สบายใจ', isThai: true, moods: ['peaceful', 'grateful'], boostUsfms: ['PSA.23.2-3', 'PSA.4.8', 'ISA.26.3'], weight: 4 },
  { pattern: 'ผ่อนคลาย', isThai: true, moods: ['peaceful'], boostUsfms: ['PSA.23.2-3', 'PSA.46.10'], weight: 4 },
  { pattern: 'สงบ', isThai: true, moods: ['peaceful'], boostUsfms: ['PSA.46.10', 'JHN.14.27', 'ISA.26.3', 'PSA.23.2-3'], weight: 4 },
  { pattern: 'นิ่ง', isThai: true, moods: ['peaceful'], boostUsfms: ['PSA.46.10', 'PSA.62.1'], weight: 3 },
  { pattern: 'ร่มเย็น', isThai: true, moods: ['peaceful'], boostUsfms: ['PSA.23.2-3', 'NUM.6.24-26'], weight: 4 },

  { pattern: 'peaceful', isThai: false, moods: ['peaceful'], boostUsfms: ['JHN.14.27', 'ISA.26.3', 'PSA.23.2-3'], weight: 5 },
  { pattern: 'peace', isThai: false, moods: ['peaceful'], boostUsfms: ['JHN.14.27', 'ISA.26.3', 'COL.3.15', '2TH.3.16'], weight: 5 },
  { pattern: 'calm', isThai: false, moods: ['peaceful'], boostUsfms: ['PSA.46.10', 'PSA.23.2-3', 'ISA.26.3'], weight: 4 },
  { pattern: 'still', isThai: false, moods: ['peaceful'], boostUsfms: ['PSA.46.10', 'PSA.23.2-3'], weight: 4 },
  { pattern: 'quiet', isThai: false, moods: ['peaceful'], boostUsfms: ['PSA.23.2-3', 'PSA.46.10', 'PSA.62.1'], weight: 4 },
  { pattern: 'serene', isThai: false, moods: ['peaceful'], boostUsfms: ['PSA.23.2-3', 'NUM.6.24-26'], weight: 4 },
  { pattern: 'content', isThai: false, moods: ['peaceful', 'grateful'], boostUsfms: ['COL.3.15', 'PSA.23.2-3'], weight: 3 },

  // ===================== LONELY / ISOLATED / UNSEEN =====================
  { pattern: 'ไม่มีใครเข้าใจ', isThai: true, moods: ['lonely'], boostUsfms: ['PSA.139.7-10', 'ISA.49.15-16', 'ZEP.3.17'], weight: 5 },
  { pattern: 'อยู่คนเดียว', isThai: true, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'MAT.28.20', 'PSA.68.5-6'], weight: 5 },
  { pattern: 'โดดเดี่ยว', isThai: true, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'PSA.68.5-6', 'HEB.13.5'], weight: 5 },
  { pattern: 'อ้างว้าง', isThai: true, moods: ['lonely'], boostUsfms: ['PSA.23.4', 'PSA.139.7-10', 'ZEP.3.17'], weight: 4 },
  { pattern: 'ถูกทิ้ง', isThai: true, moods: ['lonely', 'sad'], boostUsfms: ['HEB.13.5', 'PSA.27.10', 'ISA.49.15-16'], weight: 5 },
  { pattern: 'ถูกลืม', isThai: true, moods: ['lonely'], boostUsfms: ['ISA.49.15-16', 'ROM.8.38-39'], weight: 5 },
  { pattern: 'ลำพัง', isThai: true, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'MAT.28.20', 'PSA.23.4'], weight: 4 },
  { pattern: 'ว่างเปล่า', isThai: true, moods: ['lonely', 'sad'], boostUsfms: ['ZEP.3.17', 'ROM.8.38-39', 'JER.31.25'], weight: 4 },
  { pattern: 'เหงา', isThai: true, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'MAT.28.20', 'PSA.68.5-6', 'ZEP.3.17'], weight: 5 },

  { pattern: 'lonely', isThai: false, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'PSA.68.5-6', 'MAT.28.20'], weight: 5 },
  { pattern: 'loneliness', isThai: false, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'PSA.68.5-6', 'ZEP.3.17'], weight: 5 },
  { pattern: 'abandoned', isThai: false, moods: ['lonely'], boostUsfms: ['HEB.13.5', 'PSA.27.10', 'ISA.49.15-16'], weight: 5 },
  { pattern: 'isolated', isThai: false, moods: ['lonely'], boostUsfms: ['PSA.68.5-6', 'MAT.28.20', 'PSA.139.7-10'], weight: 4 },
  { pattern: 'forgotten', isThai: false, moods: ['lonely'], boostUsfms: ['ISA.49.15-16', 'ZEP.3.17'], weight: 5 },
  { pattern: 'alone', isThai: false, moods: ['lonely'], boostUsfms: ['DEU.31.6', 'MAT.28.20', 'PSA.23.4'], weight: 4 },
  { pattern: 'empty', isThai: false, moods: ['lonely', 'sad'], boostUsfms: ['JER.31.25', 'ROM.8.38-39'], weight: 4 },
  { pattern: 'unloved', isThai: false, moods: ['lonely', 'sad'], boostUsfms: ['ROM.8.38-39', 'ZEP.3.17', 'ISA.49.15-16'], weight: 5 },

  // ===================== HOPEFUL / COURAGE / FRESH START =====================
  { pattern: 'เริ่มต้นใหม่', isThai: true, moods: ['hopeful'], boostUsfms: ['ISA.43.19', 'LAM.3.22-23', 'PHP.1.6'], weight: 5 },
  { pattern: 'มีความหวัง', isThai: true, moods: ['hopeful'], boostUsfms: ['JER.29.11', 'ROM.15.13', 'PRO.23.18'], weight: 5 },
  { pattern: 'กำลังใจ', isThai: true, moods: ['hopeful', 'exhausted'], boostUsfms: ['PSA.31.24', 'ISA.40.31', 'PHP.1.6'], weight: 4 },
  { pattern: 'กล้าหาญ', isThai: true, moods: ['hopeful'], boostUsfms: ['PSA.31.24', 'DEU.31.6'], weight: 4 },
  { pattern: 'สู้ต่อ', isThai: true, moods: ['hopeful', 'exhausted'], boostUsfms: ['GAL.6.9', 'PHP.1.6', 'ISA.40.31'], weight: 4 },
  { pattern: 'ความเชื่อ', isThai: true, moods: ['hopeful'], boostUsfms: ['HEB.11.1', 'ROM.15.13'], weight: 4 },
  { pattern: 'ความหวัง', isThai: true, moods: ['hopeful'], boostUsfms: ['JER.29.11', 'ROM.15.13', 'PSA.130.5'], weight: 5 },
  { pattern: 'หวัง', isThai: true, moods: ['hopeful'], boostUsfms: ['JER.29.11', 'ROM.15.13', 'PRO.23.18'], weight: 4 },
  { pattern: 'รอคอย', isThai: true, moods: ['hopeful'], boostUsfms: ['PSA.130.5', 'ISA.40.31', 'PSA.31.24'], weight: 4 },

  { pattern: 'hopeful', isThai: false, moods: ['hopeful'], boostUsfms: ['JER.29.11', 'ROM.15.13', 'PRO.23.18'], weight: 5 },
  { pattern: 'hope', isThai: false, moods: ['hopeful'], boostUsfms: ['JER.29.11', 'ROM.15.13', 'PSA.130.5'], weight: 5 },
  { pattern: 'courage', isThai: false, moods: ['hopeful'], boostUsfms: ['PSA.31.24', 'DEU.31.6'], weight: 4 },
  { pattern: 'fresh start', isThai: false, moods: ['hopeful'], boostUsfms: ['ISA.43.19', 'LAM.3.22-23'], weight: 5 },
  { pattern: 'new beginning', isThai: false, moods: ['hopeful'], boostUsfms: ['ISA.43.19', 'LAM.3.22-23'], weight: 5 },
  { pattern: 'faith', isThai: false, moods: ['hopeful'], boostUsfms: ['HEB.11.1', 'ROM.15.13'], weight: 4 },
  { pattern: 'waiting', isThai: false, moods: ['hopeful'], boostUsfms: ['PSA.130.5', 'ISA.40.31'], weight: 4 },
  { pattern: 'encouragement', isThai: false, moods: ['hopeful'], boostUsfms: ['PHP.1.6', 'PSA.31.24', 'ROM.8.28'], weight: 4 },
  { pattern: 'strength', isThai: false, moods: ['hopeful', 'exhausted'], boostUsfms: ['ISA.40.31', 'ISA.40.29', 'PSA.29.11'], weight: 4 },
];

// Sort longest patterns first so compound Thai/English phrases take priority
const SORTED_RULES = [...KEYWORD_RULES].sort((a, b) => b.pattern.length - a.pattern.length);

const ENGLISH_STOPWORDS = new Set([
  'i', 'me', 'my', 'am', 'im', "i'm", 'feel', 'feeling', 'today', 'right', 'now',
  'very', 'so', 'really', 'just', 'a', 'an', 'the', 'and', 'or', 'but', 'of',
  'to', 'in', 'on', 'for', 'with', 'about', 'at', 'is', 'are', 'was', 'be', 'been',
  'have', 'has', 'had', 'do', 'does', 'not', 'no', 'that', 'this', 'it', 'much', 'too',
]);

const THAI_STOPWORDS = new Set([
  'ฉัน', 'ผม', 'เรา', 'หนู', 'รู้สึก', 'วันนี้', 'ตอนนี้', 'มาก', 'จัง', 'เลย',
  'และ', 'กับ', 'แต่', 'หรือ', 'ที่', 'ใน', 'ของ', 'เรื่อง', 'ความ', 'เป็น', 'อยู่',
  'อยาก', 'ได้', 'ไม่', 'จะ', 'ไป', 'มา', 'ให้', 'ด้วย', 'นะ', 'ค่ะ', 'ครับ', 'ๆ',
]);

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractFallbackTerms(input: string): string[] {
  const cleaned = input.trim();
  if (!cleaned) return [];

  const hasThai = /[\u0E00-\u0E7F]/.test(cleaned);
  const terms: string[] = [];

  if (hasThai && typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
    const segmenter = new Intl.Segmenter('th', { granularity: 'word' });
    for (const seg of segmenter.segment(cleaned)) {
      const token = seg.segment.trim();
      if (
        seg.isWordLike &&
        token.length >= 2 &&
        !THAI_STOPWORDS.has(token) &&
        !ENGLISH_STOPWORDS.has(token.toLowerCase())
      ) {
        if (!terms.includes(token)) terms.push(token);
      }
    }
  } else {
    const tokens = cleaned
      .toLowerCase()
      .split(/[\s,.;:!?()'"/-]+/)
      .filter((t) => t.length >= 3 && !ENGLISH_STOPWORDS.has(t));
    for (const token of tokens) {
      if (!terms.includes(token)) terms.push(token);
    }
  }

  return terms.slice(0, 4);
}

/**
 * Extracts significant keywords from free-form Thai or English text and
 * links them to the most relevant encouraging Bible verses.
 */
export function matchVersesFromFeeling(
  rawInput: string,
  count: VerseCountOption,
  shuffleSeed = 0
): KeywordMatchResult {
  const query = rawInput.trim();
  const normalized = query.toLowerCase();

  const extractedKeywords: ExtractedKeyword[] = [];
  const consumedThaiRanges: Array<[number, number]> = [];
  const moodScores: Record<MoodId, number> = {
    anxious: 0,
    sad: 0,
    exhausted: 0,
    grateful: 0,
    confused: 0,
    peaceful: 0,
    lonely: 0,
    hopeful: 0,
  };

  // Track which keywords boosted which USFM or mood
  const usfmBoostMap = new Map<string, { score: number; terms: Set<string> }>();
  const moodTermsMap = new Map<MoodId, Set<string>>();

  for (const rule of SORTED_RULES) {
    const weight = rule.weight ?? 3;
    let matched = false;

    if (rule.isThai) {
      const idx = normalized.indexOf(rule.pattern);
      if (idx !== -1) {
        const end = idx + rule.pattern.length;
        // Avoid double-matching shorter substring inside an already matched compound Thai phrase
        const overlapsExisting = consumedThaiRanges.some(
          ([s, e]) => idx >= s && end <= e
        );
        if (!overlapsExisting) {
          matched = true;
          consumedThaiRanges.push([idx, end]);
        }
      }
    } else {
      const re = new RegExp(`\\b${escapeRegex(rule.pattern)}\\b`, 'i');
      if (re.test(normalized)) {
        matched = true;
      }
    }

    if (matched) {
      extractedKeywords.push({
        term: rule.pattern,
        moods: rule.moods,
        boostUsfms: rule.boostUsfms,
      });

      rule.moods.forEach((m, idx) => {
        moodScores[m] += idx === 0 ? weight : weight * 0.6;
        if (!moodTermsMap.has(m)) moodTermsMap.set(m, new Set());
        moodTermsMap.get(m)!.add(rule.pattern);
      });

      if (rule.boostUsfms) {
        for (const usfm of rule.boostUsfms) {
          const entry = usfmBoostMap.get(usfm) ?? { score: 0, terms: new Set<string>() };
          entry.score += weight * 2.2;
          entry.terms.add(rule.pattern);
          usfmBoostMap.set(usfm, entry);
        }
      }
    }
  }

  // Also scan verse content & meditation notes directly for any extra user words
  const fallbackTerms = extractFallbackTerms(query);
  for (const term of fallbackTerms) {
    const lowerTerm = term.toLowerCase();
    for (const verse of ALL_BIBLE_VERSES) {
      const haystack = `${verse.en.content} ${verse.th.content} ${verse.meditationNote.en} ${verse.meditationNote.th}`.toLowerCase();
      if (haystack.includes(lowerTerm)) {
        const entry = usfmBoostMap.get(verse.usfm) ?? { score: 0, terms: new Set<string>() };
        entry.score += 4;
        entry.terms.add(term);
        usfmBoostMap.set(verse.usfm, entry);
      }
    }
  }

  // Determine active moods ranked by score
  const rankedMoods = (Object.entries(moodScores) as Array<[MoodId, number]>)
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([mood]) => mood);

  const usedFallback = extractedKeywords.length === 0 && usfmBoostMap.size === 0;

  // If user typed something outside our lexicon, still surface extracted words for transparency
  // and provide a curated peace + hope + comfort encouragement pool.
  if (extractedKeywords.length === 0 && fallbackTerms.length > 0) {
    for (const term of fallbackTerms) {
      extractedKeywords.push({
        term,
        moods: ['peaceful', 'hopeful'],
      });
    }
  }

  const effectiveMoods: MoodId[] =
    rankedMoods.length > 0 ? rankedMoods : ['peaceful', 'hopeful', 'anxious'];

  // Score every verse in the 80-verse dataset
  const scoredPool: Array<{
    record: BilingualVerseRecord;
    score: number;
    matchedTerms: string[];
  }> = [];

  for (const record of ALL_BIBLE_VERSES) {
    const moodScore = moodScores[record.moodId] ?? 0;
    const directBoost = usfmBoostMap.get(record.usfm);
    const totalScore =
      (directBoost?.score ?? 0) +
      moodScore +
      (usedFallback && effectiveMoods.includes(record.moodId) ? 2 : 0);

    if (totalScore > 0) {
      const terms = new Set<string>();
      if (directBoost) {
        directBoost.terms.forEach((t) => terms.add(t));
      }
      const moodTerms = moodTermsMap.get(record.moodId);
      if (moodTerms) {
        moodTerms.forEach((t) => terms.add(t));
      }
      scoredPool.push({
        record,
        score: totalScore,
        matchedTerms: Array.from(terms).slice(0, 3),
      });
    }
  }

  // Deterministic tie-breaker / shuffle offset when user taps "Draw another set"
  scoredPool.sort((a, b) => {
    if (shuffleSeed === 0 && b.score !== a.score) {
      return b.score - a.score;
    }
    // Keep strong matches near the top while allowing fresh rotation on shuffle
    const tierA = Math.floor(a.score / 5);
    const tierB = Math.floor(b.score / 5);
    if (tierB !== tierA) return tierB - tierA;

    const hashA = simpleHash(`${a.record.usfm}-${shuffleSeed}`);
    const hashB = simpleHash(`${b.record.usfm}-${shuffleSeed}`);
    return hashA - hashB;
  });

  const selected = scoredPool.slice(0, count).map(({ record, matchedTerms }) => ({
    record,
    matchedTerms,
  }));

  return {
    query,
    extractedKeywords: extractedKeywords.slice(0, 6),
    primaryMoods: effectiveMoods.slice(0, 3),
    verses: selected,
    totalPoolCount: scoredPool.length,
    usedFallback,
  };
}

function simpleHash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
