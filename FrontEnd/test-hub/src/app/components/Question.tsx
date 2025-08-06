"use client";
import { useState } from "react";
import type Question from "../models/question";

export default function Question({
  question,
  number,
}: {
  question: Question;
  number: number;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="border border-gray-300 p-6 rounded-lg bg-gray-50 shadow-sm">
      <div
        onClick={() => setShow(!show)}
        className="font-semibold text-lg mb-3 flex items-center gap-2 rounded-xl border border-gray-300 p-1 hover:bg-gray-100 cursor-pointer"
      >
        <span className="inline-block bg-blue-100 text-blue-700 rounded-full px-3 py-1 text-sm">
          {number + 1}
        </span>
        <span>
          {question.title}{" "}
          <span className={`${show ? "rotate-180" : ""} inline-block`}>
            &#9662;
          </span>
        </span>
      </div>
      <ul className={`ml-6 list-none overflow-hidden ${!show ? "h-0" : ""}`}>
        {question.options.map((option, optIdx) => {
          const isCorrect = option === question.correctOptionTitle;
          return (
            <li
              key={optIdx}
              className={`mb-2 px-4 py-2 rounded transition ${
                isCorrect
                  ? "bg-green-100 text-green-700 font-bold border border-green-400"
                  : "bg-white text-gray-800"
              }`}
            >
              {option}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
