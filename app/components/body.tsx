import { Form } from "@remix-run/react";
import { useState } from "react";

type ScriptData = { name: string; url: string };

export default function Body({
  identifiedScripts,
  unidentifiedScripts,
}: {
  identifiedScripts: ScriptData[];
  unidentifiedScripts: ScriptData[];
}) {
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const analyzeScript = async (script: ScriptData) => {
    setLoading(true);
    setAnalysis(null);

    try {
      const response = await fetch("/api/analyze-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(script),
      });

      const data = await response.json();
      setAnalysis(data.result);
    } catch (error) {
      setAnalysis("Error al analizar el script.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto pt-28">
      <div className="mb-8">
        <Form
          method="post"
          className="flex justify-center items-center space-x-4"
        >
          <input
            type="url"
            name="url"
            placeholder="Insert an URL"
            className="px-4 py-2 rounded-lg border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-80"
          />
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
            Search
          </button>
        </Form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <section className="bg-white p-6 rounded-lg shadow-md h-[75vh] overflow-y-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Scripts</h1>

          {identifiedScripts.length > 0 ? (
            <>
              <h2 className="text-xl font-semibold text-gray-700 mt-4 mb-2">
                Identified script files
              </h2>
              <ul className="space-y-3">
                {identifiedScripts.map((script, index) => (
                  <li
                    key={index}
                    className="bg-gray-50 p-3 rounded-md shadow-sm hover:bg-gray-100 cursor-pointer w-fit max-w-full break-words"
                    onClick={() => analyzeScript(script)}
                  >
                    <span className="text-blue-600 hover:underline">
                      {script.name}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <h2>Write a URL first on the search box above.</h2>
          )}

          {unidentifiedScripts.length > 0 ? (
            <>
              <h2 className="text-xl font-semibold text-gray-700 mt-6 mb-2">
                Not identified script files
              </h2>
              <ul className="space-y-3">
                {unidentifiedScripts.map((script, index) => (
                  <li
                    key={index}
                    className="bg-red-50 p-3 rounded-md shadow-sm hover:bg-red-100 cursor-pointer overflow-hidden w-fit max-w-full break-words"
                    onClick={() => analyzeScript(script)}
                  >
                    <span className="text-red-600 hover:underline">
                      {script.name}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <></>
          )}
        </section>

        <section className="bg-white p-6 rounded-lg shadow-md h-[75vh] overflow-y-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Additional information.
          </h2>

          {loading ? (
            <div className="flex justify-center items-center h-40">
              <span className="animate-spin rounded-full h-10 w-10 border-4 border-blue-500 border-t-transparent"></span>
            </div>
          ) : (
            <p
              className="text-gray-600 whitespace-pre-line"
              dangerouslySetInnerHTML={{
                __html: analysis || "Click a script to analize it with AI.",
              }}
            />
          )}
        </section>
      </div>
    </div>
  );
}
