import type Test from "@/app/models/test";
import Question from "@/app/components/Question";
import Link from "next/link";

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

export default function Test() {
  return (
    <div className="max-w-8/12 mx-auto shadow">
      <div className="p-6 bg-white rounded">
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold mb-2">{test.subject.name} Test</h1>
            <Link href={`${test.id}/pass`} className="rounded bg-green-500 text-white px-6 flex items-center">Pass</Link>
        </div>
        <p className="mb-4 text-gray-600">
          Date: {test.date.toLocaleDateString()} <br />
          Language: {test.language.toUpperCase()}
        </p>
        <h2 className="text-xl font-semibold mb-3">Questions</h2>
        <ul className="space-y-6">
          {test.questions!.map((question, idx) => (
            <li key={idx}>
              <Question question={question} number={idx} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
