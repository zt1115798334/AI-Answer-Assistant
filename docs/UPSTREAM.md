# Upstream provenance

This project is a GPL-3.0 derivative of https://github.com/rehuan/AI-ANSWER-ASSISTANT at upstream commit `04ee08b7af2c10f15c347c588e9b8d351faf719c`.

Retained upstream features: Manifest V3 side panel, question scanning, answer requests through OpenAI-compatible Chat Completions, auto-fill workflow, site matcher, template manager, WJX and Tencent Questionnaire templates.

Changes in this fork:
- Removed the upstream telemetry message and POST to `https://d.yikfun.de5.net/`.
- Removed the preconfigured third-party model endpoint and shared default key; users must supply their own provider credentials.
- Added a quiet-page toggle that suppresses only extension-owned highlights and overlays.
- Added local task-state snapshot storage and documentation of browser/content-script lifecycle limits.
- Removed unused declarativeNetRequest permission.

The original GPL-3.0 license and copyright notices are retained in `LICENSE`. Modified derivative code is distributed under GPL-3.0.
