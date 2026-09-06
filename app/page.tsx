import type { LearningData } from "./KanjiMasterApp";
import KanjiMasterApp from "./KanjiMasterApp";
import numbersData from "../data/japanese_kanji_numbers_n5.json";
import calendarData from "../data/japanese_kanji_calendar_n5.json";
import peopleData from "../data/japanese_kanji_people_n5.json";
import natureData from "../data/japanese_kanji_nature_n5.json";
import placesData from "../data/japanese_kanji_places_n5.json";
import schoolData from "../data/japanese_kanji_school_n5.json";
import familyData from "../data/japanese_kanji_family_n5.json";
import verbsData from "../data/japanese_kanji_verbs_n5.json";
import foodData from "../data/japanese_kanji_food_n5.json";
import townData from "../data/japanese_kanji_town_n5.json";
import timeData from "../data/japanese_kanji_time_n5.json";
import adjectivesData from "../data/japanese_kanji_adjectives_n5.json";
import pdfKanjiData from "../data/japanese_kanji_pdf_n4.json";

const baseData = numbersData as LearningData;
const extraCalendarData = calendarData as LearningData;
const extraPeopleData = peopleData as LearningData;
const extraNatureData = natureData as LearningData;
const extraPlacesData = placesData as LearningData;
const extraSchoolData = schoolData as LearningData;
const extraFamilyData = familyData as LearningData;
const extraVerbsData = verbsData as LearningData;
const extraFoodData = foodData as LearningData;
const extraTownData = townData as LearningData;
const extraTimeData = timeData as LearningData;
const extraAdjectivesData = adjectivesData as LearningData;
const extraPdfKanjiData = pdfKanjiData as LearningData;
const baseSupplementaryLesson = baseData.supplementary_lessons?.[0];
const numberSection = baseSupplementaryLesson?.sections?.find(
  (section) => section.id === "number_reading",
);
const calendarSection = baseSupplementaryLesson?.sections?.find(
  (section) => section.id === "calendar_reading",
);

const mergedData: LearningData = {
  ...baseData,
  items: [
    ...(baseData.items || []),
    ...((extraCalendarData.items || []).map((item) => ({
      ...item,
      topic: "カレンダー",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraCalendarData.level || "N5",
    })) || []),
    ...((extraPeopleData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "人（ひと）",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraPeopleData.level || "N5",
    })) || []),
    ...((extraNatureData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "しぜん",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraNatureData.level || "N5",
    })) || []),
    ...((extraPlacesData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "ばしょ",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraPlacesData.level || "N5",
    })) || []),
    ...((extraSchoolData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "学校（がっこう）",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraSchoolData.level || "N5",
    })) || []),
    ...((extraFamilyData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "かぞく",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraFamilyData.level || "N5",
    })) || []),
    ...((extraVerbsData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "どうし",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraVerbsData.level || "N5",
    })) || []),
    ...((extraFoodData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "たべもの",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraFoodData.level || "N5",
    })) || []),
    ...((extraTownData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "町",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraTownData.level || "N5",
    })) || []),
    ...((extraTimeData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "時間",
      jlpt: item.jlpt || item.jlpt_level || item.level || extraTimeData.level || "N5",
    })) || []),
    ...((extraAdjectivesData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "けいようし",
      jlpt:
        item.jlpt || item.jlpt_level || item.level || extraAdjectivesData.level || "N5",
    })) || []),
    ...((extraPdfKanjiData.items || []).map((item) => ({
      ...item,
      topic: item.topic || "PDF",
      jlpt:
        item.jlpt || item.jlpt_level || item.level || extraPdfKanjiData.level || "N5",
    })) || []),
  ],
  supplementary_lessons: [
    ...(numberSection
      ? [
          {
            ...(baseSupplementaryLesson || {}),
            id: "number_reading_only",
            topic: "すうじ",
            title: "Cách đọc số",
            description: "Bộ học liệu luyện cách đọc số và các biến âm thường gặp.",
            tabs: [
              {
                id: "numbers",
                title: "Cách đọc số",
                kind: "section" as const,
                section_id: "number_reading",
              },
            ],
            sections: [numberSection],
            examples: numberSection.examples || [],
            exercises: numberSection.exercises || [],
          },
        ]
      : []),
    ...(calendarSection
      ? [
          {
            ...(baseSupplementaryLesson || {}),
            id: "calendar_reading_only",
            topic: "カレンダー",
            title: "Cách đọc ngày tháng",
            description: "Bộ học liệu luyện tháng, ngày, năm và cách đọc theo lịch.",
            tabs: [
              {
                id: "calendar",
                title: "Ngày tháng",
                kind: "section" as const,
                section_id: "calendar_reading",
              },
            ],
            sections: [calendarSection],
            examples: calendarSection.examples || [],
            exercises: [
              ...(baseSupplementaryLesson?.exercises || []),
              ...(calendarSection.exercises || []),
            ],
          },
        ]
      : []),
  ],
};

export default function Page() {
  return (
    <KanjiMasterApp
      items={mergedData.items || []}
      supplementaryLessons={mergedData.supplementary_lessons || []}
    />
  );
}
