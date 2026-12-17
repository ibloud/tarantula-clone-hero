# Johnson × Songcode — proposed reciprocal alpha test

Status: independent review proposal, December 15, 2026. No confirmed partnership, API, license, artist involvement, or provider activation. This is an extension of PR #7 and the December 14 Songcode alpha correspondence, not a separate application.

## Why this matters

The prior Suno experiment, Independent Variable, tested creative direction and selection of an AI-generated result. Johnson adds an educational step: define a goal, isolate a production variable, compare two original sketches, reflect and revise. Songcode is a candidate for making that same experiment inspectable and editable as music code. Evaluate whether this would help their users learn production instead of merely requesting a result.

## Smallest test

1. Open tutor.html on the review branch. Choose an era, original idea, role, tools, tempo and one variable. Create the A/B sketches, listen or read the written alternatives, then reflect.
2. Open the optional Songcode alpha test panel. Prepare and inspect the text brief. Copy it manually or with the copy control. The page does not send any information to Songcode.
3. If the tester has access and agrees to applicable terms, paste the reviewed text into Songcode Studio (https://studio.songco.de/). Use new original material; no third-party recordings, lyrics, stems or Suno audio are needed.
4. Produce two editable examples with the same tempo and motif and change only density, timing or dynamics. Inspect the actual code/notes and edit the changed element. Record whether playback, revision, reproducibility, and available exports preserve the intended difference. If a capability is missing, record it as missing.
5. Return to Johnson and record what changed musically, why it mattered and what to revise. Human producer approval remains separate; PIXIE Companion is the post-engagement handoff, not an automatic transfer.

## Feedback criteria

- Musicality: identifiable difference, stability of unchanged variables, useful contrast, and reproducibility.
- Learning: learner can describe the change without relying on a score; tutor distinguishes observations and exercises from attributed artist statements.
- UI/UX: keyboard navigation, visible focus, labels, VoiceOver, iPad Safari, error recovery, copy/manual fallback, stop/replay.
- Portability: record actual code, MIDI or stem formats and limitations, if offered.
- Provenance: record human edits, generated content, applicable license and allowed uses. Do not assume commercial, synchronization, adaptation or re-recording rights.
- Privacy: review brief before sharing; no personal health details, automatic data transfer, credentials or private recordings.
- Feedback: use Songcode Studio's feedback mechanism for concrete findings; propose educational explanations or A/B revision features only if testing supports them.

## Acceptance record

Pending: browser/device tests, actual Songcode alpha session, provider capability and terms confirmation, and feedback from Songcode. Johnson's deterministic original audio is illustrative, not prompt-conditioned generation. The Suno recording is a listening reference only; no reuse rights are granted. No release or artist endorsement is implied.

## Try the exercise in a DAW

A producer configures Johnson for potential collaborators and learners. Use
approved song references and production explanations to compare original A/B
exercises and prepare a brief. Johnson does not book producers, grant reuse
rights or speak for artists. Ren is not assumed to participate. Never use his
recordings as test material.

Today Johnson plays rule-based sketches and exports text. For the synthetic
file test, skip Songcode and compare synthetic grooves in Logic Pro on Mac
or GarageBand on iPad. The DAW owns the session, recordings and mix. Neither
product controls its timeline. The creator chooses and approves what enters
Loptr Lab’s private PIXIE companion. No private notes or work in progress
automatically return to Johnson.

Use the [Johnson #10 review build](https://github.com/ibloud/tarantula-clone-hero/pull/10)
with [PIXIE #75](https://github.com/ibloud/pixie-creator-os/pull/75). Public sites
may lack these controls.

1. Open `tutor.html#groove-panel`, expand **DAW test** and read or play A and B.
   Download and extract `Johnson-groove.zip`. Keep the WAVs, brief and manifest
   together. This fixed exercise excludes your lesson answers.
2. Start both tracks at bar 1. Compare them solo, revise B and export a new
   mix with A muted. Keep the originals and editable session.
3. In PIXIE’s `session.html`, choose **Bring back a revised mix**. Pick the
   audio and describe one change. Approval replaces the current mix and note.
   Review, confirm and download the private session JSON before reloading.
   Keep your audio separately. The sharing hold still applies.

See [the complete walkthrough for both DAWs and session recovery](https://github.com/ibloud/pixie-creator-os/blob/test/synthetic-groove/docs/artist-workflow.md#try-both-products)
and [PIXIE’s canonical specification and acceptance test](https://github.com/ibloud/pixie-creator-os/blob/test/synthetic-groove/docs/artist-workflow.md#johnson-to-daw-to-pixie).

## Help test or develop the pilot

Read the [participation terms](../README.md#loptr-lab-mission-and-participation)
and [shared ecosystem instructions](https://github.com/ibloud/ibloud.github.io/blob/main/docs/ECOSYSTEM_INSTRUCTIONS.md).
Check existing issues and the paired drafts before proposing work.
Follow [local setup and reporting instructions](https://github.com/ibloud/pixie-creator-os/blob/test/synthetic-groove/docs/artist-workflow.md#help-develop-the-handoff).
For Johnson, run `node --test tests/*.test.js` with Node 24. A useful first
contribution is a regression test in `tests/groove.test.js` that opens the ZIP
and checks both WAV names against the manifest. Report playback or alignment
issues on Johnson #10 and private return or recovery issues on PIXIE #75.
Use synthetic examples and leave personal material out of reports.
