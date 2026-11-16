import type {
  AttemptAnswer,
  QuizRunnerQuestion,
  QuizRunnerQuiz,
} from "../_types";

export const mockQuiz: QuizRunnerQuiz = {
  _id: "QZ101",
  courseId: "RS101",
  title: "Quiz 1: Web Development Foundations",
  description:
    "D-owned mock quiz used to develop the student attempt workflow before the shared APIs are available.",
  published: true,
  availableFrom: null,
  availableUntil: null,
  dueAt: null,
  timeLimitMinutes: 20,
  multipleAttempts: true,
  maxAttempts: 2,
  shuffleAnswers: false,
  oneQuestionAtATime: false,
  lockQuestionsAfterAnswering: false,
  accessCodeRequired: false,
  showCorrectAnswers: true,
};

export const mockQuestions: QuizRunnerQuestion[] = [
  {
    _id: "QZ101-Q1",
    quizId: "QZ101",
    type: "MULTIPLE_CHOICE",
    title: "Question 1",
    prompt: "Which library is used to build the current Kambaz user interface?",
    points: 4,
    choices: [
      { _id: "QZ101-Q1-C1", text: "Express" },
      { _id: "QZ101-Q1-C2", text: "React" },
      { _id: "QZ101-Q1-C3", text: "MongoDB" },
    ],
  },
  {
    _id: "QZ101-Q2",
    quizId: "QZ101",
    type: "TRUE_FALSE",
    title: "Question 2",
    prompt: "A submitted quiz attempt must not be editable.",
    points: 2,
  },
  {
    _id: "QZ101-Q3",
    quizId: "QZ101",
    type: "FILL_IN_BLANK",
    title: "Question 3",
    prompt: "Fill in the blank: Kambaz is a learning management _____.",
    points: 4,
  },
];

// Mock-only answer data. The production student payload must never include this.
// C's server-side grading service will replace this map during integration.
export const mockAnswerKey: Record<string, AttemptAnswer> = {
  "QZ101-Q1": {
    questionId: "QZ101-Q1",
    selectedChoiceId: "QZ101-Q1-C2",
  },
  "QZ101-Q2": {
    questionId: "QZ101-Q2",
    booleanAnswer: true,
  },
  "QZ101-Q3": {
    questionId: "QZ101-Q3",
    textAnswer: "system",
  },
};
