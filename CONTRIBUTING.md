# Contributing a translation

You need a GitHub account and your language. Nothing else — no game install, no engine, no build.

## The short version

1. Open the file for your language in [`locales/`](locales/).
2. Fix the `t` values that read badly.
3. Open a pull request.

## Rules that actually matter

**Only edit `t`.** The `en` field and the keys are generated from the game's UI. Changes to them are
discarded on the next sync, so an edit there is silently lost work.

**Keep `{placeholders}` exactly as they are.** `{count}`, `{player}`, `{amount}` are substituted at
runtime with real values. Translate the words around them, never the token itself, and never change
its spelling — a renamed placeholder shows up as literal `{plyer}` on someone's screen.

```json
"en": "{player} eliminated {count} ninjas",
"t":  "{player} a éliminé {count} ninjas"
```

**Word order around placeholders is yours to change.** Move them wherever your language wants them.

**Leave a string in English when English is right.** Proper nouns, `Ryo`, `OK`, and some UI
conventions are better untranslated. A confident "no change needed" is a useful contribution — say
so in the PR and we will stop flagging it.

**Mind the length.** This is game UI: buttons and chips have fixed widths, and a translation twice
the length of the English will clip or overflow. Shorter is safer. If a natural translation is far
longer than the source, say so in the PR rather than forcing it.

**Match the tone.** Ninja PvP is punchy and informal — short verbs, no corporate register. Aim for
how a game speaks in your language, not a literal rendering of the English.

## Scope of a good pull request

One language per PR. Beyond that, either a focused batch (10–40 strings you actually checked) or a
full pass over a file — both are welcome. What is *not* useful is a machine-translation sweep of the
whole file: that is where the current text came from, and replacing one machine pass with another
does not help.

We would rather have 20 strings a native speaker actually read than 1,700 nobody did.

## Review

A maintainer merges once it looks sane. We do not speak most of these languages, so we largely trust
you — which is exactly why a small, careful PR beats a huge unchecked one. If two contributors
disagree on a language, we defer to whoever gives the clearer reasoning, not whoever arrived first.

Questions: open an issue, or ask in [Discord](https://discord.gg/dGtN5x34dU).
