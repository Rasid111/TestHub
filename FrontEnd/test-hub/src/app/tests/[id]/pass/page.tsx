"use client";
import Test from "@/app/models/test";
import { useState } from "react";

const test: Test = {
  id: "123",
  subject: {
    id: "subj-456",
    name: "Mathematics",
  },
  date: new Date("2024-06-15T10:00:00"),
  questions: [
    {
      title: "What is 2 + 2?",
      options: ["3", "4", "5"],
      correctOptionTitle: "4",
    },
    {
      title: "What is the square root of 16?",
      options: ["2", "4", "8"],
      correctOptionTitle: "4",
    },
  ],
  language: "en",
};
export default function Page() {
  const [showAnswers, setShowAnswers] = useState(true);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [answerShown, setAnswerShown] = useState(false);
  if (questionNumber === -1) {
    return (
      <div className="flex justify-center">
        <div className="w-full max-w-8/12">
          <h1 className="text-2xl">
            {test.subject.id}_{test.subject.name}
          </h1>
          <div className="mt-3">
            <span>Questions: {test.questions!.length}</span>
            <br />
            <input
              id="ShowAnswers"
              checked={showAnswers}
              onChange={() => setShowAnswers(!showAnswers)}
              type="checkbox"
            />
            <label className="ml-2" htmlFor="ShowAnswers">
              Show answers
            </label>
          </div>
          <button
            type="button"
            className="mt-4 px-4 py-2 bg-green-500 text-white rounded-lg hover:cursor-pointer"
            onClick={() => setQuestionNumber(0)}
          >
            Start
          </button>
        </div>
      </div>
    );
  } else {
    console.log(questionNumber);
    return (
      <div className="flex justify-center py-8">
        <div className="w-full max-w-2xl bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800">
              Question {questionNumber + 1} of {test.questions!.length}
            </h2>
            <p className="mt-2 text-lg text-gray-700">
              {test.questions![questionNumber].title}
            </p>
          </div>
          <form className="space-y-4">
            {test.questions![questionNumber].options.map((o, i) => (
              <div
                key={i}
                className={`flex items-center p-2 rounded-lg ${
                  answerShown &&
                  o === test.questions![questionNumber].correctOptionTitle
                    ? "bg-green-300"
                    : ""
                }`}
              >
                <input
                  name="answer"
                  id={o + i}
                  type="radio"
                  value={o}
                  className="form-radio h-5 w-5 text-blue-600"
                />
                <label
                  htmlFor={o + i}
                  className="ml-3 text-gray-700 cursor-pointer"
                >
                  {o}
                </label>
              </div>
            ))}
          </form>
          <div className="flex justify-between items-center mt-8">
            <div className="flex gap-3">
              <button
                type="button"
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
                disabled={questionNumber === 0}
                onClick={() => setQuestionNumber(questionNumber - 1)}
              >
                Previous
              </button>
              <button
                type="button"
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                disabled={questionNumber === test.questions!.length - 1}
                onClick={() => {
                  if (showAnswers && !answerShown) {
                    setAnswerShown(true);
                  } else {
                    setAnswerShown(false);
                    setQuestionNumber(questionNumber + 1);
                  }
                }}
              >
                {answerShown ? "Next" : "Show answer"}
              </button>
            </div>
            <button
              type="button"
              className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              onClick={() => setQuestionNumber(-1)}
            >
              Finish
            </button>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <label htmlFor="goto" className="text-gray-700">
              Go to:
            </label>
            <input
              id="goto"
              type="number"
              min={1}
              max={test.questions!.length}
              className="w-16 px-2 py-1 border rounded"
              onChange={(e) => {
                const val = Number(e.target.value);
                if (val >= 1 && val <= test.questions!.length) {
                  setQuestionNumber(val - 1);
                }
              }}
            />
          </div>
        </div>
      </div>
    );
  }
}
