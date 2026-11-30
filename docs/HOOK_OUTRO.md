# Family Motion V6.2 — Hook & Outro execution contract (NO QA)
This is a production requirement, not a QA step. Never wait for user reminders. Every AUTO EDIT includes a real intro and outro unless explicitly waived. No extra post-render review, scoring, or automatic rerender.
## 0–3s: pattern interrupt → curiosity → evidence
Start from strongest verified action/result, not logo, blank slide or generic greeting. First visible image at frame 0, local motion at 0–0.35s, voice as early as natural (target 0–0.3s), hook words appear in sync with actual speech. Aim to communicate promise in 2–3s; extend naturally to 4–6s when required. One concise hook question, real contrast, useful result, or concrete problem. Answer in body/payoff; do not invent urgency, health claims, emotion or chronology. No exaggerated reaction or misleading feeding montage.
Examples (illustrative only, adapt to verified source):
- Feeding: “Hai bé ăn món này thế nào?” → actual paired eating shots.
- Cooking: “Có gì trong bát cháo hôm nay?” → ingredient reveal.
- Vlog: “Một buổi sáng chăm hai bé diễn ra thế nào?” → actual routine.
- Review: “Món đồ này có tiện khi chăm hai bé không?” → actual demo.
- Fashion: “Mặc gì cho gọn mà vẫn đẹp?” → actual outfit reveal.
## Mandatory hook stack
1. Footage-led pattern interrupt: snap zoom 1.00→1.15→1.05; split-screen only if two real sources; local accent wipe, animated question mark or comic underline. No logo intro.
2. Hook headline: Be Vietnam Pro ExtraBold, navy/cream/coral, 2–5 words per group, max 2 lines, smooth phrase entrance, selective keyword scale up to 1.06, active word highlight from aligned final audio, follow docs/CAPTION_STYLE.md. Never static title alone. Use safe zone and subject position; do not cover face/hands or evidence. 
3. Audio: Mẹ Mít Dứa exact voice ID 5OgQc7THj9iM54NFMnR7, eleven_v4, Vietnamese, curious/emphatic natural delivery. Generate via authorized connector/API; request actual word alignment, do not fabricate. No silent substitution. Voice can be locally emphasized +1–2 dB relative to body with headroom, not blanket master gain.
4. SFX: one editorial impact on visual/caption cue, optional brief riser or whoosh before reveal. Hit 4–8 dB over music bed, not voice; target cue transient (not file start). Duck music 6–10 dB, music below voice 12–18 dB; local micro-pause before hit where appropriate. Final target -16 to -14 LUFS-I, <= -1 dBTP. Do not blast/startle or layer unrelated hits. Choose licensed assets or original fallback.
5. Flash substitute: one localized soft coral/cream highlight pulse or edge glow (150–220 ms, opacity <=0.22); avoid full-frame white/red flashes, strobe, repeated high-contrast blinking. Use no flashing if unsuitable for family audience. Motion can carry impact without flashing. Reference https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html.
## Outro 2–4s
Real payoff footage continues underneath; one gentle CTA (comment, follow, save only when useful). Mẹ Mít Dứa exact voice, aligned karaoke plus animated CTA pill, one soft chime/pop and music resolve. No generic long logo end card. Example “Các mom muốn mình nấu món gì tiếp theo nhỉ?” or “Lưu lại nếu các mom thấy hữu ích nhé.” Avoid repetitive CTA.
## Implementation
Use engine/src/HookOutro.jsx and engine/src/index.jsx; configure job intro/outro with actual voice file, sfx file, cue frame, words and text. Select one style from resources/hook_templates.json. First/last beat must contain intro/outro respectively; if user explicitly waives, pass skipIntro/skipOutro true. Composition input validation is a cheap build-time contract, not QA. No video re-analysis after render. Source files must be authorized and accessible; do not create fake voice or word timestamps to satisfy schema. If required asset unavailable, report blocker; no silent substitution. Use existing SFX library or scripts/generate_sfx.py, no unlicensed meme. External final mix via FFmpeg if needed, never double mix embedded voice. 
Reference TikTok performance creative guidance (ads, not viral guarantee): https://ads.tiktok.com/resources/help/article/creative-best-practices?redirected=1
