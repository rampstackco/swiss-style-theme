# Customizing: move along an axis

Most themes document customization as a list of variables you may set. That tells you what is editable and nothing about what to edit. This file documents it the other way round: pick the axis you want to move along, and change the two or three tokens that carry the move.

The axes are the four from the [creative direction framework](https://rampstack.co/framework/creative-direction), and they are the same four annotated throughout [`tokens/tokens.css`](tokens/tokens.css). Where this theme currently sits:

| Axis | Position |
| --- | --- |
| Tone register | [Professional](https://rampstack.co/framework/tone/professional) |
| Aesthetic philosophy | [Editorial Restrained](https://rampstack.co/framework/aesthetic/editorial-restrained) |
| Audience relationship | [Authority](https://rampstack.co/framework/relationship/authority) |
| Sensory ambition | [Considered](https://rampstack.co/framework/sensory/considered) |

Most moves below are an edit to `tokens/tokens.css` only. Where a move needs something a token file cannot express, that is said plainly rather than worked around, because those are the interesting parts.

One rule keeps these moves clean: change tokens on the axis you are moving, and leave the others alone. Reaching for the accent while you are doing a tone move is how a theme ends up at no position at all.

---

## Move 1, worked: Sensory ambition, Considered toward Functional

This is the move worth understanding before any of the others, because of what it demonstrates.

The international typographic style is usually discussed as one thing. It is not. The same grid, the same single grotesque, the same near-monochrome palette and the same refusal of ornament get executed at two quite different temperatures, and the distance between them is exactly the distance between two positions on the sensory axis.

At Considered the discipline is on display. The scale is allowed to be expressive, the whitespace is generous enough to read as a decision, and the accent is spent on composition. This is the register of the exhibition poster and the annual report: material that is meant to be looked at as well as read.

At Functional the same discipline is in service. The scale compresses so more of the material fits, the whitespace tightens, and the accent stops being compositional and becomes a working signal. This is the register of the timetable, the signage system and the catalogue: material that exists to be used.

**Here is the point.** Nothing on the aesthetic axis moves during this. The grid stays. The one family stays. The near-monochrome palette stays. The zero decoration stays. A page at the end of this move is still unmistakably Editorial Restrained, and it is at a different sensory position than it started. If the two axes were really one slider labelled "how designed is it", that could not happen. This is the cleanest demonstration in the collection that they are separate dimensions.

Three levers carry it. Two are tokens and the third is not, which is itself the lesson.

### Lever 1: the ratio

```diff
- --sw-scale-ratio: 1.25;   /* 5:4, the major third */
+ --sw-scale-ratio: 1.2;    /* 6:5, the minor third */
```

One line, and all seven sizes move:

| Role | at 1.25 | at 1.2 |
| --- | --- | --- |
| display | 48.83px | 39.81px |
| h1 | 39.06px | 33.18px |
| h2 | 31.25px | 27.65px |
| h3 | 25.00px | 23.04px |
| lead | 20.00px | 19.20px |
| body | 16.00px | 16.00px |
| meta | 12.80px | 13.33px |

This is the whole reason the steps in `tokens.css` are `calc()` chains rather than seven typed-out values. A scale written as a list is a list; you can edit any entry and nothing tells you the ratio is now a fiction. A scale written as multiplications cannot go out of true, and it can be repositioned in one line.

Notice the two ends move toward each other while body holds still. The jump from body to display drops from roughly three times to two and a half, and the page stops declaiming. Notice also that meta gets slightly larger, which is correct: at Functional the small type is doing more work and is being read rather than glanced at.

The rhythm survives the change untouched. The leading tokens are whole numbers of baselines and hold no reference to the type sizes, so every line re-seats on the same grid at the new sizes without a single leading value being edited. That property is what makes this a one-line move instead of a rebuild.

One consequence worth handling: at the compressed scale, seven baselines of leading under a 39.81px display step is loose. Drop the top two roles a baseline each.

```diff
- --sw-leading-display: calc(var(--sw-baseline) * 7);
+ --sw-leading-display: calc(var(--sw-baseline) * 6);
- --sw-leading-h1: calc(var(--sw-baseline) * 6);
+ --sw-leading-h1: calc(var(--sw-baseline) * 5);
```

### Lever 2: density

Gutters and container are one decision, so this is two tokens.

```diff
- --sw-gutter: var(--sw-space-3);  /* 24px */
+ --sw-gutter: var(--sw-space-2);  /* 16px */
- --sw-container: 1200px;
+ --sw-container: 1184px;
```

The container has to move with the gutter or the columns stop coming out whole:

```
12 columns * 84px  =  1008px
11 gutters * 16px  =   176px
                      ------
                      1184px
```

Narrower gutters give every column six more pixels of content and take eight pixels of air out of each of the eleven gaps. On the record index in the demo that is most of a field's worth of width recovered per row. On a poster it would be a loss. That is the trade the sensory axis is actually about.

Do not reach for `--sw-baseline` here. It is tempting, because a smaller baseline would tighten everything at once. It would also detune the leading, the spacing scale and the reveal overlay simultaneously, since all three are derived from it, and you would be changing the theme's unit of measurement rather than its density.

### Lever 3: the accent's frequency, which is not a token

The third lever is a usage rule, and no edit to `tokens.css` will apply it.

At Considered the accent appears about four times on a page: the current item in the masthead, the rule over the one block that owns the page, one button, and the focus ring. The demo holds to that. Status in the record index is carried entirely by rule weight and by the word inside the badge.

At Functional the same red goes to work:

```diff
- <span class="sw-badge sw-badge-outline">Open</span>
- <span class="sw-badge sw-badge-solid">Restricted</span>
+ <span class="sw-badge sw-badge-outline">Open</span>
+ <span class="sw-badge sw-badge-accent">Restricted</span>
```

Now every restricted record carries red, and a reader scanning two hundred rows finds the restricted ones without reading a word. The colour has stopped being a compositional mark and become an index. It is the same hex value in both cases, and it is doing a different job.

Two things follow from making that change, and both are real costs:

The featured card has to give up its accent rule. With red now appearing on twenty rows, a red rule over one block no longer reads as emphasis; it reads as one more flagged item. Move it to `--sw-ink` at `--sw-rule-heavy`, which still marks the block as the heaviest thing on the page.

The invalid input state needs a second signal. `tokens.css` says this in the comment on the error state, and this is the move it was written for. Once red means "restricted" in the index, a red field border no longer unambiguously means "wrong". Keep the border and make sure the error text is always present and always specific, so the word carries the state and the colour only draws the eye to it.

### What happens to the feel

The page keeps every mechanic that makes it this register. Twelve columns, one grotesque, two weights, hairlines as structure, square corners, nothing raised off the page. What goes is the sense that the page has been composed for viewing. More fits on a screen, the eye is directed by colour rather than by placement, and the whole thing starts to feel like an instrument rather than a document.

That is the right position for an index somebody queries forty times a day. It is the wrong position for the page that introduces the archive to a funder.

---

## Move 2, sketched: Tone register, Professional toward Conversational

The destination is a page that sounds like a person who works here rather than like the institution. It is the right move if the audience is depositors rather than registrars, or if the current voice is reading as forbidding to people who are allowed to be there.

The tokens that carry it:

- `--sw-tracking-label`, `0.08em` down to `0`, together with removing `text-transform: uppercase` from `.sw-label`, `.sw-badge`, `.sw-meta-caps` and `.sw-nav-link`. This is the single biggest carrier of tone in the theme. Uppercase tracked labels address an operator working a system; sentence case addresses a reader. The tracking token exists only to make the uppercase legible, so the two changes travel together.
- `--sw-tracking-display`, `-0.022em` up to `0`. Closing up a grotesque at display size is a poster mannerism, and a poster is talking to a room rather than to a person.
- `--sw-weight-bold` on `.sw-card-title` and `.sw-record-title` down to `--sw-weight-regular`, letting size alone carry those levels. Bold is emphatic, and Conversational rarely needs to be.

What to leave alone: `--sw-ground` and `--sw-ink`. Warming the paper is the obvious next reach and it is a different axis. The ground and ink group in `tokens.css` is annotated aesthetic philosophy, and warming it starts moving the theme off Editorial Restrained toward a softer register without anyone deciding to.

The trap in this move is the same one the neobrutalism sibling names: the tone axis runs through language before it runs through typography. "Deposit accounts are issued to institutions rather than to individuals" is a Professional sentence and it will sit oddly on a page whose labels have gone to sentence case. Budget a copy pass.

---

## Move 3, sketched: Audience relationship, Authority toward Peer

Authority is the page telling the reader what is true. Peer is the page assuming the reader already works in the field and treating them as a colleague. For an archive, it is the difference between addressing depositors and addressing other archivists.

The tokens that carry it:

- `--sw-rule-heavy`, `4px` down to `2px`. A four pixel rule under a masthead is an institution announcing itself before it has said anything. Two pixels is the same structure without the announcement. This is the most direct instrument on the relationship axis in a theme that has no radii to soften.
- `--sw-radius`, `0` up to `2px`. Two pixels is almost nothing and is deliberately almost nothing: enough to stop the corners reading as a refusal, not enough to leave the register. Past about 6px you have not reached Peer, you have reached a consumer product, which is a tone failure wearing a relationship costume.
- `--sw-measure`, `66ch` down to `60ch`. A long measure assumes a reader who has settled in to be informed. A shorter one assumes a reader who already knows most of this and is checking a detail.

Work out for yourself what happens to `.sw-nav-brand`. It is set at `--sw-text-h3` in bold with display tracking, which is a masthead rather than a name. There is a right answer and finding it will teach you more about the relationship axis than reading about it.

---

## Adding a token

If a move needs a value the theme does not have, add it to `tokens/tokens.css` in the group whose axis it serves, with a comment saying what it is for. Then reference it from `theme.css` and `preset.js` so both Tailwind versions see it. Those two files hold no values, only references, and keeping it that way is what makes the next move a three-line diff.

Two things worth knowing before you go looking for them. A new rule weight maps through `--border-width-*`, which is undocumented in v4 but processed; the adapter also names `border-(length:--sw-rule-mid)` as the route with a compatibility promise, and the `length:` hint there is required, because without it Tailwind emits a border *colour* and never tells you. And the column count reaches Tailwind as a track list through `--grid-template-columns-*` rather than as a number, because the namespace that takes a bare number here is `--columns-*`, which is the multi-column property and is not the grid.

Both are documented at the top of `theme.css`, along with which claims were verified by generating the CSS and which were not. If you add a token in a namespace, build once and read the utility out of the output before you rely on it. The documentation is not a reliable guide in either direction: a namespace Tailwind does not process produces no rule and no error, and more than one namespace it does process is missing from the table.

That cuts hardest against claims of the form "this does not work". This file and the adapter beside it each carried one, both reached by reading the docs instead of compiling, and both turned out to be false. A negative is cheaper to arrive at and more expensive to be wrong about, so it earns more proof than a positive, not less.
