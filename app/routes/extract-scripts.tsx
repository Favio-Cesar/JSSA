import { redirect } from "@remix-run/node";
import { MetaFunction, useLoaderData } from "@remix-run/react";
import { chromium } from "playwright";
import Body from "~/components/body";
import Header from "~/components/header";
import { processScripts } from "~/scripts/proccess";
import { commitSession, getSession } from "~/scripts/sessions";
export const meta: MetaFunction = () => {
  return [{ title: "JSSA" }, { name: "description", content: "Welcome !" }];
};
export async function action({ request }: { request: Request }) {
  const formData = new URLSearchParams(await request.text());
  const url = formData.get("url");

  const session = await getSession(request.headers.get("Cookie"));
  session.set("url", url);

  return redirect("/extract-scripts", {
    headers: {
      "Set-Cookie": await commitSession(session),
    },
  });
}

export async function loader({ request }: { request: Request }) {
  const session = await getSession(request.headers.get("Cookie"));

  const url = session.get("url");

  if (url == null) {
    return { scriptUrls: [] };
  }

  try {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle" });

    const scriptUrls = await page.$$eval("script[src]", (scripts) =>
      scripts
        .map((script) => script.getAttribute("src"))
        .filter((src) => src !== null)
    );

    await browser.close();

    return { scriptUrls };
  } catch (error) {
    return { scriptUrls: ["algo ha pasao en el loader"] };
  }
}

type LoaderData = {
  scriptUrls: string[];
};

export default function ExtractScriptsPage() {
  const { scriptUrls } = useLoaderData<LoaderData>();

  const scripts = processScripts(scriptUrls);

  const identifiedScripts = scripts.filter((script) =>
    script.name.endsWith(".js")
  );
  const unidentifiedScripts = scripts.filter(
    (script) => !script.name.endsWith(".js")
  );

  return (
    <div className="bg-gray-100 min-h-screen">
      <Header />
      <Body
        identifiedScripts={identifiedScripts ? identifiedScripts : []}
        unidentifiedScripts={unidentifiedScripts ? unidentifiedScripts : []}
      />
    </div>
  );
}
