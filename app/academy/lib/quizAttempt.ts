import type { QuizQuestion } from "../types/course";
import { shuffle } from "./shuffle";

export function createQuizAttempt(questions: QuizQuestion[]): QuizQuestion[] {
  return shuffle(questions).map((question) => {
    const options = shuffle(question.options.map((text, index) => ({ text, index })));
    return {
      ...question,
      options: options.map(({ text }) => text),
      answer: options.findIndex(({ index }) => index === question.answer),
    };
  });
}

export function gradeQuiz(
  questions: QuizQuestion[],
  answers: number[],
  passingScore: number,
) {
  const total = questions.length;
  const score = questions.filter((question, index) => answers[index] === question.answer).length;

  return {
    score,
    total,
    percentage: total ? Math.round(score * 100 / total) : 0,
    passed: total > 0 && score * 100 >= passingScore * total,
  };
}
