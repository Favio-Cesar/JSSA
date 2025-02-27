import type { ActionFunction } from "@remix-run/node";

export const action: ActionFunction = async ({ request }) => {
  const { name, url } = await request.json();

  const prompt = `I have extracted this information of a script of a webpage give me concise information about what this could be. Analize shorlty the next script: \nName of the script file/or url: ${name}\nURL: ${url}`;

  try {
    // OLLAMA CONFIGURATION
    const response = await fetch("http://localhost:11434/api/generate", {
      // ollama listens here by default.
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "codellama:13b", prompt, stream: true }), // Here you can change your ollama model
    });

    const reader = response.body?.getReader();
    if (!reader) {
      throw new Error("Couldn't read Ollama stream.");
    }

    const decoder = new TextDecoder();
    let result = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      try {
        const jsonFragment = JSON.parse(chunk);
        if (jsonFragment.response) {
          result += jsonFragment.response;
        }
      } catch (err) {
        console.error("Fragmento no válido:", chunk);
      }
    }

    return new Response(JSON.stringify({ result }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ result: "Error al conectarse con la IA." }),
      {
        headers: { "Content-Type": "application/json" },
      }
    );
  }
};
