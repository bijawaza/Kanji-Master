import type { LearningData } from "./KanjiMasterApp";
import KanjiMasterApp from "./KanjiMasterApp";
import kanjiData from "../data/japanese_kanji_numbers_n5.json";

const data = kanjiData as LearningData;

export default function Page() {
  return (
    <KanjiMasterApp
      items={data.items || []}
      supplementaryLessons={data.supplementary_lessons || []}
    />
  );
}
