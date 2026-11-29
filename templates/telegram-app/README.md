# Telegram-style Messenger

A mobile messenger UI modelled on Telegram's open-source clients, rewritten compactly in React. It runs entirely on sample data, with no server.

```bash
pnpm install
pnpm dev
```

## Screens

- `/` chat list: folder pills (All, Unread), pinned and muted chats, unread badges, empty and loading states
- `/chats/:id` chat with date markers, bubbles, replies, reactions and a composer that sends; an empty chat (`/chats/priya`) and a read-only channel (`/chats/news`) show their own states
- `/chats/:id/info` profile: details and a mute toggle
- `/settings` account and the settings that exist

Any data screen accepts `?state=loading` or `?state=error` to preview those states.

## Rebuilt on the kit

Screens are derived from user state, not from Telegram's chrome. Removed because nothing backs them: new-message button, search icon, more menu, call and video buttons, voice, attach and emoji icons, shared-media grid and dead settings rows. Kit components are vendored in `src/components/kit/*`; the `--tg-*` tokens are replaced by the standard tokens plus `--bubble-*`.

## Change it

- Brand, name and current user: `src/template.config.tsx`
- Chats, messages and folders: `src/sample/data.ts`
- Theme: CSS variables in `src/index.css`

## Limits

No network, accounts, media upload or encryption: sent messages live in memory. Nothing from Telegram's brand, logos or assets is included; names and content are invented.
