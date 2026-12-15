export function encodeTranscriptForDownload(text: string): string {
    let safe = "";
    for (let i = 0; i < text.length; i += 1) {
        const code = text.charCodeAt(i);
        if (code >= 0xd800 && code <= 0xdbff) {
            const next = text.charCodeAt(i + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                safe += text[i] + text[i + 1];
                i += 1;
            } else {
                safe += "\uFFFD";
            }
        } else if (code >= 0xdc00 && code <= 0xdfff) {
            safe += "\uFFFD";
        } else {
            safe += text[i];
        }
    }
    return encodeURIComponent(safe);
}
