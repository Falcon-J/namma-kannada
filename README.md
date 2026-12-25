# Namma Kannada

Practice everyday Bengaluru conversations by listening and selecting a reply.
Five situations cover an auto ride, a darshini breakfast, buying fruit, renting a flat and a first day at work. Each has three exchanges with Kannada script, transliteration, translations and retry feedback.

## Run
Use Node 24. No dependencies to install.

    npm test
    npm start

Open http://localhost:8080. To export a static site run `npm run build` and serve the dist directory. Open dist/index.html directly for offline text practice. Progress lasts for the current session.

## Voice setup
The public source includes a generator for Sarvam's latest TTS model. It contains no credentials or generated audio.
On a machine with API access, create an untracked .env containing SARVAM_API_KEY and SARVAM_MODEL. Use your Indus key and the model field from your private instructions. Keep both out of commits, screenshots and logs.

    node --env-file=.env generate.mjs

This sends 15 scripted Kannada lines to Sarvam and uses credits. Existing WAVs are skipped. Remove a changed line's numbered WAV before regenerating. Listen to the clips, then restart the server or rebuild the static site. Confirm permission to distribute audio before publishing clips.

Without clips the app tries the device's Kannada speech voice. If unavailable, use Show words. Device speech does not demonstrate Sarvam's voice.

## Demo
Choose Auto ride. Play the driver’s question, try the wrong destination and correct it. Reveal the transcript and finish the ride. Switch to the fruit market and negotiate the price.

## Deployment
For a static host, use npm run build and output directory dist. No runtime secrets required. For Docker, build with docker build -t namma . and run with docker run --rm -p 8080:8080 namma. GET /health checks the Node server.
