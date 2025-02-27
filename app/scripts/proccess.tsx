// Extract name.js file or URL.
export const processScripts = (urls: string[]) => {
  return urls.map((url) => {
    const isJSFile = url.endsWith(".js");
    return {
      name: isJSFile ? url.split("/").pop()?.split("?")[0] ?? url : url,
      url,
    };
  });
};
