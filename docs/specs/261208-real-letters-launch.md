# Spec: Real letters for strangers (V1)

Source: owner decisions in session, 2026-12-08, on top of `PROJECT_REQUIREMENTS.md`, `SYSTEM_ARCHITECTURE.md` and `DATABASE_DESIGN.md`. Where this spec and those documents differ, this spec wins (see D7).
Status: proposed

## Problem & outcome

Today every letter on The Wish Tree is a demo fixture: nothing a visitor writes is kept, and nobody ever receives it. The owner wants strangers to use it for real.

- A visitor can write an anonymous letter → after the owner approves it, it travels as a gift to up to 100 strangers.
- A visitor can open gift after gift → each one is a real letter from someone else, never their own and never one they already had.
- Readers can leave hearts, replies and saves → the most-loved letters rise on a public Community page.
- The owner reviews everything before anyone sees it → strangers can't publish harm.

## Actors

- **Visitor**: anyone who opens the site. Gets an anonymous identity automatically, with no sign-up. The identity lives in that browser; clearing site data loses it.
- **Owner (moderator)**: the single person who approves or rejects content. Signs in privately; no visitor can become the owner.

## Decisions recorded at spec time

- **D1. Owner pre-moderates.** Every letter and every reply stays private until the owner approves it.
- **D2. A letter reaches at most 100 recipients.** Recipients are the distinct visitors who received it by opening a gift.
- **D3. Gifts are unlimited.** There is no daily quota on opening gifts. There is only a flood guard against scripts (A3).
- **D4. Letters are read only by opening a gift.** The tree's ornaments are decoration: clicking one no longer opens a letter.
- **D5. Community is the public exception.** It lists the most-hearted approved letters for everyone. Reading there does not count toward the 100.
- **D6. Fully anonymous.** No name, nickname or identifier of an author, replier or reporter is ever shown or returned to anyone but the owner's audit view. Every letter and reply is signed "Ẩn danh".
- **D7. Supersedes older docs on these points:**
  - no categories and no ornament colour choice (removed from the form this session);
  - no nickname;
  - no 5-gifts-per-day quota;
  - no "random/featured" Community sorts;
  - ornaments no longer open letters.
- **D8. Platform:** Supabase + Vercel, as in `SYSTEM_ARCHITECTURE.md` (owner's choice over Firebase/Cloudflare).
- **D9. Interface language:** Vietnamese; the brand "The Wish Tree" is kept.

## Assumptions (owner may correct)

- **A1. Letter length.** A letter is 10–500 characters; a reply is 1–300 characters. Plain text only.
- **A2. Write limit.** None: a visitor may submit any number of letters (owner decision 2026-12-08, replacing 5 per day). Every letter is still pre-moderated. An anti-script guard refuses more than 30 letters from one visitor within any rolling minute.
- **A3. Gift flood guard.** At most 30 gift opens per visitor per minute. This blocks scripts; a person clicking never reaches it.
- **A4. Community contents.** The top 50 approved, visible letters that have ≥1 heart, ordered by hearts (most first). Ties go to the most recently approved.
- **A5. Interaction rights.** Anyone who can read a letter (a recipient, or anyone on Community) may heart it, save it, reply to it and report it.
- **A6. Reply visibility.** Approved replies are shown under the letter to anyone who can read that letter.
- **A7. Reports.** A visitor may report a letter or reply. Reports go to the owner's queue; at most 5 reports per visitor per day.
- **A8. Event window.**
  - Writing and opening gifts are open 10/12/2026 00:00 – 26/12/2026 23:59 (Asia/Ho_Chi_Minh). The owner can change this window without a code change.
  - Outside the window, the site shows a closed state.
  - After the window, Community and Memories stay readable.
- **A9. Rejection.** A rejected letter is never shown to anyone. Its author sees "Không được duyệt" in Memories, without a reason.
- **A10. Unpublishing.** The owner can hide an already-approved letter or reply at any time. Once hidden it is no longer delivered, listed or readable, including by its past recipients.

## Acceptance criteria

### P1 — Write, moderate, receive (the minimum to launch)

- **AC-1** A first-time visitor gets an anonymous identity with no sign-up step. After a reload in the same browser it is the same identity: letters they sent are still theirs.
- **AC-2** Submitting a letter of 10–500 characters stores it as pending, and the visitor sees "đang chờ duyệt". A letter under 10 or over 500 characters is rejected by the server, even when the browser check is bypassed.
- **AC-3** A visitor can submit more than 5 letters in one calendar day (Asia/Ho_Chi_Minh); each is accepted as pending. The 31st letter within one minute is refused with a Vietnamese message and nothing is stored. (Changed 2026-12-08: was a 5-per-day limit.)
- **AC-4** The owner can sign in to a private admin page and sees pending letters oldest first. Approve or reject takes one action per letter.
- **AC-5** A visitor's identity cannot approve, reject, hide or read the pending queue. A direct request to do so is refused and changes nothing.
- **AC-6** Every owner decision (approve, reject, hide) writes an audit entry recording action, target, time and owner. Audit entries cannot be edited or deleted by any visitor or by the admin page.
- **AC-7** Opening a gift returns one letter that meets all of these, or the empty result (AC-9):
  - it is approved and not hidden;
  - it was not written by the opener;
  - the opener has not received it before;
  - it has fewer than 100 recipients.
  The delivery is recorded in the same step.
- **AC-8** Under concurrency the cap holds. With one eligible letter and 150 distinct visitors opening at the same moment, exactly 100 receive it and 50 get the empty result.
- **AC-9** When no letter is eligible, the visitor sees an empty state in Vietnamese ("hết quà mới, quay lại sau nhé"), and no delivery is recorded.
- **AC-10** A repeated or retried open request (same request key) returns the same letter and consumes no second delivery.
- **AC-11** The 31st open by one visitor within one minute is refused (A3). There is no daily limit on opens.
- **AC-12** No visitor-facing response ever contains an author, replier or reporter identifier, or the content of a pending, rejected or hidden letter. This is checked by probing every visitor-facing endpoint.
- **AC-13** The tree's ornaments do not open letters. The wish counter shows the real number of approved, visible letters.
- **AC-14** Outside the event window, writing and opening are refused by the server and the site shows the closed state. Inside the window they work.
- **AC-15** The owner can hide an approved letter. From then on it is never delivered and not readable (A10).

**P1 checkpoint:** strangers can write, the owner approves, and others receive real letters as gifts. This is shippable on its own; the social parts of the UI are hidden until P2.

### P2 — Hearts, replies, saves, Community, Memories, reports

- **AC-16** A reader (A5) can heart and un-heart a letter: one heart per visitor per letter, even under double-click. The shown count matches the stored count.
- **AC-17** A reader can save and un-save a letter. Saved letters appear in Memories.
- **AC-18** A reader can reply (1–300 characters). The reply is pending until the owner approves it in the admin queue, then it shows under the letter signed "Ẩn danh". A visitor may post at most 10 replies per hour. An author can delete their own reply.
- **AC-19** Community shows the A4 list to anyone, with no identity required to read it. Reading there creates no delivery and does not touch the 100 cap. Hidden letters disappear from it.
- **AC-20** Memories shows only the current visitor's own data, in four tabs:
  - **Đã nhận:** gifts opened.
  - **Đã lưu:** saved letters.
  - **Đã gửi:** each letter with its status ("Chờ duyệt", "Đã đăng" or "Không được duyệt") and the number of recipients so far.
  - **Đã thích:** hearted letters.

  Another visitor's identity sees none of it.
- **AC-21** A reader can report a letter or reply (A7). The report appears in the owner's queue with the reported content. The reporter is not shown to the author or anyone else. The owner can hide the content from the report, and that writes an audit entry.
- **AC-22** The admin page shows counts:
  - pending letters;
  - pending replies;
  - open reports;
  - approved letters;
  - total deliveries.

**P2 checkpoint:** the full social loop and the owner's complete toolset.

## Non-functional bars

- **N1 Security.** Visitors cannot read or write any data except through the allowed actions above. This is verified by probes run with a second visitor identity and with no identity (AC-5, AC-12, AC-20).
- **N2 Speed.** A gift open answers in ≤ 1 s at p95 with 1,000 approved letters and 10,000 deliveries stored.
- **N3 Smoothness.** The homepage keeps its current smoothness: 60 fps of compositor frames on the mobile 4×-CPU measurement.
- **N4 Mobile and access.** All new screens work at 360 px width and from the keyboard, and respect reduced motion. All text is Vietnamese.
- **N5 Secrets.** No secret key reaches the browser bundle; checked by searching the production build output.

## Out of scope

- Visitor accounts, account recovery, or moving an identity to another device.
- Nicknames, profiles, avatars.
- Private chat, following, groups, media attachments, points or rewards.
- AI or automatic moderation; email or push notifications to the owner or visitors.
- Choosing a category or ornament colour; letter editing after submission.
- More than one event at a time; other holidays.
- Additional moderators or roles beyond the single owner.

## Out of scope (deferred to V2)

(Park ideas that come up during the build here.)

## Risks & open questions

- **R1 Risk gates (owner sign-off at build time):**
  - owner sign-in and the moderator role (auth);
  - creating the Supabase projects and Vercel deployment (accounts, secrets, deploy);
  - the first database migration (hard to reverse once real data exists).
- **R2 Sybil draining.** One person can create many anonymous identities and each can receive the same letter, using up its 100 slots. A3 slows a script but does not stop it. Accepted for V1; revisit if deliveries spike abnormally.
- **R3 Owner as bottleneck.** Nothing goes public until approved. If the queue grows faster than the owner reviews, gifts run empty (AC-9). Accepted: the owner chose this.
- **R4 Timeline.** The event opens 10/12/2026 and today is 08/12. P1 involves auth, migration and deploy gates, so it may land after 10/12. The window (A8) can then open whenever P1 ships. P2 follows within the event.
- **R5 Identity loss.** Clearing browser data loses Memories and the ability to see your own letters. The site must tell visitors this once.
- **R6 Personal data in letters.** Visitors may write names or phone numbers. Pre-moderation (D1) is the control; the write form already asks people to share only what they are willing to make public.

## Verification plan

- Suite and build at every task. Live UAT on a deployed preview against a real staging database is required, because UI and wire boundaries are crossed.
- **Contract required.** Every browser-to-server action (write, open gift, heart, save, reply, report, moderate, list Community, read Memories) crosses a wire boundary; `/agl-plan` pins each request and response shape.
- **Probes:**
  - the concurrency test for AC-8;
  - the idempotency test for AC-10;
  - the leak probe for AC-12 and N1, using two visitor identities plus no identity;
  - the timing measurement for N2;
  - the bundle scan for N5;
  - re-running the existing perf measurement for N3.
