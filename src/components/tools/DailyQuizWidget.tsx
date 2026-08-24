"use client";

import React, { useState } from "react";
import { useLanguage } from "@/lib/i18n/context";
import { healthQuizzesData } from "@/lib/data/mockData";
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";

export function DailyQuizWidget() {
  const { language, getLocalized } = useLanguage();
  const [currentQuiz] = useState(healthQuizzesData[0]);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const currentQ = currentQuiz.questions[questionIndex];

  const handleSelectOption = (optionId: string) => {
    if (submitted) return;
    setSelectedOption(optionId);
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    if (selectedOption === currentQ.correctOptionId) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedOption(null);
    setSubmitted(false);
    if (questionIndex < currentQuiz.questions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setScore(0);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-3xl p-6 md:p-8 border border-emerald-800/60 shadow-2xl space-y-6">
      <div className="flex items-center justify-between border-b border-emerald-800/80 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Daily Health Learning Quiz</span>
            <h3 className="font-bold text-lg">{getLocalized(currentQuiz.title)}</h3>
          </div>
        </div>
        <span className="text-xs font-semibold bg-emerald-900/80 text-emerald-200 px-3 py-1 rounded-full border border-emerald-700">
          Question {questionIndex + 1} of {currentQuiz.questions.length}
        </span>
      </div>

      <div className="space-y-4">
        <h4 className="text-base md:text-lg font-bold leading-snug">
          {getLocalized(currentQ.question)}
        </h4>

        <div className="space-y-2.5">
          {currentQ.options.map((opt) => {
            const isSelected = selectedOption === opt.id;
            const isCorrect = opt.id === currentQ.correctOptionId;

            let btnStyle = "bg-slate-800/80 border-slate-700 hover:border-emerald-500 text-slate-200";
            if (submitted) {
              if (isCorrect) {
                btnStyle = "bg-emerald-900/80 border-emerald-500 text-emerald-100 font-bold";
              } else if (isSelected && !isCorrect) {
                btnStyle = "bg-rose-900/80 border-rose-500 text-rose-100";
              }
            } else if (isSelected) {
              btnStyle = "bg-emerald-700 border-emerald-400 text-white font-bold";
            }

            return (
              <button
                key={opt.id}
                onClick={() => handleSelectOption(opt.id)}
                className={`w-full p-3.5 rounded-2xl border text-left text-xs md:text-sm transition-all duration-200 flex items-center justify-between ${btnStyle}`}
              >
                <span>{getLocalized(opt.text)}</span>
                {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                {submitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {submitted ? (
        <div className="p-4 rounded-2xl bg-slate-800/90 border border-slate-700 space-y-3 animate-in fade-in duration-150">
          <p className="text-xs text-emerald-300 font-semibold leading-relaxed">
            💡 <strong>Explanation:</strong> {getLocalized(currentQ.explanation)}
          </p>
          {questionIndex < currentQuiz.questions.length - 1 ? (
            <button
              onClick={handleNextQuestion}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
            >
              <span>Next Question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="text-center space-y-2 pt-2">
              <p className="text-sm font-bold text-white">Quiz Completed! Score: {score} / {currentQuiz.questions.length}</p>
              <button
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-xs font-bold rounded-xl"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={handleSubmitAnswer}
          disabled={!selectedOption}
          className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-emerald-600/20"
        >
          Check Answer
        </button>
      )}
    </div>
  );
}
