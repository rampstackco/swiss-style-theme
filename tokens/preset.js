/**
 * swiss-style-theme / Tailwind v3 adapter
 *
 * Maps the tokens onto a Tailwind v3 preset so you get utilities like
 * text-sw-h1, leading-sw-h1, tracking-sw-display, max-w-sw-measure.
 *
 * There is not one literal value in this file. Every entry is a var()
 * reference to a custom property declared in tokens.css, which stays the
 * single source of truth. Change a value there and both Tailwind versions
 * follow.
 *
 * Because the values are var() references, tokens.css has to be loaded for
 * anything here to resolve. Import it at the top of your stylesheet:
 *
 *   @import "./path/to/tokens/tokens.css";
 *   @tailwind base;
 *   @tailwind components;
 *   @tailwind utilities;
 *
 * Then in tailwind.config.js:
 *
 *   module.exports = {
 *     presets: [require("./path/to/tokens/preset.js")],
 *     content: ["./src/**\/*.{html,js,jsx,ts,tsx}"],
 *   };
 *
 * One known limit of the var() approach: Tailwind's slash opacity modifiers
 * (bg-sw-accent/50) cannot compute against a variable, so they do not work on
 * these colors. If you need a translucent accent, declare the alpha variant
 * as its own token in tokens.css. The grid reveal tokens already do this with
 * color-mix, which is the pattern to copy.
 *
 * This file carries one thing the v4 adapter cannot: the rule weights. v3 has
 * a real borderWidth theme key and v4 does not, so border-sw-heavy exists
 * here and is an arbitrary value over there. See the note in theme.css.
 *
 * On Tailwind v4, use theme.css instead. This file is v3 only.
 */

const v = (name) => `var(--${name})`;

module.exports = {
  theme: {
    extend: {
      // Seven entries, which is the whole palette. A near-monochrome register
      // has no room for a semantic ramp, so status is carried by rule weight
      // and grid position rather than by hue.
      colors: {
        "sw-ground": v("sw-ground"),
        "sw-ground-shade": v("sw-ground-shade"),
        "sw-ink": v("sw-ink"),
        "sw-ink-muted": v("sw-ink-muted"),
        "sw-rule": v("sw-rule"),
        "sw-accent": v("sw-accent"),
        "sw-accent-ink": v("sw-accent-ink"),
      },

      // One family, because there is one voice.
      fontFamily: {
        sw: v("sw-font"),
      },

      fontWeight: {
        "sw-regular": v("sw-weight-regular"),
        "sw-bold": v("sw-weight-bold"),
      },

      // The modular scale, by role, with the raw steps exposed alongside so
      // you can reach for a position on the scale when no role fits.
      fontSize: {
        "sw-display": v("sw-text-display"),
        "sw-h1": v("sw-text-h1"),
        "sw-h2": v("sw-text-h2"),
        "sw-h3": v("sw-text-h3"),
        "sw-lead": v("sw-text-lead"),
        "sw-body": v("sw-text-body"),
        "sw-meta": v("sw-text-meta"),

        "sw-step--1": v("sw-step--1"),
        "sw-step-0": v("sw-step-0"),
        "sw-step-1": v("sw-step-1"),
        "sw-step-2": v("sw-step-2"),
        "sw-step-3": v("sw-step-3"),
        "sw-step-4": v("sw-step-4"),
        "sw-step-5": v("sw-step-5"),
      },

      // Lengths, not ratios, and each is a whole number of baselines. Pair
      // each one with the size it was measured for.
      lineHeight: {
        "sw-meta": v("sw-leading-meta"),
        "sw-body": v("sw-leading-body"),
        "sw-lead": v("sw-leading-lead"),
        "sw-h3": v("sw-leading-h3"),
        "sw-h2": v("sw-leading-h2"),
        "sw-h1": v("sw-leading-h1"),
        "sw-display": v("sw-leading-display"),
      },

      letterSpacing: {
        "sw-display": v("sw-tracking-display"),
        "sw-normal": v("sw-tracking-normal"),
        "sw-label": v("sw-tracking-label"),
      },

      // Named by baseline count, so p-sw-3 reads as three baselines.
      spacing: {
        "sw-baseline": v("sw-baseline"),
        "sw-1": v("sw-space-1"),
        "sw-2": v("sw-space-2"),
        "sw-3": v("sw-space-3"),
        "sw-4": v("sw-space-4"),
        "sw-6": v("sw-space-6"),
        "sw-8": v("sw-space-8"),
        "sw-12": v("sw-space-12"),
        "sw-16": v("sw-space-16"),
        "sw-gutter": v("sw-gutter"),
      },

      maxWidth: {
        sw: v("sw-container"),
        "sw-measure": v("sw-measure"),
      },

      // Weight is the rule's only variable, so these three are the whole of
      // the theme's structural hierarchy.
      borderWidth: {
        "sw-hair": v("sw-rule-hair"),
        "sw-mid": v("sw-rule-mid"),
        "sw-heavy": v("sw-rule-heavy"),
      },

      // Zero, and it is the position rather than an omission. rounded-sw
      // exists so that moving off the register is one token edit.
      borderRadius: {
        sw: v("sw-radius"),
      },

      transitionTimingFunction: {
        sw: v("sw-ease"),
      },
    },
  },
};
