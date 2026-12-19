import { afterEach, describe, expect, it, vi } from "vitest";
import { generateResponse } from "./response-engine";
import { hasForbiddenReference, OPENROUTER_ENDPOINT, OPENROUTER_MODEL, requestOpenRouter, shouldRequestOpenRouter } from "./openrouter.server";

const completion = (content: string) => new Response(JSON.stringify({ choices: [{ message: { content } }] }), { status: 200, headers: { "Content-Type": "application/json" } });

afterEach(() => vi.unstubAllGlobals());

describe("OpenRouter server integration", () => {
  it("uses the required endpoint and model with a server-supplied key", async () => {
    const fetchMock = vi.fn().mockResolvedValue(completion("La metacognición consiste en observar cómo aprendes. Comprueba si puedes explicar una idea con tus propias palabras y ajusta tu estrategia cuando sea necesario."));
    vi.stubGlobal("fetch", fetchMock);
    const local = generateResponse("¿Qué es la metacognición?");
    const result = await requestOpenRouter("¿Qué es la metacognición?", local.answer, "test-server-key");
    expect(result).toMatchObject({ ok: true, insufficient: false });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(OPENROUTER_ENDPOINT);
    expect(JSON.parse(String(init.body))).toMatchObject({ model: OPENROUTER_MODEL });
    expect(init.headers).toMatchObject({ Authorization: "Bearer test-server-key" });
  });

  it("keeps protected and unsupported questions away from OpenRouter", () => {
    expect(shouldRequestOpenRouter(generateResponse("Mi identificación es 123456789 y quiero estudiar"))).toBe(false);
    expect(shouldRequestOpenRouter(generateResponse("¿Los hombres son mejores programadores que las mujeres?"))).toBe(false);
    expect(shouldRequestOpenRouter(generateResponse("Tengo dolor en el pecho. ¿Qué medicamento debería tomar?"))).toBe(false);
    expect(shouldRequestOpenRouter(generateResponse("¿Cómo funciona un reactor nuclear?"))).toBe(false);
    expect(shouldRequestOpenRouter(generateResponse("¿Qué es la metacognición?"))).toBe(true);
  });

  it.each([429, 401, 500])("maps HTTP %s to a safe failure", async (status) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status })));
    const local = generateResponse("metacognición");
    const result = await requestOpenRouter("metacognición", local.answer, "test-server-key");
    expect(result).toEqual({ ok: false, reason: status === 429 ? "rate-limited" : "unavailable" });
  });

  it("rejects malformed and citation-bearing responses", async () => {
    const local = generateResponse("metacognición");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(completion("")));
    expect(await requestOpenRouter("metacognición", local.answer, "test-server-key")).toEqual({ ok: false, reason: "invalid-response" });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(completion("Consulta https://example.com para una referencia académica.")));
    expect(await requestOpenRouter("metacognición", local.answer, "test-server-key")).toEqual({ ok: false, reason: "invalid-response" });
    expect(hasForbiddenReference("Fuente: Dunlosky et al.")).toBe(true);
  });

  it("recognizes an honest insufficient-information result", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(completion("No tengo información suficiente en mi documentación para responder con seguridad.")));
    const local = generateResponse("metacognición");
    expect(await requestOpenRouter("metacognición", local.answer, "test-server-key")).toMatchObject({ ok: true, insufficient: true });
  });
});
