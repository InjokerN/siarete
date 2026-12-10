# 指南 02：Metal Forming & Mold Fees `/resources/metal-craft-guide/metal-forming-mold-fees`

页面标题：Metal Forming & Mold Fees
副标题：Stamping, die-casting, and what tooling actually costs
摘要：Two ways to turn a drawing into a metal body — and why the tool that makes it is a separate purchase, priced once and used many times.
日期：2026-10-21 / Deep dive · 02 of 06 / Deep dive 02 · Tooling & production

## 侧栏目录
1. Two ways to move metal
2. What the die actually is
3. What the mold fee is made of
4. Why the fee doesn't scale
5. What each path lets you draw
6. How long a tool actually lasts
7. Why our tooling lasts longer
8. Who owns the tool

## 页头注释
Part of the manufacturing guide. No mold fee figures are published here — the structure is what matters, and the number belongs on your quotation.

## The short answer
A mold fee is not a markup on your order. It is the price of a physical object — a block of hardened steel with your design cut into it — that is made once and used for every unit you will ever order. That single fact explains why the fee is quoted separately, why it does not fall when you double the quantity, why it is charged again when the artwork changes, and why the question of who owns it matters more than the number on the line.

## 01 · Process — Two ways to move metal
Every custom metal piece starts as either a flat sheet that gets deformed, or a cavity that gets filled. Stamping pushes a blank between a punch and a die; the metal flows into the shape and keeps its thickness. Die-casting injects molten zinc alloy into a closed steel mold; the part takes the shape of the cavity and is ejected when it solidifies.

The choice is usually made by the drawing, not by the price. A design that is essentially a plate with relief — a pin, a badge, a tag — belongs to stamping. A design that is a small sculpture with depth, hollows and curved sides belongs to casting. Trying to force one into the other process is where most avoidable tooling cost comes from.

图示：Stamping press and die-casting mold, simplified — Stamping deforms a sheet between a punch and a die. Die casting fills a closed cavity with molten alloy. — STAMPING: punch / die / Sheet stays the same thickness; shape comes from relief. — DIE-CASTING: cavity / Melt fills the cavity; thickness comes from the wall. — Simplified section through each process. Stamping shapes a sheet; casting fills a cavity. The tool has to do a different job in each case.

The consequence for tooling is immediate. A stamping die is a punch-and-die pair that has to survive impact thousands of times without its edge rolling over. A casting mold is a cavity that has to survive heat, pressure and abrasive alloy without its surface eroding. Two different tools, two different failure modes, two different maintenance routines.

## 02 · Tooling — What the die actually is
Buyers picture a die as one solid block. It is an assembly. A stamping die is a stack of plates: the upper shoe carries the punch, the stripper holds the sheet flat while the punch enters, the die block contains the cavity, and the lower shoe sits on the press bed. Guide pillars keep the two halves aligned to a few hundredths of a millimeter, stroke after stroke.

图示：Tooling, before assembly. / Layers of a stamping die — A stamping die is a stack: upper shoe, punch plate, stripper, die block and lower shoe, held in line by guide pillars. — upper shoe / punch plate / stripper / die block / cavity / lower shoe / Guide pillars keep both halves in line. The cavity is an insert, not the whole block. — Exploded view of a single-station stamping die. A casting mold has the same logic with two halves, plus slides, runners and ejector pins.

This is why a small change to the drawing can cost real money. Moving a line by 0.2 mm is a file edit; moving it in hardened steel means re-cutting the cavity, re-making the electrode, and re-fitting the shut-off. The fee follows the steel, not the drawing.

Relief levels are tooling stations — A single-level design needs one forming surface. A two-level design — a raised border around a recessed field — needs a second strike or a second station. A sculpted, multi-level relief needs more. When a quote for the "same" badge comes back noticeably higher, count the levels before questioning the price.

## 03 · Cost — What the mold fee is made of
The fee is an engineering job, not a material purchase. Steel is a minority of it. Most of the money is machine hours and skilled handwork, which is why a tool cannot be discounted the way a production run can — there is no material substitution that makes it cheaper without changing what you get.

费用构成：
- Design & CAM programming — 10–15% — Turning the artwork into toolpaths, electrode drawings, and a machining plan.
- CNC machining — 30–40% — Roughing and finishing the cavity. This is the largest single line in most tooling quotes.
- Electrodes & EDM — 15–25% — Burning the detail a cutter cannot reach. Electrodes are consumed, so they are quoted as material.
- Steel & heat treatment — 10–20% — The block itself, plus hardening and tempering. Smaller than most buyers expect.
- Fitting & trial shots — 10–15% — Matching the shut-off surfaces by hand, then T1 and T2 trials until the part is right.
- Polish & logistics — 5–10% — Cavity polishing, marking, and moving a heavy block of steel to where it will live.

Typical split for a small-part tool, not a fixed formula. Shares move with cavity count, relief depth and how much hand-fitting the geometry demands.

This is also where two quotes for the "same" die quietly diverge. One shop runs three EDM passes and fits the shut-off by hand; the other runs one pass and relies on the machine. One hardens the cavity and tempers it; the other skips the step because it adds a week. Both produce a tool that works on the first day. They stop being comparable somewhere in the second year — which is the subject of sections 06 and 07.

## 04 · Economics — Why the fee doesn't scale
A mold fee is a fixed cost. It is paid once, before the first good part exists, and it does not care how many parts follow. The arithmetic is simple: cost per unit equals the tooling divided by the quantity, plus the piece price.

公式：cost per unit = tooling / quantity + piece price — Only the first term moves. Doubling the order halves the tooling share; it does not touch the piece price. That is why the same fee feels enormous on a first sample order and irrelevant on a repeat order ten times the size.

图示：Tooling share of unit cost against order quantity — The tooling share falls quickly at first and then flattens towards the piece price as quantity rises. — piece price only / 1× / 2× / 5× / 10× / tooling share of unit cost / order quantity — Shape of the curve, not a price list. The share collapses fast, then flattens — and the flattening is where the fee stops mattering.

对照表（Quantity / Tooling share / How it reads on the invoice）：
- 1× / 100% — Tooling can exceed the value of the goods.
- 2× / 50% — Still a visible line on the invoice.
- 5× / 20% — Comparable to a plating or packaging upgrade.
- 10× / 10% — A detail, not a decision.
- 20× / 5% — Effectively part of the setup cost.

The practical consequence: a tool is expensive only if you never reorder. A program that runs three seasons pays for its tooling several times over, and the second order carries no fee at all. When you compare suppliers, compare the cost of the first order plus the reorders — not the tooling line in isolation.

## 05 · Design — What each path lets you draw
The two processes are not interchangeable, and the differences are geometric rather than aesthetic. If a design needs a paper-thin edge, it cannot be cast. If it needs a hollow that would trap the part in the mold, it cannot be stamped without extra slides or a redesign.

限制对照表（Constraint / Stamped / Die-cast / Why）：
- Body thickness — 0.8–1.2 mm typical / 1.2–2.0 mm typical — Casting needs wall thickness for the melt to flow before it freezes.
- Edge character — Sharp, cut edge / Rounded by draft — A cast part has to release from the cavity, so vertical walls lean.
- Relief levels — Two or three / One level, with draft — Each stamped level needs another strike or station; casting forms all heights in one shot.
- Undercuts — Not possible / Possible with slides — A slide costs money but lets the part keep a shape that would otherwise lock in the mold.
- Fine metal lines — 0.2 mm and up / 0.3 mm and up — Melt does not fill a hair-thin groove reliably, and the cavity erodes there first.
- Tool wear driver — Impact and sheet hardness / Melt temperature and abrasion — The two tools fail for different reasons, so they are maintained differently.

In practice the decision is made in the first sketch. Flat with relief, sharp edges, fine line work: stamping. Dimensional, thick, curved, with hollows: casting. A design that sits between the two — a thick body with fine engraved detail — usually resolves as casting plus a stamped insert, or as stamping with a simpler silhouette.

## 06 · Durability — How long a tool actually lasts
Tool life is quoted as a range, never a number, because it depends on what the tool is asked to do. Sheet hardness, relief depth, press condition, lubrication and the maintenance interval all move it. A die that runs thin brass with shallow relief will outlast a die cutting deep relief in stainless by a wide margin — same supplier, same steel.

What matters more than the headline figure is the order in which a tool degrades. Precision does not collapse; it drifts, and it drifts in a predictable sequence.
- 01 Edge sharpness goes first — The cut edge rounds and the crest of the relief softens. Parts still pass, but the line looks heavier and the highlight along it widens.
- 02 Fine detail follows — Small type, thin separations and tight corners lose definition. This is the change buyers notice first, because it is the one they approved on a sample.
- 03 Flatness drifts — The face is no longer perfectly level. Enamel sits unevenly, plating shows a wave, and polishing takes longer to reach the same result.
- 04 Dimensions move last — Overall size and hole positions drift outside tolerance. By this point the tool has been visibly ageing for a long time.

Two tools can both be described as "a die" and behave completely differently at this stage. One still holds the fine separations after a long run; the other has already rounded them, and the enamel that used to sit in a crisp channel now sits in a soft one. The part still functions. It just no longer matches the sample anyone approved.

Maintenance is part of the life — Polishing the cavity, re-fitting the shut-off, replacing ejector pins and re-cutting worn inserts all restore precision. A maintained tool can run far past its nominal life; an unmaintained one drifts early and is then blamed on the design. Ask for the maintenance interval and the log, not just the expected shot count.

## 07 · Our workshop — Why our tooling lasts longer
A longer tool life is not a promise made at the end of a quotation. It is a set of decisions made before the first cut, most of which are invisible in a photograph of the finished die. These are the five we hold ourselves to, and each one has a specific effect on how slowly the tool loses precision.

- 01 The steel grade and hardness are written down — Cr12MoV or SKD11 for stamping dies, H13 for casting molds, hardened and tempered to a stated range. A tool cut from mild steel and left soft is faster to make and cheaper to quote — and it starts losing detail early.（Effect: Slower wear at the edge and the crest.）
- 02 Heat treatment happens before the last cut — Vacuum hardening, stress relief, then finishing. If a cavity is hardened after it is finished, it moves — and the geometry you approved is no longer the geometry in the steel.（Effect: The cavity holds the dimensions it was cut to.）
- 03 Fit and surface finish are part of the build — Guide pillars and bushings matched to clearance, EDM in rough and fine passes, cavities hand-polished. Play between the halves grinds them against each other and generates the wear particles that accelerate clearance growth.（Effect: Less movement, less debris, slower drift.）
- 04 Trial shots are measured, not just looked at — T1 and T2 shots with first-article dimensions recorded, shut-off surfaces adjusted until the part closes cleanly. A die that flashes is a die that is damaging itself on every stroke.（Effect: A clean shut-off from the first production run.）
- 05 Wear parts are inserts, and maintenance is scheduled — The surfaces that wear are replaceable inserts rather than the whole cavity, and re-polishing is scheduled by shot count with a log kept per tool. Restoring a tool is cheaper and more accurate than living with a worn one.（Effect: Precision is restored, not slowly lost.）

The difference shows up as time, not as a specification. The first re-polish comes later. The fine lines in the artwork survive more cycles before they soften. The shut-off stays clean, so parts stop needing de-flashing by hand. And when the tool does need work, replacing an insert restores the geometry instead of accepting a worn cavity.

It also shows up in what we can hand over. Every tool has a record: steel grade, hardness, cavity count, the maintenance interval, and the first-article dimensions measured at T1. Those numbers are what make a claim about tool life checkable rather than rhetorical — for us and for anyone else quoting you.

A question that separates quotes — Ask any supplier for the steel grade and the cavity hardness of the tool they are quoting. If the answer is vague, the claim about durability has nothing behind it — because those two values decide how fast the edge rounds, long before any marketing sentence does.

## 08 · Ownership — Who owns the tool
In most contracts the party that pays for the tool owns it. The complication is that ownership is legal while possession is physical: the tool lives in a factory, on a shelf, in a rack with hundreds of others. What you actually own is a right to have it used, maintained, and — if you leave — handed over.

流程四阶段：
- Quote — Agree what the fee covers, whether it is one-time, and whether it is refundable against a volume commitment.
- Tool built — Approve the T1 part and record the dimensions. This becomes the reference for every later inspection.
- First run — Confirm the storage terms, the maintenance interval, and who pays for wear-related repair.
- Reorder — No new fee, but check the reorder minimum and whether the tool has been maintained since the last run.

"Free tooling" is the phrase to slow down on. It usually means one of three things: the fee is amortised into the unit price, so you pay it anyway; the fee is waived only against a volume commitment you may not reach; or the tool is not yours, so it cannot travel with you if you change suppliers. None of these is automatically bad — but each one should be named in the contract rather than discovered later.

六个关键问题：Is the mold fee one-time, and does it appear as a separate line on the invoice? / How many cavities, and is the stamping die single-station or progressive? / Which steel grade, and what hardness is the cavity taken to? / Are trial shots included, and how many rounds before an extra charge? / If the artwork changes, what is re-cut and what has to be rebuilt? / Who owns the tool, where is it stored, and what is the reorder minimum?

A supplier who answers all six without hesitation is telling you something about how the tool will be treated in year three. One who deflects is telling you the same thing.

## The decision
- Flat with relief, sharp edges, repeat orders. — Stamp it, and treat the die as an asset you will use for years.
- Dimensional, thick, sculpted, short run. — Cast it, and accept that the tool cost sits heavily on the first order.
- Unsure which one the drawing wants. — Send the artwork before the quantity — the shape decides the process, and the process decides the fee.
- If you already have a quotation with a tooling line on it, send it over. Reading where the money went is usually faster than starting the brief again — and it tells you whether the tool you are paying for will still hold your artwork in three years.

## 页尾
- Put this into practice: Browse the product range
- Previous deep dive ← Soft vs. hard enamel
- Next deep dive → Color matching & artwork
