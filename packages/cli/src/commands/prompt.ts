import logger from "../utils/logger";
import { instructionsPrompt, isPromptLang, PROMPT_LANGS } from "../prompt/text";

export interface PromptOptions {
  lang?: string;
}

function prompt(options: PromptOptions): void {
  const lang = options.lang ?? "en";
  if (!isPromptLang(lang)) {
    logger.error(`Unsupported language "${lang}". Available: ${PROMPT_LANGS.join(", ")}`);
    process.exitCode = 1;
    return;
  }
  console.log(instructionsPrompt(lang));
}

export default prompt;