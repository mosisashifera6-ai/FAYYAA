export interface SiteConfig {
  name: string;
  tagline: {
    en: string;
    om: string;
    am: string;
  };
  description: {
    en: string;
    om: string;
    am: string;
  };
  supportedLanguages: Array<{
    code: 'en' | 'om' | 'am';
    name: string;
    nativeName: string;
    flag: string;
  }>;
  emergencyNumbers: Array<{
    title: { en: string; om: string; am: string };
    number: string;
    description: { en: string; om: string; am: string };
  }>;
  trustedSources: Array<{
    name: string;
    abbreviation: string;
    url: string;
    description: string;
  }>;
}

export const siteConfig: SiteConfig = {
  name: "FAYYAA",
  tagline: {
    en: "Understand Your Health. Protect Your Future.",
    om: "Fayyaa Kee Beeki. Fayyaa Kee Eegi.",
    am: "ጤናዎን ይወቁ፣ ጤናዎን ይጠብቁ።",
  },
  description: {
    en: "Ethiopia's premier digital health education knowledge hub. Medically responsible health information in Afaan Oromoo, Amharic, and English.",
    om: "Kuusaa beekumsa barnoota fayyaa Itoophiyaa isaa duree. Odeeffannoo fayyaa itti gaafatamummaa meedikaalaa qabu Afaan Oromoo, Amharic fi Ingiliffaan.",
    am: "የኢትዮጵያ ቀዳሚ የዲጂታል ጤና ትምህርት መረጃ ማዕከል። በኦሮምኛ፣ በአማርኛ እና በእንግሊዝኛ በሕክምና ተጠያቂነት የተዘጋጀ የጤና መረጃ።",
  },
  supportedLanguages: [
    { code: 'om', name: 'Afaan Oromoo', nativeName: 'Afaan Oromoo', flag: '🇪🇹' },
    { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
    { code: 'en', name: 'English', nativeName: 'English', flag: '🌐' },
  ],
  emergencyNumbers: [
    {
      title: {
        en: "National Health Emergency (Ethiopia)",
        om: "Tajaajila Ariifachiisaa Fayyaa Biyyaaleessaa",
        am: "ብሔራዊ የጤና ድንገተኛ አደጋ (ኢትዮጵያ)"
      },
      number: "907",
      description: {
        en: "Ethiopian Public Health Institute (EPHI) Emergency Line",
        om: "Sarara Ariifachiisaa Dhaabbata Fayyaa Hawaasaa Itoophiyaa",
        am: "የኢትዮጵያ ሕብረተሰብ ጤና ኢንስቲትዩት ድንገተኛ መስመር"
      }
    },
    {
      title: {
        en: "Red Cross Ambulance Service",
        om: "Tajaajila Ambulaansii Fannoo Diimaa",
        am: "የቀይ መስቀል አምቡላንስ አገልግሎት"
      },
      number: "992",
      description: {
        en: "Ethiopian Red Cross Society Emergency Transport",
        om: "Gara Waldayya Fannoo Diimaa Itoophiyaa",
        am: "የኢትዮጵያ ቀይ መስቀል ማህበር ድንገተኛ ትራንስፖርት"
      }
    },
    {
      title: {
        en: "General Police / Emergency",
        om: "Tajaajila Ariifachiisaa Poolisii",
        am: "የፖሊስ ድንገተኛ መስመር"
      },
      number: "911",
      description: {
        en: "General Emergency Services",
        om: "Tajaajila Ariifachiisaa Waligalaa",
        am: "አጠቃላይ የድንገተኛ አደጋ አገልግሎት"
      }
    }
  ],
  trustedSources: [
    {
      name: "Ethiopian Ministry of Health",
      abbreviation: "MOH Ethiopia",
      url: "https://www.moh.gov.et",
      description: "Official public health guidelines and clinical protocols of Ethiopia."
    },
    {
      name: "World Health Organization",
      abbreviation: "WHO",
      url: "https://www.who.int",
      description: "Global health standards and evidence-based clinical guidance."
    },
    {
      name: "UNICEF Ethiopia",
      abbreviation: "UNICEF",
      url: "https://www.unicef.org/ethiopia",
      description: "Maternal, child health, and nutritional guidance."
    },
    {
      name: "Centers for Disease Control and Prevention",
      abbreviation: "CDC",
      url: "https://www.cdc.gov",
      description: "Infectious disease prevention and global epidemiological research."
    }
  ]
};
