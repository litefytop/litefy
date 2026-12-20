import { createTokenizer } from "@orama/tokenizers/mandarin";
import { createFromSource } from "fumadocs-core/search/server";

const mandarin = createTokenizer();
const zhTokenizer = {
  language: mandarin.language,
  tokenize: (raw: string) => mandarin.tokenize(raw.toLowerCase()),
};

let cachedPayload: Promise<string> | null = null;

function buildPayload(): Promise<string> {
  return (async () => {
    const { source } = await import("@/lib/source");
    const server = await createFromSource(source, {
      buildIndex(page) {
        const data = page.data;
        const raw = data.structuredData;
        const body = raw.contents
          .map((item) => item.content)
          .filter((content) => content.length > 0)
          .join("\n");
        return Promise.resolve({
          title: data.title,
          description: data.description,
          url: page.url,
          id: page.url,
          structuredData: {
            headings: raw.headings,
            contents: body ? [{ heading: undefined, content: body }] : [],
          },
        });
      },
      localeMap: {
        en: { language: "english" },
        zh: {
          components: {
            tokenizer: zhTokenizer,
          },
          search: {
            threshold: 0,
            tolerance: 0,
          },
        },
      },
    });
    return JSON.stringify(await server.export());
  })();
}

export async function loader() {
  cachedPayload ??= buildPayload();
  return new Response(await cachedPayload, {
    headers: { "Content-Type": "application/json" },
  });
}
