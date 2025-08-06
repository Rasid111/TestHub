import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="max-w-8/12 flex justify-between mt-5 mx-auto">
        <div className="border border-gray-400 rounded-xl p-4">
          <h1 className="text-2xl">Recent updates from your university:</h1>
          <div className="flex flex-col mt-3">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex justify-between">
                <span>SubjectId_SubjectName_Date {i + 1}</span>
                <div className="flex gap-4">
                  <Link className="hover:text-blue-700" href={`/tests/${i}`}>
                    See
                  </Link>
                  <Link className="hover:text-blue-700" href={`/tests/${i}`}>
                    Pass
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
