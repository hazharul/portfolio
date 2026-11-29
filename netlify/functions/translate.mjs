/* Traduction français -> anglais des textes du portfolio, avec Claude.
   Appelée par l'administration (POST /api/translate). Réservée au propriétaire du dépôt :
   la requête doit porter un jeton GitHub qui a le droit d'écrire dans le dépôt.
   Nécessite la variable d'environnement Netlify ANTHROPIC_API_KEY.
   Appel HTTP direct à l'API Claude (sans module npm) : le site n'a aucune étape d'installation,
   et une dépendance à installer faisait échouer la publication Netlify. */

const REPO = "hazharul/portfolio";
const MAX_TEXTS = 80;
const MAX_LEN = 6000;

const SYSTEM = `You are a professional translator who specialises in CVs, LinkedIn profiles and portfolios for engineering students.
You translate French text from the personal portfolio website of a French industrial-engineering apprentice into natural, fluent English that a native-speaking recruiter would find polished and idiomatic.

Rules:
- Write the way a native English speaker writes a CV: concise, active, professional. Never translate word for word; never sound machine-translated.
- Keep the same meaning, tone and level of detail. Do not add or remove information.
- CV bullet points: keep them as bullet-style phrases (start with a verb or noun as the French does), no full stop unless the source has one.
- Keep proper nouns, company and school names, brand names, product names and acronyms as they are (L'Oréal, ESIEE Paris, Université Gustave Eiffel, GMAO -> CMMS only when it is clearly the maintenance software acronym, 5S, Lean, SST, PIX...).
- French qualifications: keep the French name and add a short English gloss only where a recruiter would otherwise not understand it, e.g. "BTS (2-year technical degree)". Do not repeat a gloss that is already present.
- Dates: use English month abbreviations (Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec).
- Keep any **double-asterisk** markers around the same words (they mark bold text), and keep line breaks.
- If a text is already English, a number, or untranslatable, return it unchanged.
- Return exactly one translation per input text, in the same order.`;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

async function canEditRepo(token) {
  if (!token) return false;
  const res = await fetch(`https://api.github.com/repos/${REPO}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: "application/vnd.github+json", "User-Agent": "portfolio-translate" },
  });
  if (!res.ok) return false;
  const repo = await res.json();
  return !!(repo.permissions && repo.permissions.push);
}

export default async (req) => {
  if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
  if (!process.env.ANTHROPIC_API_KEY) return json({ error: "no_key" }, 501);
  if (!(await canEditRepo(req.headers.get("x-github-token")))) return json({ error: "unauthorized" }, 401);

  let texts;
  try { ({ texts } = await req.json()); } catch { return json({ error: "bad_json" }, 400); }
  if (!Array.isArray(texts) || !texts.length || texts.length > MAX_TEXTS || texts.some((t) => typeof t !== "string" || t.length > MAX_LEN)) {
    return json({ error: "bad_input" }, 400);
  }

  let response;
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "anthropic-beta": "server-side-fallback-2026-07-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({
        model: "claude-opus-5-5",
        max_tokens: 16000,
        fallbacks: "default",
        system: SYSTEM,
        output_config: {
          effort: "low",
          format: {
            type: "json_schema",
            schema: {
              type: "object",
              properties: { translations: { type: "array", items: { type: "string" } } },
              required: ["translations"],
              additionalProperties: false,
            },
          },
        },
        messages: [{
          role: "user",
          content: `Translate each French text in this JSON array into English. Answer with {"translations": [...]} containing exactly ${texts.length} strings in the same order.\n\n${JSON.stringify(texts)}`,
        }],
      }),
    });
    if (res.status === 429) return json({ error: "rate_limited" }, 429);
    if (res.status === 401 || res.status === 403) return json({ error: "bad_key" }, 502);
    if (!res.ok) return json({ error: "api_error", status: res.status }, 502);
    response = await res.json();
  } catch {
    return json({ error: "network_error" }, 502);
  }

  if (response.stop_reason === "refusal") return json({ error: "refused" }, 422);
  if (response.stop_reason === "max_tokens") return json({ error: "too_long" }, 413);
  const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("");
  let out;
  try { out = JSON.parse(text).translations; } catch { return json({ error: "bad_output" }, 502); }
  if (!Array.isArray(out) || out.length !== texts.length) return json({ error: "bad_output" }, 502);
  return json({ translations: out });
};

export const config = { path: "/api/translate" };
