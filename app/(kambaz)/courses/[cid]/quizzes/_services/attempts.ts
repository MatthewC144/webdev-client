"use client";

import {
  mockAnswerKey,
  mockQuestions,
  mockQuiz,
} from "../_mocks/quizDMockData";
import type {
  AttemptAnswer,
  AttemptService,
  QuizAttempt,
  QuizQuestionResult,
  QuizRunnerQuestion,
  StartAttemptInput,
} from "../_types";

const STORAGE_KEY = "kambaz.quiz-d.mock-attempts";

const delay = (milliseconds = 150) =>
  new Promise((resolve) => window.setTimeout(resolve, milliseconds));

const loadAttempts = (): QuizAttempt[] => {
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];

  try {
    return JSON.parse(stored) as QuizAttempt[];
  } catch {
    window.localStorage.removeItem(STORAGE_KEY);
    return [];
  }
};

const saveAttempts = (attempts: QuizAttempt[]) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(attempts));
};

const questionsForQuiz = (quizId: string): QuizRunnerQuestion[] =>
  mockQuestions.map((question) => ({ ...question, quizId }));

const possiblePointsForQuiz = (quizId: string) =>
  questionsForQuiz(quizId).reduce((sum, question) => sum + question.points, 0);

const normalizeText = (value: string | undefined) =>
  value?.trim().toLocaleLowerCase() ?? "";

const answersMatch = (answer: AttemptAnswer | undefined, expected: AttemptAnswer) => {
  if (!answer) return false;
  if (expected.selectedChoiceId !== undefined) {
    return answer.selectedChoiceId === expected.selectedChoiceId;
  }
  if (expected.booleanAnswer !== undefined) {
    return answer.booleanAnswer === expected.booleanAnswer;
  }
  return normalizeText(answer.textAnswer) === normalizeText(expected.textAnswer);
};

const gradeMockAnswers = (
  quizId: string,
  answers: AttemptAnswer[],
): QuizQuestionResult[] =>
  questionsForQuiz(quizId).map((question) => {
    const answer = answers.find((item) => item.questionId === question._id);
    const expected = mockAnswerKey[question._id];
    const correct = expected ? answersMatch(answer, expected) : false;

    return {
      questionId: question._id,
      correct,
      awardedPoints: correct ? question.points : 0,
      possiblePoints: question.points,
      answer: answer ?? null,
      correctAnswer: mockQuiz.showCorrectAnswers ? expected : undefined,
    };
  });

export const createAttemptService = (studentId: string): AttemptService => {
  const getTakeQuiz: AttemptService["getTakeQuiz"] = async (
    courseId,
    quizId,
  ) => {
    await delay();
    const studentAttempts = loadAttempts().filter(
      (attempt) =>
        attempt.quizId === quizId && attempt.studentId === studentId,
    );
    const submittedAttempts = studentAttempts.filter(
      (attempt) => attempt.status === "SUBMITTED",
    );
    const activeAttempt = studentAttempts.find(
      (attempt) => attempt.status === "IN_PROGRESS",
    );
    const attemptsUsed = submittedAttempts.length;
    const attemptsRemaining = Math.max(mockQuiz.maxAttempts - attemptsUsed, 0);

    return {
      quiz: { ...mockQuiz, _id: quizId, courseId },
      questions: questionsForQuiz(quizId),
      eligibility: {
        canStart: attemptsRemaining > 0,
        reason: attemptsRemaining > 0 ? null : "No attempts remaining.",
        attemptsUsed,
        attemptsRemaining,
      },
      activeAttempt: activeAttempt ?? null,
    };
  };

  const startAttempt: AttemptService["startAttempt"] = async ({
    quizId,
  }: StartAttemptInput) => {
    await delay();
    const attempts = loadAttempts();
    const studentAttempts = attempts.filter(
      (attempt) =>
        attempt.quizId === quizId && attempt.studentId === studentId,
    );
    const submittedAttempts = studentAttempts.filter(
      (attempt) => attempt.status === "SUBMITTED",
    );

    if (submittedAttempts.length >= mockQuiz.maxAttempts) {
      throw new Error("No attempts remaining.");
    }

    const existingAttempt = studentAttempts.find(
      (attempt) => attempt.status === "IN_PROGRESS",
    );
    if (existingAttempt) return existingAttempt;

    const attempt: QuizAttempt = {
      _id: crypto.randomUUID(),
      quizId,
      studentId,
      attemptNumber: submittedAttempts.length + 1,
      status: "IN_PROGRESS",
      startedAt: new Date().toISOString(),
      submittedAt: null,
      answers: [],
      score: null,
      possiblePoints: possiblePointsForQuiz(quizId),
      questionResults: [],
    };

    saveAttempts([...attempts, attempt]);
    return attempt;
  };

  const saveAttemptAnswers: AttemptService["saveAttemptAnswers"] = async (
    attemptId,
    answers,
  ) => {
    const attempts = loadAttempts();
    const attemptIndex = attempts.findIndex(
      (attempt) =>
        attempt._id === attemptId && attempt.studentId === studentId,
    );
    const attempt = attempts[attemptIndex];

    if (!attempt) throw new Error("Attempt not found.");
    if (attempt.status !== "IN_PROGRESS") {
      throw new Error("Submitted answers cannot be changed.");
    }

    const updatedAttempt = { ...attempt, answers };
    attempts[attemptIndex] = updatedAttempt;
    saveAttempts(attempts);
    return updatedAttempt;
  };

  const submitAttempt: AttemptService["submitAttempt"] = async (
    attemptId,
    answers,
  ) => {
    await delay();
    const attempts = loadAttempts();
    const attemptIndex = attempts.findIndex(
      (attempt) =>
        attempt._id === attemptId && attempt.studentId === studentId,
    );
    const attempt = attempts[attemptIndex];

    if (!attempt) throw new Error("Attempt not found.");
    if (attempt.status !== "IN_PROGRESS") {
      throw new Error("This attempt has already been submitted.");
    }

    // Temporary mock grading only. Production submission must call C's
    // server-side grading service and persist the returned result in the DB.
    const questionResults = gradeMockAnswers(attempt.quizId, answers);
    const submittedAttempt: QuizAttempt = {
      ...attempt,
      status: "SUBMITTED",
      submittedAt: new Date().toISOString(),
      answers,
      score: questionResults.reduce(
        (sum, result) => sum + result.awardedPoints,
        0,
      ),
      questionResults,
    };

    attempts[attemptIndex] = submittedAttempt;
    saveAttempts(attempts);
    return submittedAttempt;
  };

  const getLatestAttempt: AttemptService["getLatestAttempt"] = async (
    quizId,
  ) => {
    await delay();
    const attempts = loadAttempts()
      .filter(
        (attempt) =>
          attempt.quizId === quizId &&
          attempt.studentId === studentId &&
          attempt.status === "SUBMITTED",
      )
      .sort((a, b) =>
        (b.submittedAt ?? "").localeCompare(a.submittedAt ?? ""),
      );

    return attempts[0] ?? null;
  };

  const previewQuiz: AttemptService["previewQuiz"] = async (
    quizId,
    answers,
  ) => {
    await delay();
    const questionResults = gradeMockAnswers(quizId, answers);

    return {
      _id: `preview-${crypto.randomUUID()}`,
      quizId,
      studentId: "FACULTY_PREVIEW",
      attemptNumber: 0,
      status: "SUBMITTED",
      startedAt: new Date().toISOString(),
      submittedAt: new Date().toISOString(),
      answers,
      score: questionResults.reduce(
        (sum, result) => sum + result.awardedPoints,
        0,
      ),
      possiblePoints: possiblePointsForQuiz(quizId),
      questionResults,
    };
  };

  return {
    getTakeQuiz,
    startAttempt,
    saveAttemptAnswers,
    submitAttempt,
    getLatestAttempt,
    previewQuiz,
  };
};
