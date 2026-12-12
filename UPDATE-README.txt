KOTOBA 4.2 — AI PERFORMANCE UPDATE

1. Open Cloudflare Dashboard > Workers & Pages > kotoba-ai > Edit code.
2. Select the latest active version. Replace all existing worker.js code with the included worker.js. Deploy. Keep the existing AI binding and ALLOWED_UID variable unchanged. No Firebase settings changes.
3. Open https://kotoba-ai.thawngandy.workers.dev/ and confirm version 4.2, configured true and streaming true. This checks configuration, not live inference.
4. In your existing GitHub repository, replace ONLY index.html and sw.js. Do not upload worker.js to GitHub; it belongs in Cloudflare. Keep firebase-config.js, manifest and icons unchanged.
5. After GitHub Pages deploys, refresh the website and close/reopen your iPhone app online. Do not clear storage. Check Settings for version 4.2.
6. Sign in to the same Firebase account, go to AI Tutor, choose Quick, and ask Hello. Test a grammar question in Detailed mode. The status shows elapsed time and time until first answer text when streaming is active. If it says Non-streaming response, check whether the Worker update deployed. Actual performance depends on the network and Cloudflare load.

Quick: 450 maximum completion tokens. Detailed: 1200. Additional model thinking disabled in both modes. Cached repeated contextual preset answers are held only in memory for this app launch, not in Firestore. No general chat cache, no automatic duplicate request retries. Stop cancels the browser request; server-side generation may continue and consume quota. Existing chat drafts and study sessions remain compatible. The old frontend can still use the new Worker via JSON; the new frontend can accept JSON from the old Worker, but full performance improvements require both updates.

Tests: JS syntax checks, simulated browser tests of stream rendering, mode changes, cancellation, tab restoration and JSON fallback; simulated signed Firebase token and AI binding tests for Worker authorization and response modes. Live deployment, actual inference latency, PWA refresh and iPhone behavior not verified. Keep previous releases for rollback. No paid service or quota changes required.
