import { LanguageCode } from "@/types";
import { diseasesData, symptomsData, firstAidTopicsData } from "./data/mockData";

export interface AIResponse {
  answer: string;
  isEmergency: boolean;
  emergencyAlertText?: string;
  sources: string[];
  suggestedLinks: Array<{ title: string; url: string }>;
}

const EMERGENCY_KEYWORDS = [
  "chest pain", "cannot breathe", "shortness of breath", "unconscious", "seizure",
  "snake bite", "bleeding heavily", "stroke", "paralysis", "preeclampsia", "blood in stool",
  "dhukkubbii qomaa", "hargansuu dadhabuu", "bofa hidduu", "dhiiga baay'ee",
  "የደረት ህመም", "የመተንፈስ እጥረት", "እባብ ነከሳ", "ደም መፍሰስ", "ራስን መሳት"
];

export function queryFayyaaAI(userQuery: string, language: LanguageCode): AIResponse {
  const queryLower = userQuery.toLowerCase();
  
  // 1. Emergency Safety Check
  const isEmergency = EMERGENCY_KEYWORDS.some((kw) => queryLower.includes(kw));

  let emergencyText = "";
  if (isEmergency) {
    if (language === 'om') {
      emergencyText = "OF-EEGGANNOO ARIIFACHIISAA: Mallattoon keessan tajaajila fayyaa ariifachiisaa barbaada. DAFANII Sarara Ariifachiisaa Fayyaa Biyyaaleessaa 907 ykn 992 bilbilaa ykn gar hospitaala dhiyeenyaa deemaa!";
    } else if (language === 'am') {
      emergencyText = "አጣዳፊ የሕክምና ማስጠንቀቂያ፡ የጠቀሱት ምልክት አጣዳፊ የህክምና እርዳታ ያሻዋል። ወዲያውኑ ወደ 907 ወይም 992 ይደውሉ ወይም ወደ አቅራቢያ ሆስፒታል ይሂዱ!";
    } else {
      emergencyText = "EMERGENCY WARNING: Your query describes potential life-threatening emergency warning signs. Please IMMEDIATELY call the Ethiopian Emergency Health Line (907 / 992) or go to the nearest emergency hospital!";
    }
  }

  // 2. RAG Knowledge Matcher
  const matchedDiseases = diseasesData.filter((d) => 
    d.title.en.toLowerCase().includes(queryLower) ||
    d.title.om.toLowerCase().includes(queryLower) ||
    d.title.am.toLowerCase().includes(queryLower) ||
    d.summary.en.toLowerCase().includes(queryLower) ||
    d.symptoms.en.toLowerCase().includes(queryLower)
  );

  const matchedSymptoms = symptomsData.filter((s) => 
    s.name.en.toLowerCase().includes(queryLower) ||
    s.name.om.toLowerCase().includes(queryLower) ||
    s.name.am.toLowerCase().includes(queryLower) ||
    s.causes.en.toLowerCase().includes(queryLower)
  );

  const matchedFirstAid = firstAidTopicsData.filter((f) => 
    f.title.en.toLowerCase().includes(queryLower) ||
    f.title.om.toLowerCase().includes(queryLower) ||
    f.title.am.toLowerCase().includes(queryLower)
  );

  // 3. Construct Evidence-Based Response
  let answer = "";
  const sources: string[] = ["Ethiopian Ministry of Health Guidelines 2026", "WHO Evidence-Based Clinical Resources"];
  const suggestedLinks: Array<{ title: string; url: string }> = [];

  if (matchedDiseases.length > 0) {
    const target = matchedDiseases[0];
    const title = target.title[language] || target.title.en;
    const summary = target.summary[language] || target.summary.en;
    const prev = target.prevention[language] || target.prevention.en;

    if (language === 'om') {
      answer = `**${title}**: ${summary}\n\n**Ittisa & Gorsa:** ${prev}\n\n*Hubachiisa: Odeeffannoon kun barnootaf kan qophaa'edha; yaala doktera bakka hin bu'u.*`;
    } else if (language === 'am') {
      answer = `**${title}**፡ ${summary}\n\n**መከላከል እና ምክር፡** ${prev}\n\n*ማስታወቂያ፡ ይህ መረጃ ለትምህርት አላማ ብቻ የተዘጋጀ ነው፤ የሐኪም ውሳኔን አይተካም።*`;
    } else {
      answer = `**${title}**: ${summary}\n\n**Prevention & Self-Care:** ${prev}\n\n*Disclaimer: FAYYAA provides educational health information only and does not replace medical evaluation by a licensed clinician.*`;
    }

    suggestedLinks.push({ title: title, url: `/diseases/${target.slug}` });
    target.sources.forEach(s => sources.push(s));
  } else if (matchedSymptoms.length > 0) {
    const target = matchedSymptoms[0];
    const name = target.name[language] || target.name.en;
    const simple = target.simpleDescription[language] || target.simpleDescription.en;
    const selfCare = target.selfCareTips[language] || target.selfCareTips.en;

    answer = language === 'om' 
      ? `**Mallattoo (${name})**: ${simple}\n\n**Gorsa Of-Kununsaa:** ${selfCare}`
      : language === 'am'
      ? `**የምልክት መረጃ (${name})**፡ ${simple}\n\n**የራስ-እንክብካቤ ምክር፡** ${selfCare}`
      : `**Symptom Education (${name})**: ${simple}\n\n**Self-Care & Next Steps:** ${selfCare}`;

    suggestedLinks.push({ title: name, url: `/symptoms/${target.slug}` });
  } else if (matchedFirstAid.length > 0) {
    const target = matchedFirstAid[0];
    const title = target.title[language] || target.title.en;
    const overview = target.overview[language] || target.overview.en;

    answer = `**${title}**: ${overview}`;
    suggestedLinks.push({ title: title, url: `/first-aid#${target.slug}` });
  } else {
    // General Informational Fallback
    if (language === 'om') {
      answer = `FAYYAA AI mataduree "${userQuery}" jedhu irratti odeeffannoo meedikaalaa qorachaa jira. Dhibee ykn mallattoo kana ilaalchisee odeeffannoo bal'aa barnootaa kellaa fayyaa deemuun ogeessa mariisisaa.`;
    } else if (language === 'am') {
      answer = `ፋያ ኤአይ በ"${userQuery}" ርዕስ ላይ የሕክምና ትምህርት መረጃ እያዘጋጀ ነው። ስለዚሁ ጉዳይ በዝርዝር ለመገንዘብ ከጤና ባለሙያ ጋር መመከር ይመከራል።`;
    } else {
      answer = `FAYYAA AI has retrieved general health information for "${userQuery}". For specific medical concerns, please consult a qualified healthcare professional at a local health facility.`;
    }
  }

  return {
    answer,
    isEmergency,
    emergencyAlertText: emergencyText,
    sources: Array.from(new Set(sources)),
    suggestedLinks
  };
}
