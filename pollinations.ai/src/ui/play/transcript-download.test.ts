import { describe, expect, it } from "vitest";
import { encodeTranscriptForDownload } from "./transcript-download";

describe("encodeTranscriptForDownload", () => {
    it("preserves valid Unicode", () => {
        const text = "caf\u00e9 \ud83d\ude00 \u4f60\u597d";
        expect(decodeURIComponent(encodeTranscriptForDownload(text))).toBe(text);
    });

    it("does not throw on lone surrogates", () => {
        const text = "a\ud800b\udc00c";
        expect(() => encodeTranscriptForDownload(text)).not.toThrow();
        expect(decodeURIComponent(encodeTranscriptForDownload(text))).toBe("a\ufffdb\ufffdc");
    });
});
