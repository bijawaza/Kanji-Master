"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import numbersThumbnail from "../data/thumbnail/数字.png";
import calendarThumbnail from "../data/thumbnail/カレンダー.png";
import peopleThumbnail from "../data/thumbnail/人.png";
import natureThumbnail from "../data/thumbnail/自然.png";
import placesThumbnail from "../data/thumbnail/ばしょ.png";
import schoolThumbnail from "../data/thumbnail/学校.png";
import familyThumbnail from "../data/thumbnail/家族.png";
import verbsThumbnail from "../data/thumbnail/動詞.png";
import foodThumbnail from "../data/thumbnail/たべもの.png";
import townThumbnail from "../data/thumbnail/町.png";
import timeThumbnail from "../data/thumbnail/時間.png";
import adjectivesThumbnail from "../data/thumbnail/形容詞.png";
import workThumbnail from "../data/thumbnail/仕事.png";
import healthThumbnail from "../data/thumbnail/健康.png";
import societyThumbnail from "../data/thumbnail/社会.png";
import lifeThumbnail from "../data/thumbnail/くらし.png";
import abstractThumbnail from "../data/thumbnail/ちゅうしょう.png";

export type KanjiExample = {
  sentence: string;
  meaning_vi?: string;
  vocabulary?: string[];
};

export type ExerciseOption = {
  id?: string;
  text: string;
};

export type ExerciseQuestion = {
  id?: string | number;
  question: string;
  options?: ExerciseOption[];
  answer?: string;
};

export type Exercise = {
  id?: string | number;
  instruction?: string;
  questions?: ExerciseQuestion[];
};

export type KanjiItem = {
  kanji: string;
  han_viet?: string;
  kun_reading?: string[];
  on_reading?: string[];
  topic?: string;
  jlpt?: string;
  jlpt_level?: string;
  level?: string;
  examples?: KanjiExample[];
  exercises?: Exercise[];
};

export type SupplementarySectionItem = {
  text: string;
  reading?: string[];
  note_vi?: string;
};

export type CalendarMonthLabel = {
  month: number;
  text: string;
  reading: string;
  special?: boolean;
};

export type CalendarDayReading = {
  day: number;
  text: string;
  reading: string;
  special?: boolean;
  meaning_vi?: string;
};

export type CalendarDateExample = {
  id: string;
  iso_date?: string;
  year?: number;
  month: number;
  day: number;
  text: string;
  reading: string;
  meaning_vi?: string;
};

export type CalendarContent = {
  locale?: string;
  week_start?: string;
  month_labels?: CalendarMonthLabel[];
  day_readings?: CalendarDayReading[];
  date_examples?: CalendarDateExample[];
};

export type SupplementarySection = {
  id: string;
  type?: string;
  content_kind?: string;
  title: string;
  description?: string;
  items?: SupplementarySectionItem[];
  calendar?: CalendarContent;
  examples?: KanjiExample[];
  exercises?: Exercise[];
};

export type SupplementaryTab = {
  id: string;
  title: string;
  kind: "section" | "quiz";
  section_id?: string;
  description?: string;
};

export type SupplementaryLesson = {
  id: string;
  type?: string;
  topic?: string;
  title: string;
  description?: string;
  sections?: SupplementarySection[];
  tabs?: SupplementaryTab[];
  examples?: KanjiExample[];
  exercises?: Exercise[];
};

export type LearningData = {
  items?: KanjiItem[];
  supplementary_lessons?: SupplementaryLesson[];
  level?: string;
};

type PracticeQuestion = {
  kanji: string;
  prompt: string;
  wordText: string;
  wordHtml: string;
  answers: string[];
  correct: string;
  answerDisplay: string;
  reading: string;
  meaning: string;
};

type ActivePage =
  | "dashboard"
  | "topic"
  | "detail"
  | "quiz";

type TopicTab = string;

type AppHistoryState = {
  appKey: "kanji-master";
  historyIndex: number;
  page: ActivePage;
  level: LevelKey;
  topicKey: string;
  topicTab: TopicTab;
  kanji: string;
};

type PracticeMode = "sequential" | "shuffle";
type PracticeSource = "kanji" | "supplementary";

type TopicMeta = {
  icon: string;
  title: string;
  description: string;
  thumbnail?: StaticImageData;
};

type TopicGroup = TopicMeta & {
  key: string;
  items: KanjiItem[];
};

type LevelKey = "N5" | "N4" | "N3" | "N2" | "N1";

type LevelMeta = {
  key: LevelKey;
  description: string;
};

const JLPT_LEVELS: LevelMeta[] = [
  { key: "N5", description: "Nhập môn, kanji cơ bản" },
  { key: "N4", description: "Nền tảng mở rộng" },
  { key: "N3", description: "Trung cấp" },
  { key: "N2", description: "Trung cao cấp" },
  { key: "N1", description: "Nâng cao" },
];

const TOPIC_META: Record<string, TopicMeta> = {
  "すうじ": {
    icon: "123",
    title: "すうじ",
    description: "Số và cách đếm",
    thumbnail: numbersThumbnail,
  },
  "人（ひと）": {
    icon: "HITO",
    title: "人",
    description: "Người, quốc tịch và cách đếm người",
    thumbnail: peopleThumbnail,
  },
  "カレンダー": {
    icon: "CAL",
    title: "カレンダー",
    description: "Tháng, ngày và cách đọc lịch",
    thumbnail: calendarThumbnail,
  },
  "しぜん": {
    icon: "NAT",
    title: "しぜん",
    description: "Thiên nhiên và cảnh vật cơ bản",
    thumbnail: natureThumbnail,
  },
  "ばしょ": {
    icon: "BASHO",
    title: "ばしょ",
    description: "Địa điểm, vị trí và nơi chốn cơ bản",
    thumbnail: placesThumbnail,
  },
  "学校（がっこう）": {
    icon: "GAKKO",
    title: "学校",
    description: "Trường học, lớp học và sinh hoạt học đường",
    thumbnail: schoolThumbnail,
  },
  "かぞく": {
    icon: "KAZOKU",
    title: "家族",
    description: "Gia đình và các thành viên trong nhà",
    thumbnail: familyThumbnail,
  },
  "どうし": {
    icon: "DOSHI",
    title: "動詞",
    description: "Động từ cơ bản và cách dùng thường gặp",
    thumbnail: verbsThumbnail,
  },
  "たべもの": {
    icon: "TABEMONO",
    title: "食べもの",
    description: "Đồ ăn, nguyên liệu và món ăn cơ bản",
    thumbnail: foodThumbnail,
  },
  "町": {
    icon: "MACHI",
    title: "町",
    description: "Phố xá, phương hướng và địa điểm trong thị trấn",
    thumbnail: townThumbnail,
  },
  "時間": {
    icon: "JIKAN",
    title: "時間",
    description: "Thời gian, giờ giấc và cách nói mốc thời gian cơ bản",
    thumbnail: timeThumbnail,
  },
  "けいようし": {
    icon: "KEIYOSHI",
    title: "形容詞",
    description: "Tính từ cơ bản, mô tả trạng thái, số lượng và tính chất",
    thumbnail: adjectivesThumbnail,
  },
  "仕事": {
    icon: "WORK",
    title: "仕事",
    description: "Công việc, sản xuất và hoạt động nghề nghiệp",
    thumbnail: workThumbnail,
  },
  "健康": {
    icon: "KENKO",
    title: "健康",
    description: "Sức khỏe, y học và cơ thể",
    thumbnail: healthThumbnail,
  },
  "社会": {
    icon: "SHAKAI",
    title: "社会",
    description: "Xã hội, chính trị, kinh tế và tiền tệ",
    thumbnail: societyThumbnail,
  },
  "くらし": {
    icon: "LIFE",
    title: "くらし",
    description: "Đồ vật, nhà cửa và sinh hoạt hằng ngày",
    thumbnail: lifeThumbnail,
  },
  "抽象": {
    icon: "CHUSHO",
    title: "抽象",
    description: "Khái niệm, trạng thái và ý nghĩa trừu tượng",
    thumbnail: abstractThumbnail,
  },
};

function getTopicMeta(topic: string): TopicMeta {
  return (
    TOPIC_META[topic] || {
      icon: "📘",
      title: topic,
      description: "Chủ đề đang có dữ liệu.",
    }
  );
}

function groupItemsByTopic(levelItems: KanjiItem[]): TopicGroup[] {
  return levelItems.reduce<TopicGroup[]>((groups, item) => {
    const topic = String(item.topic || "").trim();
    if (!topic) return groups;

    const existing = groups.find((group) => group.key === topic);
    if (existing) {
      existing.items.push(item);
      return groups;
    }

    groups.push({
      key: topic,
      items: [item],
      ...getTopicMeta(topic),
    });
    return groups;
  }, []);
}

function getItemLevel(item: KanjiItem): LevelKey {
  const raw = String(item.jlpt || item.jlpt_level || item.level || "N5")
    .trim()
    .toUpperCase();

  return JLPT_LEVELS.find((level) => level.key === raw)?.key || "N5";
}

function getCalendarReferenceYear(
  dateExamples: CalendarDateExample[],
  month: number | null,
): number {
  return (
    dateExamples.find((example) => example.month === month && example.year)?.year ||
    dateExamples.find((example) => example.year)?.year ||
    new Date().getFullYear()
  );
}

function getDaysInMonth(year: number, month: number): number {
  if (!month || month < 1 || month > 12) return 31;
  return new Date(year, month, 0).getDate();
}

function escapeHtml(text: string): string {
  return String(text ?? "").replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );
}

function hasKanji(text: string): boolean {
  return /[一-龯々〆ヵヶ]/.test(String(text ?? ""));
}

function formatFurigana(text: string, show = false): string {
  const cls = show ? "kanji-word show-furigana" : "kanji-word";
  return escapeHtml(text).replace(
    /([一-龯々〆ヵヶ][一-龯々〆ヵヶぁ-んァ-ンー]*)（([^）]+)）/g,
    `<ruby class="${cls}">$1<rt>$2</rt></ruby>`,
  );
}

function renderWordWithFallback(text: string, reading = ""): string {
  const raw = String(text ?? "");
  if (/（[^）]+）/.test(raw)) return formatFurigana(raw, true);

  const cleanReading = String(reading ?? "").trim();
  if (
    hasKanji(raw) &&
    cleanReading &&
    !/\s/.test(raw) &&
    !/[。！？]/.test(raw)
  ) {
    return `<ruby class="kanji-word show-furigana">${escapeHtml(raw)}<rt>${escapeHtml(cleanReading)}</rt></ruby>`;
  }

  return formatFurigana(raw, true);
}

function readings(item: KanjiItem): string {
  return [...(item.on_reading || []), ...(item.kun_reading || [])]
    .filter(Boolean)
    .join("・") || "ー";
}

function normalizeAnswerLabel(answer: string): string {
  return String(answer || "").trim().replace(/^[A-Ca-c]\.\s*/, "");
}

function shuffle<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

function parseExerciseQuestion(
  item: KanjiItem,
  exercise: Exercise,
  question: ExerciseQuestion,
): PracticeQuestion {
  const instruction = String(exercise.instruction || "");
  const isReadingQuestion = /Chọn cách đọc đúng/i.test(instruction);
  const rawQuestion = String(question.question || "");
  let answers = (question.options || []).map((o) => o.text).filter(Boolean);
  let word = rawQuestion;

  const inline = rawQuestion.match(
    /^(.*?)\s+a\.\s+(.+?)\s+b\.\s+(.+?)\s+c\.\s+(.+)$/i,
  );

  if (inline) {
    word = inline[1];
    answers = [inline[2], inline[3], inline[4]];
  } else if (rawQuestion.trim().toUpperCase() === "A.") {
    word = `Chọn câu đúng với ${item.kanji}`;
  }

  const answerKey = String(question.answer || "").trim().match(/^([A-Ca-c])/);
  let correct = normalizeAnswerLabel(question.answer || "");

  if (answerKey && answers.length) {
    const found = answers.find(
      (_answer, idx) => String.fromCharCode(97 + idx) === answerKey[1].toLowerCase(),
    );
    if (found) correct = found;
  }

  const answerDisplay = inline ? `${word}（${correct}）` : correct;
  const wordHtml = isReadingQuestion ? escapeHtml(word) : renderWordWithFallback(word, correct);

  return {
    kanji: item.kanji,
    prompt: instruction || "Chọn đáp án đúng.",
    wordText: word,
    wordHtml,
    answers,
    correct,
    answerDisplay,
    reading: readings(item),
    meaning: item.han_viet || item.kanji,
  };
}

function buildPracticeQuestions(items: KanjiItem[]): PracticeQuestion[] {
  return items
    .flatMap((item) =>
      (item.exercises || []).flatMap((exercise) =>
        (exercise.questions || []).map((question) =>
          parseExerciseQuestion(item, exercise, question),
        ),
      ),
    )
    .filter((q) => q.answers.length && q.correct);
}

function buildSupplementaryPracticeQuestions(
  section: SupplementarySection | null,
  fallbackLabel: string,
): PracticeQuestion[] {
  if (!section) return [];

  const pseudoItem: KanjiItem = {
    kanji: fallbackLabel || section.title || "補助",
    han_viet: section.title || fallbackLabel || "Bài bổ sung",
  };

  return (section.exercises || [])
    .flatMap((exercise) =>
      (exercise.questions || []).map((question) =>
        parseExerciseQuestion(pseudoItem, exercise, question),
      ),
    )
    .filter((q) => q.answers.length && q.correct);
}

function buildSupplementaryLessonPracticeQuestions(
  lesson: SupplementaryLesson | null,
  fallbackLabel: string,
): PracticeQuestion[] {
  if (!lesson) return [];

  return (lesson.sections || []).flatMap((section) =>
    buildSupplementaryPracticeQuestions(section, fallbackLabel),
  );
}

function getDefaultQuestionPool(
  practiceQuestions: PracticeQuestion[],
  practiceScopeKanji: KanjiItem | null,
): PracticeQuestion[] {
  if (practiceScopeKanji) {
    const filtered = practiceQuestions.filter(
      (q) => q.kanji === practiceScopeKanji.kanji,
    );
    if (filtered.length) return filtered;
  }
  return practiceQuestions;
}

function makeInitialQuestion(
  practiceQuestions: PracticeQuestion[],
  practiceScopeKanji: KanjiItem | null,
  practiceMode: PracticeMode,
): PracticeQuestion | null {
  const pool = getDefaultQuestionPool(practiceQuestions, practiceScopeKanji);
  if (!pool.length) return null;

  if (practiceScopeKanji) {
    const sequence = practiceMode === "shuffle" ? shuffle(pool) : [...pool];
    return sequence[0] || null;
  }

  return pool[Math.floor(Math.random() * pool.length)] || null;
}

function KanjiStrokeAnimator({ kanji }: { kanji: string }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const strokePalette = ["#e76f51", "#f4a261", "#e9c46a", "#2a9d8f", "#4d96ff", "#7b6dff", "#d66efd"];

  useEffect(() => {
    let cancelled = false;

    async function loadSvg() {
      if (!kanji) {
        setSvgMarkup("");
        setStatus("idle");
        return;
      }

      setStatus("loading");

      try {
        const res = await fetch(`/api/kanjivg/${encodeURIComponent(kanji)}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const text = await res.text();
        if (cancelled) return;
        setSvgMarkup(text);
        setStatus("ready");
      } catch {
        if (cancelled) return;
        setSvgMarkup("");
        setStatus("error");
      }
    }

    void loadSvg();

    return () => {
      cancelled = true;
    };
  }, [kanji]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || !svgMarkup || status !== "ready") return;

    const svg = host.querySelector("svg");
    if (!svg) return;

    svg.setAttribute("class", "stroke-svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");

    const shapes = Array.from(
      svg.querySelectorAll('g[id^="kvg:StrokePaths"] path, g[id^="kvg:StrokePaths"] line, g[id^="kvg:StrokePaths"] polyline, g[id^="kvg:StrokePaths"] polygon, g[id^="kvg:StrokePaths"] rect, g[id^="kvg:StrokePaths"] circle, g[id^="kvg:StrokePaths"] ellipse'),
    ) as SVGGeometryElement[];

    shapes.forEach((shape, index) => {
      shape.style.fill = "none";
      shape.style.stroke = strokePalette[index % strokePalette.length];
      shape.style.strokeWidth = "2.4";
      shape.style.strokeLinecap = "round";
      shape.style.strokeLinejoin = "round";
      shape.style.opacity = "1";
    });

    const strokeNumbers = Array.from(
      svg.querySelectorAll('g[id^="kvg:StrokeNumbers"] text'),
    ) as SVGTextElement[];

    strokeNumbers.forEach((text, index) => {
      text.style.fill = strokePalette[index % strokePalette.length];
      text.style.fontSize = "8px";
      text.style.fontWeight = "800";
      text.style.paintOrder = "stroke";
      text.style.stroke = "rgba(255,255,255,.88)";
      text.style.strokeWidth = "1.6px";
      text.style.strokeLinejoin = "round";
      text.setAttribute("dx", "-2");
      text.setAttribute("dy", "-2");
    });
  }, [svgMarkup, status]);

  return (
    <div className="stroke-shell">
      <div className="stroke-toolbar">
        <div className="stroke-title">Cách viết</div>
      </div>
      <div className="stroke-stage">
        <div
          ref={hostRef}
          className="stroke-host"
          dangerouslySetInnerHTML={svgMarkup ? { __html: svgMarkup } : undefined}
        />
        {status === "loading" ? <div className="stroke-state">Đang tải KanjiVG...</div> : null}
        {status === "error" ? <div className="stroke-state">Không tải được nét viết.</div> : null}
        {status === "idle" ? <div className="stroke-state">Chọn một kanji để xem cách viết.</div> : null}
      </div>
    </div>
  );
}

type KanjiMasterAppProps = {
  items: KanjiItem[];
  supplementaryLessons?: SupplementaryLesson[];
};

type LessonEntry = {
  id: string;
  topic: string;
  title: string;
  description?: string;
  section: SupplementarySection;
  examples: KanjiExample[];
  exercises: Exercise[];
};

function CalendarLesson({
  section,
  selectedMonth,
  selectedDay,
  onSelectMonth,
  onSelectDay,
}: {
  section: SupplementarySection;
  selectedMonth: number | null;
  selectedDay: number | null;
  onSelectMonth: (month: number) => void;
  onSelectDay: (day: number) => void;
}) {
  const calendar = section.calendar;
  const months = calendar?.month_labels || [];
  const days = calendar?.day_readings || [];
  const dateExamples = calendar?.date_examples || [];
  const activeMonth = months.find((item) => item.month === selectedMonth) || months[0] || null;
  const referenceYear = getCalendarReferenceYear(dateExamples, activeMonth?.month || null);
  const daysInActiveMonth = activeMonth
    ? getDaysInMonth(referenceYear, activeMonth.month)
    : 31;
  const visibleDays = days.filter((day) => day.day <= daysInActiveMonth);
  const firstWeekday = activeMonth
    ? new Date(referenceYear, activeMonth.month - 1, 1).getDay()
    : 0;
  const calendarCells = [
    ...Array.from({ length: firstWeekday }, (_, index) => ({
      id: `empty-${index}`,
      empty: true as const,
    })),
    ...visibleDays.map((day) => ({
      id: `day-${day.day}`,
      empty: false as const,
      day,
    })),
  ];

  return (
    <div className="lesson-calendar card">
      <div className="lesson-calendar-head">
        <div>
          <h3>{section.title}</h3>
          {section.description ? <p>{section.description}</p> : null}
        </div>
      </div>

      <div className="calendar-layout">
        <div className="calendar-panel">
          <div className="calendar-label">Tháng</div>
          <div className="calendar-month-grid">
            {months.map((month) => (
              <button
                key={month.month}
                type="button"
                className={`calendar-chip ${selectedMonth === month.month ? "active" : ""} ${
                  month.special ? "special" : ""
                }`}
                onClick={() => onSelectMonth(month.month)}
              >
                <span>{month.text}</span>
                <small>{month.reading}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="calendar-panel">
          <div className="calendar-month-banner">
            <div className="calendar-month-banner-main">{activeMonth?.text || "一月"}</div>
            <div className="calendar-month-banner-reading">{activeMonth?.reading || "いちがつ"}</div>
          </div>
          <div className="calendar-weekdays">
            {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((label) => (
              <div key={label} className="calendar-weekday">
                {label}
              </div>
            ))}
          </div>
          <div className="calendar-day-grid">
            {calendarCells.map((cell) =>
              cell.empty ? (
                <div key={cell.id} className="calendar-day empty" aria-hidden="true" />
              ) : (
                <button
                  key={cell.id}
                  type="button"
                  className={`calendar-day ${selectedDay === cell.day.day ? "active" : ""} ${
                    cell.day.special ? "special" : ""
                  }`}
                  onClick={() => onSelectDay(cell.day.day)}
                >
                  <span className="calendar-day-number">{cell.day.day}</span>
                  <small className="calendar-day-reading">{cell.day.reading}</small>
                </button>
              ),
            )}
          </div>
        </div>
      </div>

    </div>
  );
}

export default function KanjiMasterApp({
  items,
  supplementaryLessons = [],
}: KanjiMasterAppProps) {
  const [selectedLevel, setSelectedLevel] = useState<LevelKey>("N5");

  const levelItems = useMemo(
    () => (items || []).filter((item) => getItemLevel(item) === selectedLevel),
    [items, selectedLevel],
  );

  const topicGroups = useMemo(
    () => groupItemsByTopic(levelItems),
    [levelItems],
  );

  const [selectedTopicKey, setSelectedTopicKey] = useState<string>(
    topicGroups[0]?.key || "",
  );

  const selectedTopic = useMemo(
    () =>
      topicGroups.find((group) => group.key === selectedTopicKey) ||
      topicGroups[0] ||
      null,
    [selectedTopicKey, topicGroups],
  );

  const [activePage, setActivePage] = useState<ActivePage>("dashboard");
  const [topicTab, setTopicTab] = useState<TopicTab>("kanji");

  const topicItems = selectedTopic?.items || [];
  const selectedSupplementaryLesson = useMemo(
    () =>
      supplementaryLessons.find(
        (lesson) => String(lesson.topic || "").trim() === (selectedTopic?.key || ""),
      ) || null,
    [selectedTopic?.key, supplementaryLessons],
  );

  const supplementaryTabs = selectedSupplementaryLesson?.tabs || [];
  const selectedSupplementaryTab =
    supplementaryTabs.find((tab) => tab.id === topicTab) || supplementaryTabs[0] || null;
  const selectedSupplementarySection =
    selectedSupplementaryTab?.kind === "section" && selectedSupplementaryTab.section_id
      ? selectedSupplementaryLesson?.sections?.find(
          (section) => section.id === selectedSupplementaryTab.section_id,
        ) || null
      : null;

  const practiceQuestions = useMemo(
    () => buildPracticeQuestions(topicItems),
    [topicItems],
  );
  const supplementaryPracticeQuestions = useMemo(
    () => {
      const fallbackLabel = selectedTopic?.title || selectedTopic?.key || "";
      if (selectedSupplementaryTab?.kind === "quiz") {
        return [
          ...practiceQuestions,
          ...buildSupplementaryLessonPracticeQuestions(
            selectedSupplementaryLesson,
            fallbackLabel,
          ),
        ];
      }

      return buildSupplementaryPracticeQuestions(
        selectedSupplementarySection,
        fallbackLabel,
      );
    },
    [
      practiceQuestions,
      selectedSupplementaryLesson,
      selectedSupplementarySection,
      selectedSupplementaryTab,
      selectedTopic?.key,
      selectedTopic?.title,
    ],
  );

  const [currentKanji, setCurrentKanji] = useState<KanjiItem | null>(topicItems[0] || null);
  const [practiceScopeKanji, setPracticeScopeKanji] = useState<KanjiItem | null>(null);
  const [practiceSource, setPracticeSource] = useState<PracticeSource>("kanji");
  const [practiceSupplementaryTabId, setPracticeSupplementaryTabId] = useState<string>("");
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("sequential");
  const [practiceSequence, setPracticeSequence] = useState<PracticeQuestion[]>([]);
  const [practicePointer, setPracticePointer] = useState<number>(0);
  const [activePracticeQuestion, setActivePracticeQuestion] = useState<PracticeQuestion | null>(null);
  const [duoAnswered, setDuoAnswered] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [choiceOrder, setChoiceOrder] = useState<string[]>([]);
  const [selectedCalendarMonth, setSelectedCalendarMonth] = useState<number | null>(null);
  const [selectedCalendarDay, setSelectedCalendarDay] = useState<number | null>(null);
  const historyInitialized = useRef(false);

  function buildHistoryState(
    overrides: Partial<Omit<AppHistoryState, "appKey" | "historyIndex">> = {},
  ): AppHistoryState {
    const currentState =
      typeof window !== "undefined" && window.history.state?.appKey === "kanji-master"
        ? (window.history.state as AppHistoryState)
        : null;

    return {
      appKey: "kanji-master",
      historyIndex: currentState?.historyIndex ?? 0,
      page: activePage,
      level: selectedLevel,
      topicKey: selectedTopicKey,
      topicTab,
      kanji: currentKanji?.kanji || "",
      ...overrides,
    };
  }

  function replaceCurrentHistoryState(
    overrides: Partial<Omit<AppHistoryState, "appKey" | "historyIndex">> = {},
  ) {
    if (typeof window === "undefined") return;

    window.history.replaceState(
      buildHistoryState(overrides),
      "",
      window.location.href,
    );
  }

  function pushHistoryState(
    overrides: Partial<Omit<AppHistoryState, "appKey" | "historyIndex">> = {},
  ) {
    if (typeof window === "undefined") return;

    const currentState =
      window.history.state?.appKey === "kanji-master"
        ? (window.history.state as AppHistoryState)
        : null;
    const nextState = {
      ...buildHistoryState(overrides),
      historyIndex: (currentState?.historyIndex ?? 0) + 1,
    };

    window.history.pushState(nextState, "", window.location.href);
  }

  function restoreFromHistoryState(nextState: AppHistoryState) {
    const nextLevel =
      JLPT_LEVELS.find((level) => level.key === nextState.level)?.key || "N5";
    const nextTopicGroups = groupItemsByTopic(
      (items || []).filter((item) => getItemLevel(item) === nextLevel),
    );
    const nextTopic =
      nextTopicGroups.find((group) => group.key === nextState.topicKey) ||
      nextTopicGroups[0] ||
      null;
    const nextKanji =
      nextTopic?.items.find((item) => item.kanji === nextState.kanji) ||
      nextTopic?.items[0] ||
      null;

    setSelectedLevel(nextLevel);
    setSelectedTopicKey(nextTopic?.key || "");
    setCurrentKanji(nextKanji);
    setPracticeScopeKanji(null);
    setPracticeSequence([]);
    setPracticePointer(0);
    setTopicTab(nextState.topicTab || "kanji");
    setActivePage(nextState.page);
  }

  useEffect(() => {
    if (!selectedTopicKey && topicGroups[0]?.key) {
      setSelectedTopicKey(topicGroups[0].key);
    }
  }, [selectedTopicKey, topicGroups]);

  useEffect(() => {
    if (!topicItems.length) {
      setCurrentKanji(null);
      return;
    }

    if (!currentKanji || !topicItems.some((item) => item.kanji === currentKanji.kanji)) {
      setCurrentKanji(topicItems[0]);
    }
  }, [currentKanji, topicItems]);

  useEffect(() => {
    if (
      practiceScopeKanji &&
      !topicItems.some((item) => item.kanji === practiceScopeKanji.kanji)
    ) {
      setPracticeScopeKanji(null);
    }
  }, [practiceScopeKanji, topicItems]);

  const selectedCalendarSection =
    selectedSupplementarySection?.content_kind === "calendar"
      ? selectedSupplementarySection
      : null;

  const supplementaryPracticeExercises =
    selectedSupplementaryLesson?.sections?.flatMap((section) => section.exercises || []) ||
    selectedSupplementaryLesson?.exercises ||
    [];

  function renderExamples(examples: KanjiExample[] | undefined) {
    if (!examples?.length) return null;

    return (
      <div className="examples-section card">
        <div className="section-head" style={{ marginTop: 0 }}>
          <h2>Ví dụ</h2>
          <span>Ôn theo ngữ cảnh</span>
        </div>
        <div className="example-list">
          {examples.map((example, index) => (
            <div key={`${example.sentence}-${index}`} className="example">
              <div
                className="jp"
                dangerouslySetInnerHTML={{
                  __html: formatFurigana(example.sentence),
                }}
              />
              <div className="vi">
                <b>Tiếng Việt:</b> {example.meaning_vi || ""}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  useEffect(() => {
    const months = selectedCalendarSection?.calendar?.month_labels || [];
    const days = selectedCalendarSection?.calendar?.day_readings || [];
    setSelectedCalendarMonth(months[0]?.month || null);
    setSelectedCalendarDay(days[0]?.day || null);
  }, [selectedCalendarSection?.id]);

  useEffect(() => {
    const calendar = selectedCalendarSection?.calendar;
    if (!calendar || !selectedCalendarMonth) return;

    const referenceYear = getCalendarReferenceYear(
      calendar.date_examples || [],
      selectedCalendarMonth,
    );
    const maxDay = getDaysInMonth(referenceYear, selectedCalendarMonth);
    const validDays = (calendar.day_readings || []).filter((day) => day.day <= maxDay);
    const firstValidDay = validDays[0]?.day || null;

    if (selectedCalendarDay === null) {
      if (firstValidDay !== null) setSelectedCalendarDay(firstValidDay);
      return;
    }

    if (selectedCalendarDay > maxDay) {
      setSelectedCalendarDay(maxDay);
    }
  }, [selectedCalendarDay, selectedCalendarMonth, selectedCalendarSection]);

  useEffect(() => {
    let pointerStartX = 0;
    let pointerStartY = 0;

    const findWord = (target: EventTarget | null) => {
      if (!target) return null;

      const element =
        target instanceof HTMLElement
          ? target
          : target instanceof Text
            ? target.parentElement
            : null;

      return element?.closest(".kanji-word") as HTMLElement | null;
    };

    const toggleWord = (target: EventTarget | null) => {
      const word = findWord(target);
      if (!word) return false;

      const selection = window.getSelection?.();
      if (selection && selection.toString().trim()) return false;

      word.classList.toggle("show-furigana");
      return true;
    };

    const onClick = (e: MouseEvent) => {
      if (window.PointerEvent) return;
      toggleWord(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved =
        Math.abs(e.clientX - pointerStartX) > 10 ||
        Math.abs(e.clientY - pointerStartY) > 10;
      if (moved) return;

      toggleWord(e.target);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  useEffect(() => {
    if (historyInitialized.current) return;
    historyInitialized.current = true;

    replaceCurrentHistoryState();

    const onPopState = (event: PopStateEvent) => {
      const nextState = event.state as AppHistoryState | null;
      if (nextState?.appKey !== "kanji-master") return;
      restoreFromHistoryState(nextState);
    };

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activePage]);

  useEffect(() => {
    if (!practiceSequence.length) return;
    const nextQuestion = practiceSequence[practicePointer] || practiceSequence[0] || null;
    if (nextQuestion) {
      setActivePracticeQuestion(nextQuestion);
      setSelectedAnswer(null);
      setDuoAnswered(false);
      setChoiceOrder(shuffle(nextQuestion.answers));
    }
  }, [practicePointer, practiceSequence]);

  useEffect(() => {
    if (activePage !== "quiz") return;
    if (practiceSource === "supplementary") {
      initializePracticeSession(supplementaryPracticeQuestions, practiceMode);
      return;
    }

    const initial = makeInitialQuestion(
      practiceQuestions,
      practiceScopeKanji,
      practiceMode,
    );

    if (!initial) {
      setActivePracticeQuestion(null);
      setChoiceOrder([]);
      setSelectedAnswer(null);
      setDuoAnswered(false);
      return;
    }

    setActivePracticeQuestion(initial);
    setSelectedAnswer(null);
    setDuoAnswered(false);
    setChoiceOrder(shuffle(initial.answers));
  }, [
    activePage,
    practiceQuestions,
    practiceScopeKanji,
    practiceMode,
    practiceSource,
    supplementaryPracticeQuestions,
  ]);

  useEffect(() => {
    if (activePage !== "topic" || selectedSupplementaryTab?.kind !== "quiz") return;

    setPracticeSource("supplementary");
    setPracticeSupplementaryTabId(selectedSupplementaryTab.id);
    setPracticeScopeKanji(null);
    setPracticeMode("sequential");
    initializePracticeSession(supplementaryPracticeQuestions, "sequential");
  }, [activePage, selectedSupplementaryTab, supplementaryPracticeQuestions]);

  const countLabel = `${topicItems.length} chữ`;
  const selectedLevelMeta =
    JLPT_LEVELS.find((level) => level.key === selectedLevel) || JLPT_LEVELS[0];

  function chooseLevel(level: LevelKey) {
    if (level === selectedLevel && activePage === "dashboard") return;

    pushHistoryState({
      page: "dashboard",
      level,
      topicKey: "",
      topicTab: "kanji",
      kanji: "",
    });
    setSelectedLevel(level);
    setSelectedTopicKey("");
    setCurrentKanji(null);
    setPracticeScopeKanji(null);
    setPracticeSequence([]);
    setPracticePointer(0);
    setTopicTab("kanji");
    setActivePage("dashboard");
  }

  function openTopic(topicKey: string) {
    const nextTopic =
      topicGroups.find((group) => group.key === topicKey) || topicGroups[0] || null;
    if (!nextTopic) return;

    pushHistoryState({
      page: "topic",
      topicKey: nextTopic.key,
      topicTab: "kanji",
      kanji: nextTopic.items[0]?.kanji || "",
    });
    setSelectedTopicKey(nextTopic.key);
    setCurrentKanji(nextTopic.items[0] || null);
    setPracticeScopeKanji(null);
    setPracticeSequence([]);
    setPracticePointer(0);
    setTopicTab("kanji");
    setActivePage("topic");
  }

  function openPage(
    id: ActivePage,
    historyAction: "push" | "replace" | "none" = "push",
    overrides: Partial<Omit<AppHistoryState, "appKey" | "historyIndex">> = {},
  ) {
    const nextKanji = id === "detail" && !currentKanji ? topicItems[0] || null : currentKanji;

    if (historyAction === "push") {
      pushHistoryState({
        page: id,
        kanji: nextKanji?.kanji || "",
        ...overrides,
      });
    } else if (historyAction === "replace") {
      replaceCurrentHistoryState({
        page: id,
        kanji: nextKanji?.kanji || "",
        ...overrides,
      });
    }

    if (id === "detail" && !currentKanji && nextKanji) {
      setCurrentKanji(nextKanji);
    }

    setActivePage(id);
  }

  function goBack(fallbackPage: ActivePage) {
    openPage(fallbackPage, "replace", {
      page: fallbackPage,
      topicTab: fallbackPage === "dashboard" ? "kanji" : topicTab,
      kanji: currentKanji?.kanji || topicItems[0]?.kanji || "",
    });

    if (fallbackPage === "dashboard") {
      setTopicTab("kanji");
    }
  }

  function selectKanji(index: number) {
    const item = topicItems[index] || topicItems[0];
    if (!item) return;
    pushHistoryState({
      page: "detail",
      kanji: item.kanji,
    });
    setCurrentKanji(item);
    openPage("detail", "none");
  }

  function switchTopicTab(tab: TopicTab) {
    pushHistoryState({
      page: "topic",
      topicTab: tab,
    });
    setTopicTab(tab);
  }

  function renderSupplementaryTabContent() {
    if (!selectedSupplementaryLesson || !selectedSupplementaryTab) return null;

    if (selectedSupplementaryTab.kind === "quiz") {
      return (
        <>
          {renderQuizHeader(false)}
          {renderQuizInterface()}
        </>
      );
    }

    if (selectedSupplementarySection?.content_kind === "calendar") {
      return (
        <>
          <CalendarLesson
            section={selectedSupplementarySection}
            selectedMonth={selectedCalendarMonth}
            selectedDay={selectedCalendarDay}
            onSelectMonth={setSelectedCalendarMonth}
            onSelectDay={setSelectedCalendarDay}
          />
          <div className="panel quiz">
            <div className="question" style={{ fontSize: 20 }}>
              Bấm luyện tập để bắt đầu làm từng câu.
            </div>
            <div className="actionbar">
              <button className="btn primary" onClick={() => startSupplementaryPractice("sequential")}>
                Luyện tập
              </button>
            </div>
          </div>
          {renderExamples(selectedSupplementarySection?.examples)}
        </>
      );
    }

    function practiceCta() {
      return (
      <div className="actionbar" style={{ marginTop: 16 }}>
        <button className="btn primary" onClick={() => startSupplementaryPractice("sequential")}>
          Luyện tập
        </button>
      </div>
      );
    }

    if (selectedSupplementaryTab.id === "numbers") {
      return (
        <>
          <div className="panel lesson-panel">
            <div className="section-head" style={{ marginTop: 0 }}>
              <h2>{selectedSupplementarySection?.title || selectedSupplementaryTab.title}</h2>
              {selectedSupplementarySection?.description ? (
                <span>{selectedSupplementarySection.description}</span>
              ) : null}
            </div>
            <div className="lesson-item-list">
              {(selectedSupplementarySection?.items || []).map((item, index) => (
                <div
                  key={`${selectedSupplementarySection?.id || selectedSupplementaryTab.id}-${index}`}
                  className="lesson-item"
                >
                  <div className="lesson-item-main">
                    <div className="lesson-item-text">{item.text}</div>
                    {item.reading?.length ? (
                      <div className="lesson-item-reading">{item.reading.join("・")}</div>
                    ) : null}
                  </div>
                  {item.note_vi ? <div className="lesson-item-note">{item.note_vi}</div> : null}
                </div>
              ))}
            </div>
            {practiceCta()}
          </div>

          <div className="examples-section card">
            <div className="section-head" style={{ marginTop: 0 }}>
              <h2>Ví dụ</h2>
              <span>Ôn theo ngữ cảnh</span>
            </div>
            <div className="example-list">
              {(selectedSupplementarySection?.examples || []).map((example, index) => (
                <div key={`${example.sentence}-${index}`} className="example">
                  <div
                    className="jp"
                    dangerouslySetInnerHTML={{
                      __html: formatFurigana(example.sentence),
                    }}
                  />
                  <div className="vi">
                    <b>Tiếng Việt:</b> {example.meaning_vi || ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <div className="panel lesson-panel">
          <div className="section-head" style={{ marginTop: 0 }}>
            <h2>{selectedSupplementarySection?.title || selectedSupplementaryTab.title}</h2>
            {selectedSupplementarySection?.description ? (
              <span>{selectedSupplementarySection.description}</span>
            ) : null}
          </div>
          <div className="lesson-item-list">
            {(selectedSupplementarySection?.items || []).map((item, index) => (
              <div
                key={`${selectedSupplementarySection?.id || selectedSupplementaryTab.id}-${index}`}
                className="lesson-item"
              >
                <div className="lesson-item-main">
                  <div className="lesson-item-text">{item.text}</div>
                  {item.reading?.length ? (
                    <div className="lesson-item-reading">{item.reading.join("・")}</div>
                  ) : null}
                </div>
                {item.note_vi ? <div className="lesson-item-note">{item.note_vi}</div> : null}
              </div>
            ))}
          </div>
        </div>
        {renderExamples(selectedSupplementarySection?.examples)}
        {practiceCta()}
      </>
    );
  }

  function preparePracticeSequence(
    nextScope = practiceScopeKanji,
    nextMode = practiceMode,
  ): PracticeQuestion[] {
    const pool = getDefaultQuestionPool(practiceQuestions, nextScope);
    const sequence = nextScope ? (nextMode === "shuffle" ? shuffle(pool) : [...pool]) : [];
    setPracticeSequence(sequence);
    setPracticePointer(0);
    return sequence;
  }

  function renderPracticeQuestion(question: PracticeQuestion) {
    setActivePracticeQuestion(question);
    setDuoAnswered(false);
    setSelectedAnswer(null);
    setChoiceOrder(shuffle(question.answers));
  }

  function initializePracticeSession(
    pool: PracticeQuestion[],
    mode: PracticeMode,
  ) {
    if (!pool.length) {
      setPracticeSequence([]);
      setPracticePointer(0);
      setActivePracticeQuestion(null);
      setChoiceOrder([]);
      setSelectedAnswer(null);
      setDuoAnswered(false);
      return;
    }

    const sequence = mode === "shuffle" ? shuffle(pool) : [...pool];
    setPracticeSequence(sequence);
    setPracticePointer(0);
    renderPracticeQuestion(sequence[0] || pool[0]);
  }

  function loadRandomQuiz(
    nextScope = practiceScopeKanji,
    nextMode = practiceMode,
  ) {
    const pool = getDefaultQuestionPool(practiceQuestions, nextScope);

    if (!pool.length) {
      setActivePracticeQuestion(null);
      setChoiceOrder([]);
      setSelectedAnswer(null);
      setDuoAnswered(false);
      return;
    }

    if (nextScope) {
      const sequence = preparePracticeSequence(nextScope, nextMode);
      renderPracticeQuestion(sequence[0] || pool[0]);
      return;
    }

    renderPracticeQuestion(pool[Math.floor(Math.random() * pool.length)]);
  }

  function startRandomPractice() {
    setPracticeSource("kanji");
    setPracticeScopeKanji(null);
    setPracticeSupplementaryTabId("");
    setPracticeMode("sequential");
    setPracticeSequence([]);
    setPracticePointer(0);
    openPage("quiz");
  }

  function startKanjiPractice() {
    setPracticeSource("kanji");
    setPracticeSupplementaryTabId("");
    setPracticeScopeKanji(currentKanji || topicItems[0] || null);
    setPracticeMode("sequential");
    setPracticeSequence([]);
    setPracticePointer(0);
    initializePracticeSession(
      getDefaultQuestionPool(practiceQuestions, currentKanji || topicItems[0] || null),
      "sequential",
    );
    openPage("quiz");
  }

  function startSupplementaryPractice(mode: PracticeMode) {
    setPracticeSource("supplementary");
    setPracticeSupplementaryTabId(
      selectedSupplementaryTab?.id || selectedSupplementarySection?.id || "",
    );
    setPracticeScopeKanji(null);
    setPracticeMode(mode);
    openPage("quiz");
    initializePracticeSession(
      supplementaryPracticeQuestions,
      mode,
    );
  }

  function onSetPracticeMode(mode: PracticeMode) {
    if (mode !== practiceMode) setPracticeMode(mode);
    if (practiceSource === "supplementary") {
      initializePracticeSession(supplementaryPracticeQuestions, mode);
      return;
    }

    setPracticeSequence([]);
    setPracticePointer(0);
  }

  function chooseDuo(answer: string) {
    if (duoAnswered || !activePracticeQuestion) return;

    setSelectedAnswer(answer);
    setDuoAnswered(true);
  }

  function nextDuo() {
    if (practiceScopeKanji || practiceSource === "supplementary") {
      const sequence = practiceSequence.length
        ? practiceSequence
        : practiceSource === "supplementary"
          ? (practiceMode === "shuffle"
              ? shuffle(supplementaryPracticeQuestions)
              : [...supplementaryPracticeQuestions])
          : preparePracticeSequence();

      if (!sequence.length) return;

      const nextPointer = (practicePointer + 1) % sequence.length;
      setPracticePointer(nextPointer);
      const nextQuestion = sequence[nextPointer] || sequence[0];
      if (nextQuestion) renderPracticeQuestion(nextQuestion);
      return;
    }

    loadRandomQuiz();
  }

  function getFeedback(): { ok: boolean; html: string } | null {
    if (!duoAnswered || !activePracticeQuestion || !selectedAnswer) return null;

    const ok = selectedAnswer === activePracticeQuestion.correct;
    const answer = formatFurigana(
      activePracticeQuestion.answerDisplay || activePracticeQuestion.correct,
      true,
    );

    return {
      ok,
      html: ok
        ? `Chính xác! ${answer}.`
        : `Chưa đúng. Đáp án đúng là ${answer}.`,
    };
  }

  const feedback = getFeedback();

  const showQuizModeControls = Boolean(practiceScopeKanji || practiceSource === "supplementary");

  const currentExamples = currentKanji?.examples || [];

  function renderQuizHeader(showBackButton: boolean) {
    return (
      <div className="back-row detail-header">
        {showBackButton ? (
          <button className="btn" onClick={() => goBack("topic")}>
            ← Quay lại
          </button>
        ) : (
          <div style={{ width: 108 }} aria-hidden="true" />
        )}
        <h1 className="title detail-title">Bài luyện tập</h1>
      </div>
    );
  }

  function renderQuizInterface() {
    return (
      <>
        {showQuizModeControls ? (
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            <button
              className={`btn ${practiceMode === "sequential" ? "primary" : ""}`}
              id="modeSequential"
              onClick={() => onSetPracticeMode("sequential")}
            >
              Lần lượt
            </button>
            <button
              className={`btn ${practiceMode === "shuffle" ? "primary" : ""}`}
              id="modeShuffle"
              onClick={() => onSetPracticeMode("shuffle")}
            >
              Ngẫu nhiên
            </button>
          </div>
        ) : null}

        <div className="duo-shell">
          <div className="duo-card">
            <div
              className="duo-word"
              dangerouslySetInnerHTML={{
                __html: activePracticeQuestion?.wordHtml || "",
              }}
            />
            <div className="duo-list">
              {choiceOrder.map((answer) => {
                const isSelected = selectedAnswer === answer;
                const isCorrect = duoAnswered && answer === activePracticeQuestion?.correct;
                const isWrong =
                  duoAnswered && isSelected && answer !== activePracticeQuestion?.correct;

                return (
                  <button
                    key={answer}
                    className={`duo-choice ${isSelected ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "wrong" : ""}`}
                    onClick={() => chooseDuo(answer)}
                    dangerouslySetInnerHTML={{
                      __html: formatFurigana(answer, true),
                    }}
                    disabled={duoAnswered}
                  />
                );
              })}
            </div>

            {feedback ? (
              <div
                id="duoFeedback"
                className={`duo-feedback ${feedback.ok ? "ok" : "no"}`}
                dangerouslySetInnerHTML={{ __html: feedback.html }}
              />
            ) : (
              <div id="duoFeedback" className="duo-feedback" />
            )}

            <div className="duo-actions">
              <button className="btn primary" id="duoNext" onClick={nextDuo}>
                Câu tiếp theo
              </button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="app">
      <aside className="side">
        <div className="brand">✦ Kanji Master</div>
        <div className="nav">
          <button
            className={activePage === "dashboard" ? "active" : ""}
            data-go="dashboard"
            onClick={() => openPage("dashboard")}
          >
            ⌂ Học tập
          </button>
          <div className="sidebar-levels" aria-label="Chọn cấp độ JLPT">
            {JLPT_LEVELS.map((level) => (
              <button
                key={level.key}
                type="button"
                className={`sidebar-level ${selectedLevel === level.key ? "active" : ""}`}
                onClick={() => chooseLevel(level.key)}
              >
                <span className="sidebar-level-key">{level.key}</span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <main className="main">
        <header>
          <div>
            <div className="brand-mini">✦ Kanji Master</div>
          </div>
        </header>

        <div className="content">
          {activePage === "dashboard" ? (
            <section className="page active">
              <h1 className="title">Học Kanji theo JLPT</h1>
              <p className="sub">
                Chọn cấp độ và học Kanji theo từng chủ đề, bài bổ sung và bài tập.
              </p>

              <div className="mobile-level-picker" aria-label="Chọn cấp độ JLPT">
                {JLPT_LEVELS.map((level) => (
                  <button
                    key={level.key}
                    type="button"
                    className={`mobile-level-chip ${selectedLevel === level.key ? "active" : ""}`}
                    onClick={() => chooseLevel(level.key)}
                  >
                    <span>{level.key}</span>
                  </button>
                ))}
              </div>

              <div className="section-head">
                <h2>{`Chủ đề ${selectedLevel}`}</h2>
                <span>Chọn chủ đề</span>
              </div>
              <div className="topics">
                {topicGroups.length ? (
                  topicGroups.map((topic) => (
                    <div
                      key={topic.key}
                      className="topic"
                      onClick={() => openTopic(topic.key)}
                    >
                      <div className="icon" aria-hidden="true">
                        {topic.thumbnail ? (
                          <Image
                            src={topic.thumbnail}
                            alt=""
                            className="topic-thumbnail"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                            quality={90}
                          />
                        ) : (
                          topic.icon
                        )}
                      </div>
                      <h3>{topic.title}</h3>
                      <p>{topic.description}</p>
                      <div className="topic-meta">
                        <span>{`${topic.items.length} chữ`}</span>
                        <span>Có dữ liệu</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="topic">
                    <div className="icon">∅</div>
                    <h3>{selectedLevel}</h3>
                    <p>Chưa có chủ đề nào có dữ liệu ở cấp độ này.</p>
                    <div className="topic-meta">
                      <span>0 chữ</span>
                      <span>Chưa có dữ liệu</span>
                    </div>
                  </div>
                )}
              </div>
            </section>
          ) : null}

          {activePage === "topic" ? (
            <section className="page active">
              <div className="back-row detail-header">
                <button className="btn" onClick={() => goBack("dashboard")}>
                  ← Quay lại
                </button>
                <h1 className="title detail-title">{`${selectedLevel} · ${selectedTopic?.title || "Chủ đề"}`}</h1>
              </div>
              <p className="sub page-sub-center">
                {selectedTopic?.description || "Học Kanji theo chủ đề đang có dữ liệu."}
              </p>

              <div className="topic-tabs" role="tablist" aria-label="Nội dung học chủ đề">
                <button
                  className={`topic-tab ${topicTab === "kanji" ? "active" : ""}`}
                  role="tab"
                  aria-selected={topicTab === "kanji"}
                  aria-controls="tab-kanji"
                  onClick={() => switchTopicTab("kanji")}
                >
                  Danh sách Kanji
                </button>
                {supplementaryTabs.map((tab) => (
                  <button
                    key={tab.id}
                    className={`topic-tab ${topicTab === tab.id ? "active" : ""}`}
                    role="tab"
                    aria-selected={topicTab === tab.id}
                    aria-controls={`tab-${tab.id}`}
                    onClick={() => switchTopicTab(tab.id)}
                  >
                    {tab.title}
                  </button>
                ))}
              </div>

              <div
                id="tab-kanji"
                className={`topic-section ${topicTab === "kanji" ? "active" : ""}`}
                role="tabpanel"
              >
                <div className="kanji-list">
                  {topicItems.map((item, index) => (
                    <button
                      key={`${item.kanji}-${index}`}
                      className="kanji-card"
                      type="button"
                      onClick={() => selectKanji(index)}
                    >
                      <span className="k">{item.kanji}</span>
                      <span>{readings(item)}</span>
                    </button>
                  ))}
                </div>
                {practiceQuestions.length ? (
                  <div className="actionbar">
                    <button className="btn primary" onClick={startRandomPractice}>
                      Luyện tập chủ đề này
                    </button>
                  </div>
                ) : null}
              </div>

              {supplementaryTabs.map((tab) => (
                <div
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  className={`topic-section ${topicTab === tab.id ? "active" : ""}`}
                  role="tabpanel"
                >
                  {topicTab === tab.id ? renderSupplementaryTabContent() : null}
                </div>
              ))}
            </section>
          ) : null}

          {activePage === "detail" ? (
            <section className="page active">
              <div className="back-row detail-header">
                <button className="btn" onClick={() => goBack("topic")}>
                  ← Quay lại
                </button>
                <h1 className="title detail-title">Chi tiết Kanji</h1>
              </div>
              <div className="kanji-detail-panel card">
                <div className="kanji-hero">
                  <div className="kanji-hero-top">
                    <div className="kanji-badge">Hán tự</div>
                    <div className="kanji-badges">
                      <span className="tag">{selectedLevelMeta.key}</span>
                      <span className="tag">{selectedTopic?.title || "Chủ đề"}</span>
                    </div>
                  </div>
                  <div className="kanji-hero-main">
                    <div className="kanji-hero-glyph">{currentKanji?.kanji || "日"}</div>
                  </div>
                </div>

                <div className="kanji-detail-content">
                  <div className="meta-inline">
                    <div className="meta-pair">
                      <span className="meta-key">JLPT</span>
                      <span className="meta-value">{selectedLevelMeta.key}</span>
                    </div>
                    <div className="meta-pair">
                      <span className="meta-key">Hán Việt</span>
                      <span className="meta-value">{currentKanji?.han_viet || "ー"}</span>
                    </div>
                  </div>

                  <div className="detail-reading-list">
                    <div className="reading-stack">
                      <div className="reading-section">
                        <div className="info-label">Kunyomi</div>
                        <div className="reading-list">
                          {currentKanji?.kun_reading?.length ? (
                            currentKanji.kun_reading.map((reading) => (
                              <span key={reading} className="reading-pill kunyomi">
                                {reading}
                              </span>
                            ))
                          ) : (
                            <span className="muted-line">ー</span>
                          )}
                        </div>
                      </div>

                      <div className="reading-section">
                        <div className="info-label">Onyomi</div>
                        <div className="reading-list">
                          {currentKanji?.on_reading?.length ? (
                            currentKanji.on_reading.map((reading) => (
                              <span key={reading} className="reading-pill onyomi">
                                {reading}
                              </span>
                            ))
                          ) : (
                            <span className="muted-line">ー</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="reading-section stroke-reading-section">
                      <KanjiStrokeAnimator kanji={currentKanji?.kanji || ""} />
                    </div>
                  </div>

                </div>
              </div>

              <div className="actionbar">
                <button className="btn primary" onClick={startKanjiPractice}>
                  Luyện tập Kanji này
                </button>
              </div>

              <div className="examples-section card">
                <div className="section-head" style={{ marginTop: 0 }}>
                  <h2>Ví dụ</h2>
                  <span>Học theo ngữ cảnh</span>
                </div>
                <div className="example-list">
                  {currentExamples.map((example, index) => (
                    <div key={`${example.sentence}-${index}`} className="example">
                      <div className="example-head">
                        <div
                          className="jp"
                          dangerouslySetInnerHTML={{
                            __html: formatFurigana(example.sentence),
                          }}
                        />
                      </div>
                      <div className="vi">
                        <b>Tiếng Việt:</b> {example.meaning_vi || ""}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

          {activePage === "quiz" ? (
            <section className="page active">
              {renderQuizHeader(true)}
              {renderQuizInterface()}
            </section>
          ) : null}

        </div>
      </main>

      <nav className="mobile-nav">
        <button
          className={activePage === "dashboard" ? "active" : ""}
          data-go="dashboard"
          onClick={() => openPage("dashboard")}
        >
          ⌂<br />
          <small>Học</small>
        </button>
      </nav>
    </div>
  );
}
