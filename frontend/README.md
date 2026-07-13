# imo communication experience

A responsive communication client for messaging, stories, contacts, and voice/video calling.

## Included experiences

- Direct and group conversations with drafts, replies, reactions, edits, deletion, search, attachments, voice notes, delivery states, typing indicators, pinned messages, and shared media.
- Voice and video call surfaces with mute, camera, screen sharing, hold, recording consent, quality, speaker, and encryption indicators.
- Stories with privacy controls, viewers, replies, progress, and 24-hour status presentation.
- Contact discovery, QR sharing, profile management, online presence, call history, groups, and announcement permissions.
- Privacy, notification, storage, backup, linked-device, biometric-lock, and theme settings.
- Desktop, tablet, and mobile responsive layouts with light and dark modes.

## Run locally

```bash
npm install
npm run dev
```

The interface ships with realistic local demo data so the full product experience is available without external service credentials.

## Production integration

The existing Express, MongoDB, Socket.IO, Cloudinary, and JWT backend remains available under `../backend`. Replace the demo data adapter with API calls as the production services are introduced.
