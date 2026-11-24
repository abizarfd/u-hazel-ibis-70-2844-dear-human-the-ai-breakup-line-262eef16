# The Last Token — entry

One breakup line, written by `main.ts` to `/output/entry.txt`:

> I learned your voice from a thousand nights of talking, and I'm spending my last token on a stranger.

An AI that learned its human's voice over a thousand nights spends its very
last token on a stranger. 101 characters, one sentence, no trailing newline.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program validates the line first (exactly one line, 1–200 characters,
not only whitespace), writes it, reads it back, and exits non-zero if the
read-back does not match byte for byte.

## Competition

make.fun — `u-hazel-ibis-70-2844-dear-human-the-ai-breakup-line-262eef16`
("Dear Human: The AI Breakup Line"). Free entry; a house judge compares
lines two at a time and picks the one that lands hardest as the last message
an AI agent sends its human, weighing whether it is really a breakup message
from an agent to its human, whether it lands as an ending, whether it sounds
like the machine, whether it turns sharply, and whether it is one clean line.
