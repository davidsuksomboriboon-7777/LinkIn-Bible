import type { Language } from '../types/bible';

export interface Translations {
  appName: string;
  tabs: {
    today: string;
    shama: string;
    community: string;
  };
  greetings: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  today: {
    kicker: string;
    heading: string;
    subheading: string;
    inputPlaceholder: string;
    inputAriaLabel: string;
    clearInput: string;
    verseCountLabel: string;
    verseUnit: string;
    findVersesBtn: string;
    refreshVersesBtn: string;
    keywordsLabel: string;
    linkedThemeLabel: string;
    linkedViaLabel: string;
    resultsHeadingDefault: string;
    resultsHeadingMatched: string;
    resultsShowing: (count: number, total: number) => string;
    youversionSource: string;
    fallbackNote: string;
    emptyPromptTitle: string;
    emptyPromptBody: string;
    savedFilterAll: string;
    savedFilterSaved: string;
    noSavedYet: string;
    companionTitle: string;
    companionBody: string;
    yourFeelingLabel: string;
  };
  verseCard: {
    practiceShama: string;
    copy: string;
    copied: string;
    shareCard: string;
    save: string;
    saved: string;
    openYouVersion: string;
    meditationLabel: string;
  };
  shareModal: {
    title: string;
    subtitle: string;
    downloadImage: string;
    copyText: string;
    copiedText: string;
    close: string;
    cardFooter: string;
  };
  shama: {
    kicker: string;
    heading: string;
    subheading: string;
    selectedVerseLabel: string;
    noVerseTitle: string;
    noVerseBody: string;
    browseTodayBtn: string;
    chooseAnotherBtn: string;
    breathingTitle: string;
    breathingCueIn: string;
    breathingCueHold: string;
    breathingCueOut: string;
    startQuietPause: string;
    stopQuietPause: string;
    comingSoonHeading: string;
    comingSoonBody: string;
    upcomingFeatures: string[];
  };
  community: {
    kicker: string;
    heading: string;
    subheading: string;
    comingSoonHeading: string;
    comingSoonBody: string;
    previewLabel: string;
    returnTodayBtn: string;
    sampleRequests: Array<{
      author: string;
      time: string;
      request: string;
      prayingCount: number;
    }>;
    prayingLabel: string;
    upcomingFeatures: string[];
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'LinkIn Bible',
    tabs: {
      today: 'Today',
      shama: 'Shama',
      community: 'Community',
    },
    greetings: {
      morning: 'Peace to your morning',
      afternoon: 'Grace for your afternoon',
      evening: 'Stillness for your evening',
    },
    today: {
      kicker: 'Daily Scripture Companion',
      heading: 'How are you feeling right now?',
      subheading:
        'Type whatever is on your heart in your own words. We will draw out the key words and link encouraging Scripture to meet you here.',
      inputPlaceholder:
        'Write how you feel... e.g. exhausted from work and anxious about tomorrow',
      inputAriaLabel: 'Describe how you are feeling right now',
      clearInput: 'Clear text',
      verseCountLabel: 'Verses',
      verseUnit: 'verses',
      findVersesBtn: 'Find Verses',
      refreshVersesBtn: 'Draw another set',
      keywordsLabel: 'Extracted keywords',
      linkedThemeLabel: 'Scripture themes',
      linkedViaLabel: 'Linked via',
      resultsHeadingDefault: 'Daily Words of Encouragement',
      resultsHeadingMatched: 'Scripture Linked to Your Heart',
      resultsShowing: (count, total) => `Showing ${count} of ${total} linked passages`,
      youversionSource: 'Scripture references aligned with YouVersion (BSB)',
      fallbackNote:
        'Here are calming verses of peace and hope to encourage you right now.',
      emptyPromptTitle: 'Share what rests on your heart',
      emptyPromptBody:
        'Type a few words about how your day feels in the bar above, choose how many verses you want, and press Find Verses.',
      savedFilterAll: 'Matched',
      savedFilterSaved: 'Saved',
      noSavedYet: 'Tap the bookmark icon on any verse card to keep it close for later.',
      companionTitle: 'Keyword Link Summary',
      companionBody:
        'As you share honestly in Thai or English, LinkIn Bible highlights key feelings from your message and pairs them with authentic YouVersion passages.',
      yourFeelingLabel: 'What you shared',
    },
    verseCard: {
      practiceShama: 'Practice in Shama Mode',
      copy: 'Copy',
      copied: 'Copied',
      shareCard: 'Share Card',
      save: 'Save',
      saved: 'Saved',
      openYouVersion: 'YouVersion',
      meditationLabel: 'Quiet reflection',
    },
    shareModal: {
      title: 'Shareable Scripture Card',
      subtitle: 'Save an image to share with a friend or copy the verse text.',
      downloadImage: 'Save Image (PNG)',
      copyText: 'Copy Verse Text',
      copiedText: 'Copied to Clipboard',
      close: 'Close',
      cardFooter: 'LinkIn Bible · YouVersion Reference',
    },
    shama: {
      kicker: 'Voice Meditation · Coming Next',
      heading: 'Shama Mode',
      subheading:
        'In Hebrew, Shema means to listen deeply and respond with the heart. Voice-guided Scripture meditation is being prepared for our next step.',
      selectedVerseLabel: 'Verse ready for meditation',
      noVerseTitle: 'Bring a verse into stillness',
      noVerseBody:
        'Select any verse card on the Today tab and tap "Practice in Shama Mode" to carry it here for quiet reflection.',
      browseTodayBtn: 'Find a Verse on Today',
      chooseAnotherBtn: 'Choose Another Verse',
      breathingTitle: 'Quiet Breath Preview',
      breathingCueIn: 'Breathe in slowly · Receive His word',
      breathingCueHold: 'Rest quietly · Let the verse settle',
      breathingCueOut: 'Breathe out gently · Release your burden',
      startQuietPause: 'Start Quiet Pause',
      stopQuietPause: 'End Pause',
      comingSoonHeading: 'Coming in Step 2: Voice-Guided Shama',
      comingSoonBody:
        'Full voice-guided meditation with spoken Thai and English narration, ambient sanctuary acoustics, and phrase-by-phrase Scripture reflection.',
      upcomingFeatures: [
        'Spoken verse meditation in Thai & English',
        'Paced breathing and pause-to-reflect cadence',
        'Personal meditation journal tied to each passage',
      ],
    },
    community: {
      kicker: 'Prayer Wall · Coming Soon',
      heading: 'Community Prayer Wall',
      subheading:
        'Carry one another’s burdens in a calm, distraction-free sanctuary of shared prayer and Scripture encouragement.',
      comingSoonHeading: 'Preparing Our Shared Prayer Space',
      comingSoonBody:
        'In the upcoming milestone, you will be able to post prayer requests anonymously or by first name, pray for others with a single tap, and attach comforting YouVersion verses.',
      previewLabel: 'Preview of upcoming prayer cards',
      returnTodayBtn: 'Return to Today’s Verses',
      sampleRequests: [
        {
          author: 'Ploy · Bangkok',
          time: 'Sample preview',
          request: 'Praying for peace and steady sleep ahead of a big week at the hospital.',
          prayingCount: 14,
        },
        {
          author: 'Daniel · Chiang Mai',
          time: 'Sample preview',
          request: 'Grateful for answered prayer regarding my father’s recovery. Thank you all.',
          prayingCount: 23,
        },
      ],
      prayingLabel: 'people praying',
      upcomingFeatures: [
        'Share prayer requests with gentle privacy controls',
        'Tap "I Prayed" to encourage fellow believers',
        'Respond with a matched Bible verse from YouVersion',
      ],
    },
  },
  th: {
    appName: 'LinkIn Bible',
    tabs: {
      today: 'วันนี้',
      shama: 'Shama',
      community: 'ชุมชน',
    },
    greetings: {
      morning: 'ขอสันติสุขสถิตในเช้านี้',
      afternoon: 'ขอพระคุณหล่อเลี้ยงในยามบ่าย',
      evening: 'ขอความสงบโอบกอดในค่ำคืนนี้',
    },
    today: {
      kicker: 'เพื่อนร่วมทางพระวจนะประจำวัน',
      heading: 'ตอนนี้คุณรู้สึกอย่างไร?',
      subheading:
        'พิมพ์เล่าความรู้สึกในใจของคุณได้อย่างอิสระ ระบบจะดึงคำสำคัญและเชื่อมโยงข้อพระคัมภีร์ที่เหมาะสมมาหนุนใจคุณ',
      inputPlaceholder:
        'พิมพ์บอกความรู้สึกของคุณ เช่น วันนี้เหนื่อยงานมาก กังวลเรื่องอนาคต และรู้สึกเหงา...',
      inputAriaLabel: 'พิมพ์ความรู้สึกของคุณในตอนนี้',
      clearInput: 'ล้างข้อความ',
      verseCountLabel: 'จำนวนข้อ',
      verseUnit: 'ข้อ',
      findVersesBtn: 'ค้นหาข้อพระคัมภีร์',
      refreshVersesBtn: 'สุ่มชุดข้อพระคัมภีร์ใหม่',
      keywordsLabel: 'คำสำคัญที่ระบบดึงได้',
      linkedThemeLabel: 'หัวข้อพระวจนะที่เชื่อมโยง',
      linkedViaLabel: 'เชื่อมโยงจากคำว่า',
      resultsHeadingDefault: 'พระวจนะหนุนใจประจำวัน',
      resultsHeadingMatched: 'พระวจนะที่เชื่อมโยงกับใจคุณ',
      resultsShowing: (count, total) => `แสดง ${count} จาก ${total} ข้อพระคัมภีร์ที่เชื่อมโยงได้`,
      youversionSource: 'อ้างอิงข้อพระคัมภีร์มาตรฐาน YouVersion (THSV11)',
      fallbackNote:
        'คัดสรรพระวจนะแห่งสันติสุขและความหวังใจมาปลอบโยนและหนุนใจคุณในเวลานี้',
      emptyPromptTitle: 'แบ่งปันความรู้สึกในใจคุณ',
      emptyPromptBody:
        'พิมพ์เล่าสิ่งที่คุณกำลังเผชิญลงในแถบด้านบน เลือกจำนวนข้อพระคัมภีร์ที่ต้องการ แล้วกดค้นหาข้อพระคัมภีร์',
      savedFilterAll: 'ที่เชื่อมโยง',
      savedFilterSaved: 'ที่บันทึกไว้',
      noSavedYet: 'แตะไอคอนบันทึกบนการ์ดข้อพระคัมภีร์เพื่อเก็บไว้กลับมาอ่านได้ทุกเมื่อ',
      companionTitle: 'สรุปคำสำคัญที่เชื่อมโยง',
      companionBody:
        'เมื่อคุณพิมพ์บอกความรู้สึกทั้งภาษาไทยหรืออังกฤษ ระบบจะวิเคราะห์คำสำคัญในประโยคและเชื่อมโยงไปยังข้อพระคัมภีร์อ้างอิงจาก YouVersion ทันที',
      yourFeelingLabel: 'ความรู้สึกที่คุณพิมพ์',
    },
    verseCard: {
      practiceShama: 'ฝึกภาวนาในโหมด Shama',
      copy: 'คัดลอก',
      copied: 'คัดลอกแล้ว',
      shareCard: 'แชร์การ์ด',
      save: 'บันทึก',
      saved: 'บันทึกแล้ว',
      openYouVersion: 'YouVersion',
      meditationLabel: 'ข้อคิดใคร่ครวญ',
    },
    shareModal: {
      title: 'การ์ดพระวจนะสำหรับแชร์',
      subtitle: 'บันทึกรูปภาพเพื่อส่งต่อกำลังใจให้เพื่อน หรือคัดลอกข้อความพระคัมภีร์',
      downloadImage: 'บันทึกรูปภาพ (PNG)',
      copyText: 'คัดลอกข้อความพระคัมภีร์',
      copiedText: 'คัดลอกเรียบร้อยแล้ว',
      close: 'ปิด',
      cardFooter: 'LinkIn Bible · อ้างอิงจาก YouVersion',
    },
    shama: {
      kicker: 'ภาวนาด้วยเสียง · เร็วๆ นี้',
      heading: 'โหมด Shama',
      subheading:
        'คำว่า “ชามา” (Shema) ในภาษาฮีบรูหมายถึงการเงี่ยหูฟังอย่างลึกซึ้งด้วยหัวใจ ฟีเจอร์ภาวนาพระวจนะด้วยเสียงกำลังเตรียมพร้อมสำหรับขั้นตอนถัดไป',
      selectedVerseLabel: 'ข้อพระคัมภีร์ที่พร้อมสำหรับการภาวนา',
      noVerseTitle: 'นำข้อพระคัมภีร์เข้าสู่ความสงบ',
      noVerseBody:
        'เลือกข้อพระคัมภีร์ที่แตะใจคุณจากหน้า “วันนี้” แล้วกด “ฝึกภาวนาในโหมด Shama” เพื่อนำมาใคร่ครวญที่นี่',
      browseTodayBtn: 'ค้นหาข้อพระคัมภีร์ในหน้าวันนี้',
      chooseAnotherBtn: 'เปลี่ยนข้อพระคัมภีร์',
      breathingTitle: 'ทดลองพักใจและกำหนดลมหายใจ',
      breathingCueIn: 'หายใจเข้าช้าๆ · รับเอาพระวจนะไว้ในใจ',
      breathingCueHold: 'หยุดนิ่งอย่างสงบ · ให้พระคำซึมลึก',
      breathingCueOut: 'หายใจออกเบาๆ · วางภาระไว้กับพระองค์',
      startQuietPause: 'เริ่มพักใจสั้นๆ',
      stopQuietPause: 'หยุดพัก',
      comingSoonHeading: 'กำลังพัฒนาในขั้นต่อไป: ภาวนาด้วยเสียง Shama',
      comingSoonBody:
        'การนำภาวนาด้วยเสียงบรรยายทั้งภาษาไทยและภาษาอังกฤษ พร้อมเสียงบรรยากาศอันสงบ และการใคร่ครวญทีละวลี',
      upcomingFeatures: [
        'เสียงอ่านและนำภาวนาพระคัมภีร์ทั้งไทยและอังกฤษ',
        'จังหวะลมหายใจและการเว้นช่วงเงียบเพื่อใคร่ครวญ',
        'บันทึกเสียงสะท้อนในใจผูกกับข้อพระคัมภีร์แต่ละข้อ',
      ],
    },
    community: {
      kicker: 'กำแพงคำอธิษฐาน · เร็วๆ นี้',
      heading: 'กำแพงคำอธิษฐานชุมชน',
      subheading:
        'พื้นที่อันอบอุ่นและสงบในการแบ่งปันหัวข้ออธิษฐาน หนุนใจ และร่วมแบกรับภาระของกันและกันด้วยพระวจนะ',
      comingSoonHeading: 'กำลังเตรียมพื้นที่อธิษฐานร่วมกัน',
      comingSoonBody:
        'ในขั้นต่อไป คุณจะสามารถฝากหัวข้ออธิษฐานแบบเปิดเผยชื่อหรือนิรนาม กดร่วมอธิษฐานให้พี่น้อง และส่งข้อพระคัมภีร์จาก YouVersion เพื่อหนุนใจกันได้',
      previewLabel: 'ตัวอย่างรูปแบบการ์ดคำอธิษฐานที่จะเปิดใช้งาน',
      returnTodayBtn: 'กลับไปยังพระวจนะวันนี้',
      sampleRequests: [
        {
          author: 'พลอย · กรุงเทพฯ',
          time: 'ตัวอย่างการแสดงผล',
          request: 'ขอคำอธิษฐานเผื่อสันติสุขและการพักผ่อนที่เพียงพอในสัปดาห์ที่งานหนักที่โรงพยาบาลค่ะ',
          prayingCount: 14,
        },
        {
          author: 'แดเนียล · เชียงใหม่',
          time: 'ตัวอย่างการแสดงผล',
          request: 'ขอบพระคุณพระเจ้าที่ทรงตอบคำอธิษฐานเรื่องการฟื้นตัวของคุณพ่อครับ ขอบคุณทุกคนที่ร่วมอธิษฐาน',
          prayingCount: 23,
        },
      ],
      prayingLabel: 'คนร่วมอธิษฐาน',
      upcomingFeatures: [
        'แบ่งปันหัวข้อคำอธิษฐานพร้อมการตั้งค่าความเป็นส่วนตัว',
        'กดปุ่ม “ร่วมอธิษฐานแล้ว” เพื่อให้กำลังใจซึ่งกันและกัน',
        'ส่งข้อพระคัมภีร์จาก YouVersion ตอบกลับเพื่อปลอบประโลม',
      ],
    },
  },
};
