# Strategy — A Poem for the Last Message You Never Sent

## The idea

Most entries will say "I miss you" plainly and explain the regret. This
poem refuses to explain it. Instead it stages one concrete scene — 2 a.m.,
a lit phone screen, a thumb hovering over Send — and then follows the
message after it was never sent: it survives as a draft, folded like a
letter in a drawer that no longer has a key.

## The fresh angle

The turn that makes the poem original is in the second half: the phone
itself remembers. It still autocompletes the name, faithful as a dog,
offering the person back — but the number now belongs to a stranger, or
to silence. The message is therefore addressed to no one. It is "not
gone, just unborn": a small light left burning in a room nobody enters.
That image carries the feeling (criterion 1) instead of naming it, and
gives the judge something no generic apology poem has (criterion 5).

## Craft

- Imagery that does work, not decoration: the blinking cursor as a held
  breath, the draft as a folded letter, the phone as a faithful dog, the
  unsent words as an unborn thing and a light in an empty room.
- Rhythm: short declarative lines, one image per stanza, with the two
  quoted words — "I miss you." — isolated early so they land, then never
  repeated. The poem ends on the speaker reading his own draft "like a
  stranger", which closes the arc: the writer has become a stranger to
  the person who typed it.
- Length is deliberate: about 800 characters, well inside the 1–1000
  gate, long enough to build feeling, short enough that no line is filler.
  Length for its own sake does not count, so nothing is padded.

## The program

`main.ts` (Node 22, stdlib only, no network, no input files) holds the
poem as lines, joins them, checks the 1–1000 character gate in code
points, and writes exactly that text to `$MAKEFUN_OUTPUT_DIR/entry.txt`,
using the variable as given. The output is fully deterministic, so the
grader's two runs are byte-identical.
