# 指南 03：Color Matching & Artwork Standards `/resources/metal-craft-guide/color-matching-artwork`

页面标题：Color Matching & Artwork Standards
副标题：Pantone codes, the proof you sign, and what ΔE can and cannot tell you
摘要：Color is not agreed on a screen. It is agreed on a code, printed on a proof, signed before production — and measured afterwards to check that nothing drifted.
日期：2026-10-21 / Deep dive · 03 of 06 / Deep dive 03 · Design & color

## 侧栏目录
1. Screen color is not pigment
2. The file that survives production
3. Pantone is the working standard
4. The proof is where color is agreed
5. ΔE is a check, not an agreement
6. When the number and the eye disagree
7. What to send, what comes back

## 页头注释
Part of the manufacturing guide. Nothing on this page is judged from a screen — that is the whole point of it.

## The short answer
Color is not approved on a screen, and it is not approved by eye. It is approved as a set of Pantone codes printed on a proof, signed before production starts — because a code is the one thing in the conversation that does not change when the monitor, the lighting or the person looking at it changes.

## 01 · Perception — Screen color is not pigment
The same color code passes through three completely different physical systems before it reaches a finished pin, and each one changes the result in its own way.
- On your screen — Emissive light, gamma-corrected, sitting inside a bright interface.
- On the Pantone chip — Reflective ink printed on coated paper, viewed under one light.
- On the finished part — Reflective enamel over metal, seen under whatever light it is worn in.

A screen emits light; enamel reflects it. A screen has a fixed white point and a fixed gamma; the room around you does not. And between the screen and the finished part sits a metal body whose own color is part of the result: the same enamel over brass, over zinc alloy and over aluminum is not the same enamel, and a light or pastel mix will show the substrate far more than a dark one does.

This is not a supplier failing to try hard enough. It is a mismatch between two media, and no amount of care closes it. What care can do is move the agreement onto something that does not depend on either medium — which is where the Pantone code comes in.

Why this page has no color swatches — A swatch on this page would be rendered by your screen, in your room, at your brightness — the exact conditions the article says cannot be trusted. The diagrams here show structure and sequence, never color. Any color judgement has to happen on a chip and on a cured sample.

## 02 · Artwork — The file that survives production
Most color disputes are not color disputes. They are file disputes that surface later, when a line is too thin to hold enamel or a font has quietly changed shape on someone else's machine. A production-ready file is not a beautiful file; it is a file with no remaining decisions in it.

图示：A production-ready artboard, annotated — An artboard at 1:1 with a trim line, a safety margin, one closed path per color, and outlined type. — 1:1 · REV A / trim line / safety margin / one closed path per color / type outlined / no gradients or effects — The metal between color areas is a gap in the geometry, not a stroke. — What a production file looks like before anything is quoted from it.

文件规则：
- Vector, 1:1, with real dimensions — A file drawn at 1:1 removes one class of error before it starts. Scaled artwork invites scaled line weights, and a 0.2 mm line that becomes 0.15 mm after scaling is no longer a line the process can hold.
- One closed path per color — Every color area is a closed shape, separate from its neighbors. The metal between them is not a stroke you draw — it is the space the die leaves behind, so the gap has to exist in the geometry.
- A Pantone code on every area — Not a hex value, not an RGB triplet, not "the blue from the website". Each shape carries a Pantone code, and the count of codes is the color count that gets quoted.
- Text outlined, not live — Fonts get substituted, weights get lost, and a re-flowed line changes the metal around it. Convert type to outlines, then check the smallest stroke against the process minimum.
- No gradients, halftones, shadows or transparency — Enamel is a solid color in a cell. Anything that depends on a smooth transition has to become print, a dome, or a different design — and that decision belongs before the tool is cut, not after.
- Front and back registered to one origin — Double-sided parts are checked against each other. If both faces are drawn from the same center line and the same trim, alignment is a measurement; if they are drawn separately, it is a hope.

## 03 · Standard — Pantone is the working standard
In a metal workshop, color is not matched to a file. It is matched to a Pantone code, and that code is the reference the whole shop organizes around: the mixing bench, the sample room, the inspection bench, and the reorder two years later all read from the same number.

调色四步：
- 01 The code comes in — Not a screenshot, not a hex value, not "a warm red". A Pantone number, because that is the only part of the brief that survives being emailed, printed, and read by someone mixing pigment at seven in the morning.
- 02 A formula comes out — The enamel supplier's mixing formula for that code, weighed on a scale rather than eyeballed. This is the step that turns a reference into something repeatable — and it is why the formula, not the code alone, is what gets recorded for the reorder.
- 03 A drawdown is cured — A patch of the mixed enamel is applied to the same substrate the part will use, then cured. Wet enamel is not the final color; it darkens and shifts as it sets, so the comparison happens after curing, never before.
- 04 It is compared, adjusted, and written down — The cured patch is held against the chip under D65. Small pigment additions follow until the two read as the same color. The formula that produced the match is written into the record, so the next batch starts from it instead of starting over.

The code is a reference, not a recipe, and being honest about that is what makes it usable. A Pantone chip is ink on coated paper. Enamel is pigment in a binder over metal. They can be brought close, and a good mixing bench brings them very close — but the code fixes the intention, while the substrate, the enamel thickness and the finish decide the result.

Three practical consequences follow. Codes in the metallic range cannot be reproduced as flat enamel at all — they need a metallic base or a plated field, and a proof should say so rather than quietly substituting. Pastel and light mixes sit closer to the substrate and shift more than dark ones. And a chip that has been sitting in a window for a year is no longer a reference, which is why the book gets replaced rather than trusted indefinitely.

## 04 · Agreement — The proof is where color is agreed
This is the step that decides whether the finished part is right, and it happens before any metal is cut. The proof we send back is not a picture of the design. It is the design with every color area numbered and its Pantone code listed beside it, plus the color count, the substrate and the plating. The client confirms the codes — not the impression — and production starts after that confirmation.

图示：A color proof with numbered areas and codes — Each color area on the artwork is numbered and matched to a Pantone code in a legend, with a sign-off line at the bottom. — PROOF · 1:1 · REV A / 01 / 02 / 03 / Client confirms codes · date / COLOR LEGEND / 01 · PANTONE 186 C / 02 · PANTONE 872 C / 03 · bare metal / 4 colors · brass · gold plating — The proof is the agreement: numbered areas, a code for each, and a line for the client to confirm.

色卡图例：01 PANTONE 186 C / Field — Flat enamel. Reproducible as drawn. / 02 PANTONE 872 C / Accent — Metallic. Needs a metallic base — flat enamel will read duller. / 03 Bare metal / Border — No enamel at all. This is the plating color, not an ink. / 04 PANTONE 423 C / Background — Dark field. Substrate shows through less, so it holds closer.

Why this step removes the error the client is actually worried about: once the agreement is a list of codes, there is nothing left for a monitor, a phone photo or a tired pair of eyes to disagree with. Two people in two countries can read the same proof and be confirming the same thing. The conversation moves from "does it look right" to "is 186 C the red you mean", and the second question has an answer.

四道关卡：
- 01 File check — Locks: Color count, line weights, text, spot assignments. Leaves: Everything else — no color is fixed at this point.
- 02 Proof sign-off — Locks: Every Pantone code, area by area, in writing. Leaves: The physical match, which is proven at the next gate.
- 03 Press-side mix — Locks: The cured color against the signed proof. Leaves: Drift between batches.
- 04 Batch check — Locks: Drift, measured against the approved sample. Leaves: Nothing. This is the record that closes the loop.

## 05 · Measurement — ΔE is a check, not an agreement
ΔE is the distance between two colors in a color space. It is a genuinely useful number, and it is also the most misused one in this trade — because a ΔE value on its own does not describe anything. It describes a difference under a set of conditions, and if the conditions are not stated, the number cannot be reproduced or argued with.

图示：Approximate perception bands for ΔE00 — Four bands from zero to above three, labelled by how visible the difference is, with no color fills. — 0 / 1 / 2 / 3 / ΔE — Indicative bands for ΔE00. The formula and conditions must be stated with the number. Bands describe perception, not acceptance. They are a guide for a conversation, not a specification on their own.

感知区间：0–1 not visible — Most people cannot see a difference without a reference beside it. / 1–2 trained eye — Visible to someone who compares color for a living, side by side. / 2–3 side by side — Visible to anyone once the two parts are held next to each other. / 3+ another color — Reads as a different color, not a variant of the same one.

Two formulas are in common use. ΔE*ab from 1976 is a straight Euclidean distance; ΔE00 from 2000 corrects for the fact that the eye is more sensitive to some directions in color space than others. For the same pair of samples, ΔE00 usually returns a smaller number than ΔE*ab — so "≤ 1.5" means two different things depending on which one is being quoted, and neither is meaningful without the rest of the conditions.

五个必要条件：The formula — ΔE*ab (1976) or ΔE00 (2000). The same number is not the same difference. / The illuminant — D65 is the reference; tungsten or a phone torch will answer differently. / The observer — 10° standard observer, not 2°. / The geometry — 45/0 or an integrating sphere, with specular included or excluded. / The spot — a flat enamel field, away from metal lines, edges and curvature.

This is why we do not publish a single ΔE threshold as the definition of a correct color. What we stand behind is narrower and more useful: the Pantone code on the signed proof, on the stated substrate, matched by the recorded formula, with a cured sample kept as the reference. ΔE is used to check drift between batches and to settle a disagreement with a number instead of an opinion — not to replace the reference that was agreed.

The honest version — A measurement can pass while the eye still objects, and a measurement can fail on a part that looks right. That is not a reason to stop measuring — it is a reason to measure the same way every time, and to keep the signed sample as the final arbiter.

## 06 · Limits — When the number and the eye disagree
Four situations come up often enough to name. None of them means the measurement is wrong or the eye is wrong; they mean the two are answering slightly different questions.
- Metamerism — Two samples match under D65 and separate under the warm light of a shop. Their spectral curves differ even though their coordinates agree — enamel pigment and Pantone ink are not the same chemistry.
- Area effect — A 2 mm dot and a 20 mm field of the same mix do not read the same. Small areas look deeper and more saturated, which is why a color approved on a large patch can look wrong once it is used for a thin rule.
- Gloss — Hard enamel is polished and reflects the room; soft enamel scatters light. Same pigment, different appearance — and an instrument with specular included will report a different number for each.
- Adjacency — The same enamel beside gold plating and beside silver plating does not look the same. The metal is part of the composition, not a neutral frame around it.

The practical response to all four is the same: judge color under the light the part will actually be seen in, on the actual substrate, at the actual size. A color that only matches on a 50 mm patch under a lab lamp has not been approved for a 3 mm line on a pin.

## 07 · Handover — What to send, what comes back
The whole system only works if the handover is complete. These are the two lists worth checking before a project starts — the first on your side, the second on ours.

What to send：Vector artwork at 1:1, with dimensions on the drawing. / One closed path per color, each carrying a Pantone code. / Type converted to outlines. / The color count, stated explicitly. / The intended substrate and plating — brass, zinc alloy, gold, silver, antique.

What comes back：A proof with every color area numbered and its code listed. / A note on any code that cannot be reproduced in enamel, with the nearest alternative. / A physical sample of the approved colors before the bulk run. / The mixing formula recorded against your design, for the reorder.

If a supplier starts production before you have confirmed the codes in writing, the color conversation has already been lost — whatever happens afterwards is a discussion about who remembers what, and memory is not a reference.

## The decision
- Approve codes, not impressions. — A screen can show you an idea; only a code can be confirmed by two people in two places.
- Treat the proof as part of the order. — The signed color list is the document the whole batch is checked against.
- When the eye and the number disagree. — Go back to the signed sample, under the light the part will live in — not to the screen, and not to the argument.
- If you already have artwork, send it before the quote. Checking the color count and the line weights takes minutes, and it is the cheapest moment in the project to find out that a color cannot be reproduced in enamel.

## 页尾
- Put this into practice: Browse the product range
- Previous deep dive ← Metal forming & mold fees / Next deep dive → Plating & durability
