// Fixture for js-ssrf-non-constant-url (semgrep --test).

import axios from "axios";
import got from "got";
import http from "node:http";
import https from "node:https";
import { request as undiciRequest } from "undici";

const userUrl = "https://user-controlled.example";

// ruleid: js-ssrf-non-constant-url
await fetch(userUrl);

// ruleid: js-ssrf-non-constant-url
await fetch(`${base}/api/stat/get`, { method: "POST" });

// ok: js-ssrf-non-constant-url
const configBase = process.env.KAMINARI_CLICK_API_URL ?? "https://kaminari.click";
// nosemgrep: js-ssrf-non-constant-url -- base URL from env config, path is a code constant
await fetch(`${configBase}/api/stat/get`);

// ok: js-ssrf-non-constant-url
await fetch("https://kaminari.click/api/stat/get");

// ruleid: js-ssrf-non-constant-url
await axios.get(userUrl);

// ruleid: js-ssrf-non-constant-url
await axios.request({ url: userUrl });

// ruleid: js-ssrf-non-constant-url
await got(userUrl);

// ruleid: js-ssrf-non-constant-url
await undiciRequest(userUrl);

// ruleid: js-ssrf-non-constant-url
http.get(userUrl);

// ruleid: js-ssrf-non-constant-url
https.request(userUrl);

// ok: js-ssrf-non-constant-url
https.get("https://kaminari.click/healthz");

// ok: js-ssrf-non-constant-url -- assignment only, no request
const configUrl = process.env.KAMINARI_CLICK_API_URL;
void configUrl;
