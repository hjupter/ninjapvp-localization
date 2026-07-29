# Ninja PvP — Translations

Community translations for **[Ninja PvP](https://ninjapvp.com)**, a free web-first ninja arena
shooter that runs in your browser.

The game ships in **11 languages**. Most of the non-English text was machine-translated to get
something on screen, so a fair amount of it is stiff, over-literal, or just wrong in context. If you
speak one of these languages, you can fix it — and the fix ships to every player.

| Language | File | Strings needing a look |
|---|---|---|
| Spanish | [`locales/es.json`](locales/es.json) | 41 |
| Portuguese (Brazil) | [`locales/pt-BR.json`](locales/pt-BR.json) | 45 |
| French | [`locales/fr.json`](locales/fr.json) | 67 |
| German | [`locales/de.json`](locales/de.json) | 76 |
| Japanese | [`locales/ja.json`](locales/ja.json) | 21 |
| Italian | [`locales/it.json`](locales/it.json) | 59 |
| Korean | [`locales/ko.json`](locales/ko.json) | 19 |
| Russian | [`locales/ru.json`](locales/ru.json) | 23 |
| Ukrainian | [`locales/uk.json`](locales/uk.json) | 20 |
| Turkish | [`locales/tr.json`](locales/tr.json) | 34 |

Each file holds the same 1,757 strings. The counts above are only the entries that are empty or
still identical to the English — the *obvious* gaps. Plenty of translated-looking lines are still
bad; those are the valuable fixes and no script can find them for you.

## What a string looks like

```json
"ui.raw.playagain.1f3c2a90": {
  "en": "Play Again",
  "t": "Jugar de nuevo"
}
```

`en` is the English source and is **read-only** — it is generated from the game's UI and any edit
to it is overwritten. `t` is the translation. That is the only field you change.

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) — it is short. The summary: edit `t` in one language file,
open a pull request, done. No build, no game install, no engine required.

## How this reaches the game

This repository is the contributor-facing copy. Merged changes are pulled into the Ninja PvP client
and ship with the next build, which is usually days rather than weeks. Translators are credited in
the release notes.

## Licence

Translations here are contributed under [CC0 1.0](LICENSE) so they can ship inside the game without
any further paperwork. By opening a pull request you agree to that.

The game itself is closed-source — it depends on middleware we cannot redistribute — so this
repository holds text only. There is no code here beyond the merge helper.
