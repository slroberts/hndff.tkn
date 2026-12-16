# Fixture expectations

What each fixture contains and what HNDFF.tkn should do with it. Write each fixture's `.expected.css` from this file. Items marked **Decide** are product decisions you make before writing the expected output.

Color distances are OKLCH ΔE × 100 (0 = identical, about 2 = just noticeable).

## messy-handoff.json

Source: [HNDFF.tkn fixture – Messy handoff](https://www.figma.com/design/mZ9RzqZsS6pE1xRhxAcKwP) (Figma). Fetch it **without** `depth` and save the response as `src/core/__fixtures__/messy-handoff.json`.

### Colors

| Value     | Uses | Source                | Planted trap                            | Expected                              |
| --------- | ---- | --------------------- | --------------------------------------- | ------------------------------------- |
| `#1A1A1A` | 41   | raw                   | Body text, dominant                     | Token; wins the merge                 |
| `#1B1B1B` | 2    | raw                   | Near-duplicate of `#1A1A1A` (ΔE 0.43)   | Merge suggestion into `#1A1A1A`       |
| `#777777` | 6    | raw                   | Caption gray                            | Token; wins the merge                 |
| `#787878` | 3    | raw                   | Near-duplicate of `#777777` (ΔE 0.34)   | Merge suggestion into `#777777`       |
| `#3B5BDB` | 4    | style `Brand/Primary` | Styled brand color                      | Token named from the style            |
| `#3C5CDC` | 3    | raw                   | Near-duplicate of a **style** (ΔE 0.32) | Merge suggestion into `Brand/Primary` |
| `#F7F7F5` | 3    | raw                   | Ramp step 1                             | Token, **no** merge suggestion        |
| `#EFEFEC` | 2    | raw                   | Ramp step 2 (ΔE 2.43 from step 1)       | Token, **no** merge suggestion        |
| `#E6E6E3` | 2    | raw                   | Ramp step 3 (ΔE 2.72)                   | Token, **no** merge suggestion        |
| `#DDDDDA` | 2    | raw                   | Ramp step 4 (ΔE 2.74)                   | Token, **no** merge suggestion        |
| `#FFFFFF` | 5    | raw                   | Page and button text                    | Token                                 |
| `#E4572E` | 1    | raw                   | Inside "Hero illustration"              | Excluded as noise                     |

The merge threshold must sit between 0.43 (largest near-duplicate) and 2.43 (smallest ramp step). **Decide:** the exact value, for example 1.0.

### Spacing, radius, type, shadow

| Kind      | Values (uses)                               | Planted trap                  |
| --------- | ------------------------------------------- | ----------------------------- |
| Gap       | 16 (10), 24 (4), 32 (2), **15 (1)**         | 15 is a near-duplicate of 16  |
| Padding   | 12 (4), 24 (20), 64 (2)                     | None                          |
| Radius    | 8 (8), 999 (4), **7 (1)**                   | 7 is a near-duplicate of 8    |
| Font size | 48, 20, 16, 14, **15 (1)**                  | 15 px stray between 14 and 16 |
| Shadow    | `0 4 12 rgba(0,0,0,.08)` (7), **`.10` (1)** | Near-duplicate shadow         |

**Decide:** the noise rule. "Exclude anything used once" removes `#E4572E`, which is right. It also hides gap 15, radius 7, the 15 px text and the `.10` shadow, which are strays a developer should see as merge suggestions. Options: exclude single-use _colors_ only, exclude single-use values only when nothing is nearby, or exclude by layer context (inside a frame named like an illustration).

## name-torture.json

Hand-written. Copy to `src/core/__fixtures__/name-torture.json`.

| Style name             | Type                   | Value     | Expected CSS name                                                        |
| ---------------------- | ---------------------- | --------- | ------------------------------------------------------------------------ |
| `Primary/500`          | Fill                   | `#3B5BDB` | `--primary-500`                                                          |
| `primary-500`          | Fill                   | `#12B886` | `--primary-500-2`, flagged as a conflict, with a `/* renamed */` comment |
| `Button / BG 🔥`       | Fill                   | `#E03131` | `--button-bg`                                                            |
| `Text—Muted` (em dash) | Fill                   | `#868E96` | `--text-muted`                                                           |
| `2xl Display`          | Text, Inter Bold 40/48 | —         | **Decide:** for example `--display-2xl` or `--typography-2xl-display`    |

Which of the two `primary-500` tokens keeps the plain name is decided by order in the file: the first one found wins.

## blank.json

Hand-written. Copy to `src/core/__fixtures__/blank.json`. One page with one empty frame.

Expected: zero tokens, no error, and the export is an empty `:root {}` block, or nothing. **Decide** which.

## Dogfood (HNDFF.tkn)

Fetch your HNDFF.tkn file without `depth` and save it as `src/core/__fixtures__/dogfood.json`. Expected results are in the plan's prediction: text styles named, colors as Raw, Code panel dark values as extra strays.

## Huge

Deferred to Phase 5. It will be generated by a script from `messy-handoff.json`.
