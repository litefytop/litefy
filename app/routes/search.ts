import { createTokenizer } from "@orama/tokenizers/mandarin";
import { createFromSource } from "fumadocs-core/search/server";

const mandarin = createTokenizer();
const zhTokenizer = {
  language: mandarin.language,
  tokenize: (raw: string) => mandarin.tokenize(raw.toLowerCase()),
};

/* 索引进程内缓存：createFromSource 要对全部文档跑分词（zh 的 mandarin 最重），
   loader 每请求现建是首搜秒级延迟的大头——建一次存 JSON 串，之后每个请求直接回包；
   改文档后 dev 需重启才见新索引（见蓝图 site/shell/docs-search.md）。 */
let cachedPayload: Promise<string> | null = null;

function buildPayload(): Promise<string> {
  return (async () => {
    const { source } = await import("@/lib/source");
    const server = await createFromSource(source, {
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
