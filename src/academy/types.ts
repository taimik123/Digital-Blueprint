export type LessonDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type CalloutTone =
  | 'info'
  | 'tip'
  | 'warning'
  | 'success'
  | 'important';

export type LessonObjective = {
  id: string;
  text: string;
};

export type LessonParagraph = {
  id: string;
  text: string;
};

export type LessonBulletList = {
  id: string;
  title?: string;
  items: string[];
};

export type LessonCallout = {
  id: string;
  tone: CalloutTone;
  title: string;
  text: string;
};

export type LessonExample = {
  id: string;
  label: string;
  prompt: string;
  explanation?: string;
  quality?: 'weak' | 'improved' | 'expert';
};

export type LessonComparison = {
  id: string;
  title: string;
  leftLabel: string;
  leftContent: string;
  rightLabel: string;
  rightContent: string;
  explanation?: string;
};

export type DiagramStep = {
  id: string;
  title: string;
  description?: string;
};

export type LessonDiagram = {
  id: string;
  title: string;
  description?: string;
  steps: DiagramStep[];
};

export type CaseStudyStep = {
  id: string;
  title: string;
  content: string;
};

export type LessonCaseStudy = {
  id: string;
  title: string;
  scenario: string;
  challenge: string;
  solution: string;
  result: string;
  steps?: CaseStudyStep[];
};

export type PracticeExercise = {
  id: string;
  title: string;
  instructions: string;
  startingPrompt?: string;
  hint?: string;
  modelAnswer?: string;
  placeholder?: string;
};

export type QuizOption = {
  id: string;
  text: string;
};

export type QuizQuestion = {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
};

export type DownloadResource = {
  id: string;
  title: string;
  description: string;
  type: 'worksheet' | 'template' | 'checklist' | 'cheat-sheet' | 'guide';
  fileUrl?: string;
};

export type LessonSection =
  | {
      id: string;
      type: 'text';
      eyebrow?: string;
      title: string;
      introduction?: string;
      paragraphs: LessonParagraph[];
    }
  | {
      id: string;
      type: 'bullets';
      eyebrow?: string;
      title: string;
      introduction?: string;
      list: LessonBulletList;
    }
  | {
      id: string;
      type: 'callout';
      callout: LessonCallout;
    }
  | {
      id: string;
      type: 'example';
      eyebrow?: string;
      title: string;
      introduction?: string;
      examples: LessonExample[];
    }
  | {
      id: string;
      type: 'comparison';
      comparison: LessonComparison;
    }
  | {
      id: string;
      type: 'diagram';
      diagram: LessonDiagram;
    }
  | {
      id: string;
      type: 'case-study';
      caseStudy: LessonCaseStudy;
    }
  | {
      id: string;
      type: 'practice';
      eyebrow?: string;
      title: string;
      introduction?: string;
      exercises: PracticeExercise[];
    }
  | {
      id: string;
      type: 'quiz';
      eyebrow?: string;
      title: string;
      introduction?: string;
      questions: QuizQuestion[];
    }
  | {
      id: string;
      type: 'summary';
      title: string;
      points: string[];
    }
  | {
      id: string;
      type: 'downloads';
      title: string;
      resources: DownloadResource[];
    };

export type Lesson = {
  id: string;
  moduleId: string;
  number: number;
  title: string;
  subtitle: string;
  duration: string;
  difficulty: LessonDifficulty;
  xp: number;
  summary: string;
  introduction: string;
  whyItMatters: string;
  objectives: LessonObjective[];
  keyTakeaways: string[];
  proTip: string;
  sections: LessonSection[];
};

export type Module = {
  id: string;
  number: number;
  title: string;
  description: string;
  estimatedDuration?: string;
  learningOutcomes?: string[];
  lessons: Lesson[];
  locked?: boolean;
};

export type Course = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructor?: string;
  level?: LessonDifficulty;
  totalDuration?: string;
  modules: Module[];
};