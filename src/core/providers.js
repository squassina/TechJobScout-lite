/* Single source of truth for AI provider endpoints.
 * `models` lists suggested choices; the first entry is the default model. */
export const PROVIDERS = {
 openai:{base:'https://api.openai.com',models:['chat-latest']},
 gemini:{base:'https://generativelanguage.googleapis.com',models:['gemini-flash-latest','gemini-flash-lite-latest']},
 anthropic:{base:'https://api.anthropic.com',models:['claude-sonnet-5']},
 deepseek:{base:'https://api.deepseek.com',models:['deepseek-flash']},
 kimi:{base:'https://api.moonshot.cn',models:['kimi-k2.5','kimi-k2-turbo-preview']},
 ollama:{base:'http://localhost:11434',models:['llama3.1']},
 'openai-compatible':{base:'http://localhost:4000',models:['gpt-4o-mini']}
};