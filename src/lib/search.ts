import { diseasesData, symptomsData, nutritionTopicsData, firstAidTopicsData, healthVideosData } from "./data/mockData";
import { LanguageCode } from "@/types";

export interface SearchResultItem {
  id: string;
  type: 'disease' | 'symptom' | 'nutrition' | 'first-aid' | 'video';
  slug: string;
  title: string;
  summary: string;
  url: string;
  badge: string;
}

export function searchHealthContent(query: string, language: LanguageCode): SearchResultItem[] {
  if (!query || query.trim().length === 0) return [];

  const q = query.toLowerCase().trim();
  const results: SearchResultItem[] = [];

  // Search Diseases
  diseasesData.forEach((d) => {
    const title = d.title[language] || d.title.en;
    const summary = d.summary[language] || d.summary.en;
    const symptoms = d.symptoms[language] || d.symptoms.en;

    if (
      title.toLowerCase().includes(q) ||
      summary.toLowerCase().includes(q) ||
      symptoms.toLowerCase().includes(q) ||
      d.slug.includes(q)
    ) {
      results.push({
        id: d.id,
        type: 'disease',
        slug: d.slug,
        title,
        summary,
        url: `/diseases/${d.slug}`,
        badge: language === 'om' ? 'Dhibee' : language === 'am' ? 'በሽታ' : 'Disease'
      });
    }
  });

  // Search Symptoms
  symptomsData.forEach((s) => {
    const name = s.name[language] || s.name.en;
    const desc = s.description[language] || s.description.en;

    if (name.toLowerCase().includes(q) || desc.toLowerCase().includes(q) || s.slug.includes(q)) {
      results.push({
        id: s.id,
        type: 'symptom',
        slug: s.slug,
        title: name,
        summary: desc,
        url: `/symptoms/${s.slug}`,
        badge: language === 'om' ? 'Mallattoo' : language === 'am' ? 'ምልክት' : 'Symptom'
      });
    }
  });

  // Search Nutrition Topics
  nutritionTopicsData.forEach((n) => {
    const title = n.title[language] || n.title.en;
    const summary = n.summary[language] || n.summary.en;

    if (title.toLowerCase().includes(q) || summary.toLowerCase().includes(q)) {
      results.push({
        id: n.id,
        type: 'nutrition',
        slug: n.slug,
        title,
        summary,
        url: `/nutrition#${n.slug}`,
        badge: language === 'om' ? 'Nyaata' : language === 'am' ? 'ስነ-ምግብ' : 'Nutrition'
      });
    }
  });

  // Search First Aid
  firstAidTopicsData.forEach((f) => {
    const title = f.title[language] || f.title.en;
    const overview = f.overview[language] || f.overview.en;

    if (title.toLowerCase().includes(q) || overview.toLowerCase().includes(q)) {
      results.push({
        id: f.id,
        type: 'first-aid',
        slug: f.slug,
        title,
        summary: overview,
        url: `/first-aid#${f.slug}`,
        badge: language === 'om' ? 'Gargaarsa Jalqabaa' : language === 'am' ? 'የመጀመሪያ እርዳታ' : 'First Aid'
      });
    }
  });

  return results;
}
