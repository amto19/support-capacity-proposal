# Visual refresh spec

Running list of design decisions for Claude Code. Based on direction C (Friendly). The design to match is the file design-reference.html in this repo (open it in a browser; it also lives at https://claude.ai/artifact/Ms5CjmK5DRHGSPmdUEYrHc). It shows both screens, switched with Plan and Summary at the top. Ignore the page heading and the Plan and Summary switch above the design itself, which are only for viewing. Where the file and this spec differ, use the file for how it looks and this spec for behaviour and wording. The button order, action bar, saved state and tertiary button (see "Buttons and action bar") are newer than the file, so this spec wins for those. Build one screen at a time (plan screen first, then summary). Do not change the arithmetic, the rules or any other behaviour. Update only the tests that check changed copy; all other tests must keep passing. Anything not listed here stays as it is, restyled to match.

## Rules that must not change

- Dashed outline means projected hours. Projected bar segments are the task colour mixed about 40% with white, plus a dashed outline.
- One muted colour per task. Red is used only for hours past 160, with an "N over" label.
- Both bars use a fixed 200-hour scale, so space is reserved after the 160 point, but it is empty and has no visible track, so each bar appears to stop at 160. The Today bar always looks the same. Only when the plan goes over 160 does the Proposed bar grow into the reserved space (the red part is capped at the edge of the scale), and a line appears at the 160 point on the Proposed bar only (not on Today), labelled "160 hours: the team's total" on the left of the line. The "N over" label sits just right of the line and shows the true number. The red part normally falls on the last projected hours, not on a task that exists today.
- Source tags stay: Baseline (solid), Estimate (dashed), Measured results ("None yet").
- Errors never rely on colour alone. Keyboard operation and visible focus stay. The table appears only when the plan fits.

## Look

- Font: Plus Jakarta Sans, self-hosted with the @fontsource package, so the app makes no outside font request.
- Colours (beige and teal colourway): accent Excel green #217346 (sliders, primary buttons, focus, chip, links), accent soft #dcebdf, page background soft beige #f2ece0, cards warm off-white #fbf8f2, fill #eee7d8, text #2a2823, muted text #6b665a, card line #ddd5c3, input border #8f876e, bar track #e6dfce, dashed outline #4a4638. Over-160 red is a dusty rust, #b44a35 (the "N over" label and the red part of the bar). Page chrome outside the design uses #f4efe5.
- Task colours, a limited palette of dusty teal and green with no warm colours: triage #86b0b2 (dusty teal), coaching #c6dcda (pale teal), quality #d9e8bd (pale lime), exceptions #5f9a7a (deeper sage green), knowledge base #b0d283 (lime). Projected parts keep the rule: the task colour mixed about 40% with white plus a dashed outline. The faded exceptions and faded knowledge base must stay clearly different from each other..
- Corner radii (same as option A): cards 12px, inputs and small boxes 8px, buttons 9px, bars 8px, swatches 4px, tags 6px. The pill is fully round. Slider thumbs are circles.
- Card shadow: 0 1px 2px rgba(90,70,30,.06), 0 6px 18px rgba(90,70,30,.08). Card padding 24px. Gap between cards 22px.
- Sliders: 10px track, 26px thumb, accent fill. Bars 38px tall.
- Text sizes: page title 17px medium weight (500). Headline sentence about 18 to 21px semibold, max about 58 characters wide. Section headings ("Your plan", "What changes", "The proposal" and the rest) are 17px on the plan screen and 20px on the summary screen, at weight 700 (bold), on both screens. This includes the table heading, so every heading uses the same weight.

## Plan screen layout

- Two columns on wide screens: plan card on the left (about 370px), bars and table on the right. One column when the container is under about 860px.
- The left card stretches to the same height as the right column. The "Your case for this plan" box fills the remaining height and is not resizable.
- "Not yet assigned" box: very faint fill, no outline, 14.5px, muted label, slightly bolder number.
- Numbers are not shown inside the bar segments. The legend and table carry the figures. Bar order, the same in both bars: triage, coaching, quality, exceptions, knowledge base. In the Proposed bar all the projected (dashed) parts sit together at the end, in this order: extra exceptions, extra knowledge base, not yet assigned. The legends follow the same order. Table rows follow the same order as the bars (triage, coaching, quality, exceptions, knowledge base, not yet assigned). Table rows are not highlighted.
- The conflict message sits under the fields.
- Spacing: the first field ("Proposed triage hours") sits close under the "Your plan" heading, about 12px, with no extra spacer.
- The table heading lines up with the "What changes" heading. The table's hairlines run slightly wider than the text, and the text stays aligned with the card's text.
- Source cards ("Where the numbers come from"), the unknowns card and the buttons keep their positions below the two columns, restyled to match.

## Copy

- Headline: "With the below plan, up to N hours a week could be released from triage through AI assistance, freeing time for exceptions and the knowledge base." The second half is dropped when no extra hours are assigned. At 0 released: "With the below plan, no hours would be released from triage."
- Under the headline: "This is a projection based on an internal estimate. No measured results exist yet."
- "What changes" subtitle: "Distribution of the team's weekly hours, 160 in total".
- Textarea label: "Your case for this plan". The helper line ("Optional. In your own words...") is removed. Empty summary line: "Nothing entered".
- Over state message: "N hours too many. Lower the extra hours above." The error box has a soft blush fill #f8e7e0, a 1px border #dfb09f and dark rust text #6e2a1c. It has an error icon beside the text, so it does not rely on red alone.
- Status chip: "For discussion" (not "Draft", which can be confused with a saved draft).
- Save button: "Save". After saving, the button shows a "Saved" state and the message "Saved on this device." appears beside it. The word "draft" is not used anywhere in the interface; use "proposal".
- Voice: the manager is the reader of the plan screen, so the plan screen never refers to "the manager" in the third person. The Baseline source card reads "baseline-1, supplied on 8 January 2027. A planning input, not measured telemetry." The summary footnote may still say "supplied by the manager" because its readers are her team and boss.
- Note under the knowledge base field: "Writing skills for this work haven't been assessed yet." It must stay beside that field. The brief wants the skill-coverage gap visible in context without implying the work is staffed or feasible.
- Estimate source card: "Internal planning estimate, 11 January 2027. Projects triage at 48 hours a week instead of 72, with AI assistance. No pilot has validated it." (Same wording on both screens.)
- Buttons: see "Buttons and action bar" below. Footnote on the summary: "Based on baseline-1 (supplied by the manager, 8 January 2027) and an internal planning estimate (11 January 2027). Not measured."
- Unknowns list (headed "What we don't know yet" on the plan screen and "What we still need to find out" on the summary), five lines in this order: "No pilot has tested whether AI-assisted triage can take triage from 72 to 48 hours." / "The baseline is a planning figure, not tracked time." / "Writing skills for knowledge-base work haven't been assessed, so staffing and feasibility aren't assumed." / "There is currently no reliable cost data, so no cost figures are shown." / "There is no evidence of actual time saved yet."

## Summary screen

- Title: "Support team capacity proposal" (the same as the plan screen, no "review summary" suffix), with the "For discussion" chip.
- The proposal text is split into two short lines so it is easy to scan: the projection ("As a projection, assuming AI assistance, triage could take 48 hours a week instead of 72, releasing up to 24 hours.") on the first line, where the hours would go on the second (a small gap between them). Words at medium weight (500), key numbers (the triage hours, the hours released, and the three split figures) in bold (700). 16px with a line height of about 1.55, up to about 90 characters wide, so the first line does not leave a lone word on the second line. It is real text, never an image.
- The proposal sits inside one box, with the "Proposal for discussion. This has not been approved. No roles or live work have changed, and no savings have been measured yet." notice along the bottom of the same box, on the same very faint fill as the "Not yet assigned" box so it does not blend into the page background. Its text and icon use the accent green (#217346), the same as the slider fill. Section heading: "The case for this plan". (Unconfirmed: this is my reading of the mark-up.)
- Spacing under headings on the summary screen: 14px between a heading and the body text that follows it ("The proposal", "The case for this plan", "What we still need to find out", and the table heading), and 8px between a heading and a grey line under it ("Where the hours would go"). Previously it was 4 to 10px, which felt tight.
- Line under the "Where the hours would go" heading: "Distribution of the team's weekly hours: 3 Support Specialists and 1 Team Lead, 160 hours in total." It does not repeat "today and proposed", because the bar titles already say that.
- When no hours are released, the proposal reads "Triage would stay at 72 hours a week, so no hours would be released. Nothing else changes." When no extra hours are assigned, the second line reads "None of them has been assigned yet."
- The dashed-outline note (no asterisk, because the summary has no sources section to link to) appears only when the bars include dashed parts. Table row height matches the reference.

## Buttons and action bar

- Three button styles. Primary: solid accent green (Save). Secondary: outline with an accent-soft hover ("Review summary" on the plan, "Back to edit" on the summary). Tertiary: a bold, near-black ghost button with no border or fill, a soft tint on hover and a visible focus ring, used only inside message and dialog boxes (for example "Try again").
- Order: Save is the primary button on both screens and is always first (left), in the same position on both. The navigation button is second: "Review summary" on the plan, "Back to edit" on the summary.
- The action bar is fixed to the bottom of the screen while scrolling, on both screens, with the card background, a thin top border and a soft shadow. The page has bottom padding and scroll-padding-bottom so the last content and keyboard focus are never hidden behind it. It stays compact on narrow screens.
- "Review summary" while the plan is over 160 is aria-disabled (focusable, does nothing when activated), is linked to the "N hours too many" message with aria-describedby, and shows the visible line "Lower the extra hours first" beside it.
- Saved state: after saving, Save becomes a pale green "Saved" button, with no tick (the tick is only on the message beside it). Any edit on the plan returns it to "Save". One shared component and one saved state serve both screens, so the summary shows "Saved" when the plan is saved. There is no separate info box.
- Failed save: "Your proposal couldn't be stored on this device. Your entries are still here." in the error box, with a tertiary "Try again" button.
- Loading: skeleton blocks use the bar track colour #e6dfce, pulsing gently to the card line colour #ddd5c3 (about 1.6s a cycle), static with reduce motion, with the text "Loading the team's baseline…".

## Motion and states

All motion is quick (150 to 250ms) and switches off when the person has "reduce motion" set (one rule: `@media (prefers-reduced-motion: reduce){*,*::before,*::after{transition:none!important;animation:none!important}}`). Keyboard use and visible focus rings must keep working. Copy these values exactly; do not invent others.

- **Bars:** each segment's width animates, `transition: width .25s cubic-bezier(.2,.7,.2,1)`. To make that possible the bar is not rebuilt on every change. Each bar always has two slots per task (normal and over 160), even at 0 width, so the same elements are kept and only their widths and classes are updated. Empty slots have no right border (class `z`), and the first and last visible slots get the rounded ends (classes `first`, `last`). The legend text, "160 hours" label and "N over" label are updated in place.
- **160 line:** always present on the Proposed bar but invisible; it fades in with `opacity .2s ease-out` when the plan goes over. The "160 hours: the team's total" and "N over" labels fade in once (`fadein .2s ease-out`) when they first appear, and are updated in place after that so they do not flicker while dragging.
- **Sliders:** on hover the thumb gets a soft halo, `box-shadow: 0 0 0 7px` accent at 16%; while pressed the thumb scales to 1.1; both with `transition: box-shadow .15s, transform .15s`. Keep the 3px accent focus ring.
- **Number boxes and the text area:** hover turns the border accent green; focus keeps the accent border and adds `box-shadow: 0 0 0 4px` accent-soft (`transition: border-color .15s, box-shadow .15s`).
- **Buttons:** hover on the primary button brightens it slightly and adds `box-shadow: 0 4px 12px rgba(33,115,70,.3)`; hover on the secondary button fills it with the accent-soft colour; pressed moves it down 1px. "Review summary" while the plan is over 160: 45% opacity, no shadow, not-allowed cursor, the tooltip "Lower the extra hours first", and the same words shown as visible text beside it. It uses aria-disabled, so it stays focusable and does nothing when activated. The tertiary button's hover is a soft tint fill.
- **Over message:** eases in, `rise .2s ease-out` (from opacity 0 and 4px up).
- **Save message:** appears beside the button with a small tick icon, "Saved on this device.", fades in over .2s, stays for 2.5 seconds, then fades out (with reduce motion it stays on screen instead). The button itself stays in its pale green "Saved" state until something is edited.
- **Switching screens:** the new screen fades in and rises 6px, `screenin .25s ease-out`.
- **Summary bars entrance:** each time the summary screen is shown, the two bars fade in and then roll out from the left with a hard edge. CSS: `@keyframes barin{0%{opacity:0;clip-path:inset(0 100% 0 0)}25%{opacity:1;clip-path:inset(0 100% 0 0)}100%{opacity:1;clip-path:inset(0 0 0 0)}}` on the summary screen's bar `.track` with `animation: barin 2.4s cubic-bezier(.45,.05,.25,1) both`. The Proposed bar starts .4s after the Today bar. It is deliberately slow, so it reads as an entrance. A softer, feathered, drifting version was tried and rejected. Plan-screen bars do not do this. Skipped for "reduce motion".
- **Not animated on purpose:** the figures in the headline, legend and table change instantly.

## Still open

- Whether to reframe the headline around where the hours go, not the hours released.
- A visual version of the summary proposal was tried and parked, because the summary already has bars and a table: three linked blocks (triage 48 hours a week instead of 72, then up to 24 hours released as a projection, then a list of where they would go). All real text, in the same order a screen reader would read the sentence. Decision: keep the sentence, made easier to scan.
- Whether the old per-setting headline wording (for example the extra "untested estimate" words at 60) is replaced by the new line under the headline. Recommended: yes.
- Whether to trim the numbers in the legend as well.
- Dark mode.
- Heading sizes: plan-screen headings are 17px and summary-screen headings 20px, while the page title is 17px at medium weight. Decide whether to match the two screens and whether the title should grow so it is not outranked by the headings.
