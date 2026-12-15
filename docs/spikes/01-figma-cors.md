Spike: browser → Figma API (Dec 14)

GET /v1/files/:key?depth=1 with X-Figma-Token → 200, file name returned, no CORS error.
GET /v1/files/:key/variables/local → 403. Needs the file_variables:read scope, which isn't offered on this plan.
Result: the browser can talk to Figma directly, but variables can't be read on every plan.
Plan impact: client-only stays, no proxy needed. The file-endpoint fallback is the main path for most users, including our own dogfood test, so it gets the most testing.
