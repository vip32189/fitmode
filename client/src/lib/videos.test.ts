import { describe, expect, it } from "vitest";
import { canonicalYoutubeUrl, youtubeEmbedUrl, youtubeVideoId } from "./videos";

describe("enlaces YouTube para los videos de entrenamiento", () => {
  it.each([
    ["https://www.youtube.com/watch?v=f3zOrYCwquE&t=30", "f3zOrYCwquE"],
    ["https://youtu.be/Or7XO6KEw5c?si=abc", "Or7XO6KEw5c"],
    ["https://youtube.com/shorts/f3zOrYCwquE", "f3zOrYCwquE"],
    ["https://youtube.com/embed/Or7XO6KEw5c", "Or7XO6KEw5c"],
  ])("extrae ID solo de un formato de YouTube reconocido", (url, id) => {
    expect(youtubeVideoId(url)).toBe(id);
    expect(canonicalYoutubeUrl(url)).toBe(`https://www.youtube.com/watch?v=${id}`);
  });

  it.each(["javascript:alert(1)", "http://youtu.be/f3zOrYCwquE", "https://youtube.com.evil.example/watch?v=f3zOrYCwquE", "https://example.com/watch?v=f3zOrYCwquE", "texto sin URL", "https://youtu.be/bad"]) ("rechaza %s", url => {
    expect(youtubeVideoId(url)).toBeNull();
    expect(canonicalYoutubeUrl(url)).toBeNull();
  });

  it("construye un iframe privacy-enhanced solo a partir de un ID de 11 caracteres", () => {
    expect(youtubeEmbedUrl("Or7XO6KEw5c")).toBe("https://www.youtube-nocookie.com/embed/Or7XO6KEw5c?rel=0");
    expect(youtubeEmbedUrl("bad/id")).toBeNull();
  });
});
