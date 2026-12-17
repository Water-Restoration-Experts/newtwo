## Instagram downloader not working: the fixes

![steps](steps-diagram)

When a fetch fails here, the result area says why in plain words: private account, post not found, Story expired, or Instagram limiting requests. That message is the diagnosis — each cause has a different fix, and guessing wastes more time than reading it. The causes below are ordered from most to least common.

## Fix 1: The account is private

**Symptoms:** instant failure on every link from one account, while other accounts work fine.

Private accounts serve media only to approved followers who are logged in. No public downloader can fetch their posts, Reels, Stories, or Highlights — the file is never sent. There is no workaround, and sites promising one are phishing for passwords. If the content matters, the honest paths are asking the owner to share the file, or viewing it inside Instagram as an approved follower.

## Fix 2: The link is wrong or incomplete

**Symptoms:** "not a supported link" errors, or a fetch that finds nothing.

- Copy the link again from Instagram's share menu instead of typing it. Hand-typed links drop characters.
- Make sure the link points to a post, Reel, Story, or profile — not to a search result, a direct-message thread, or an explore page.
- Extra tracking text after the link is fine and ignored. A link cut short mid-code is not.
- Short links (instagr.am, ig.me) work. Screenshots of links do not — paste the text.

## Fix 3: The Story expired or the post was deleted

**Symptoms:** a link that worked yesterday fails today.

Stories live for 24 hours. After that, Instagram deletes the file and every tool fails on it, permanently. Deleted posts behave the same way. Highlights are the exception — they last until the account removes them, so a Highlight link failing usually means the item was removed or the account went private. Nothing recovers an expired Story; the fix is speed next time, or asking the creator to pin it as a Highlight.

## Fix 4: Instagram is limiting requests

**Symptoms:** failures across many different links, often after several successful downloads in a row, or at busy hours.

Instagram caps how many anonymous requests it answers in a window. When the cap trips, fetches get refused temporarily. The fix is patience: wait a few minutes and retry. Batch runs fetch links one after another rather than all at once, which keeps them gentler — but a heavy session can still trip the limit. Retrying instantly and repeatedly makes it worse, not better.

## Fix 5: The download saved, but you cannot find it

**Symptoms:** the download completed, yet Photos or Gallery shows nothing.

- **iPhone:** Safari saves to Files → Downloads, not Photos. Open the file there, tap Share, then Save Video or Save Image. This single step resolves most iPhone confusion.
- **Android:** check the Downloads folder in your file manager. Some gallery apps need a moment to index new files; the file is still in Downloads meanwhile.
- **Computer:** check the browser's download list (Ctrl+J on Windows, Cmd+J on Mac) for the exact save location.

## Fix 6: The preview loads but the download stalls

A preview with a stalled download usually means the media link expired between fetch and save — Instagram's file addresses are time-limited. Fetch the post link again to get a fresh address, then download promptly. On slow connections, large videos also need time; the browser's download indicator shows real progress.

## Fix 7: Audio extraction or ZIP building failed

Audio extraction runs in your browser and needs an audio track to exist. Silent clips fail honestly, and rare encodings can defeat a browser decoder — the MP4 download still works, and any editor can separate the sound. ZIP building also runs locally; if it fails on a weak device, download slides individually instead. Both fallbacks keep you moving.

## Fix 8: The wrong post loaded

**Symptoms:** the preview shows a different video than the one you copied.

This happens when the clipboard still holds an older link — easy to do after copying several in a row. Copy the link again from the exact post, check the detect chip matches the format you expect (Reel, Post, Story), and fetch again. The preview exists precisely for this check: confirm the clip before downloading, every time.

## When to stop retrying

Retries help exactly one cause: temporary rate limits. Everything else — private account, deleted post, expired Story — fails identically forever, and repeated attempts only deepen rate limits. A practical rule: try twice, a few minutes apart. If the message stays the same, believe it, and use the matching fix above instead of a third attempt.

## A two-minute self-check

Before writing to support, run this sequence — it resolves most reports on the spot:

1. Fetch a different, known-public link. Success there means the tools are healthy and the problem sits with the first link.
2. Re-copy the failing link from Instagram and confirm the detect chip names the format you expect.
3. Wait five minutes and retry once. Rate limits fade; private and expired content does not change.
4. Check the save location for your device (Files on iPhone, Downloads elsewhere) before assuming a download vanished.

## Still stuck?

Try the link in a private/incognito window to rule out a stuck cache, and try a second, known-public link to confirm the tools are healthy. If one specific link keeps failing while others succeed, the cause sits with that post — private, deleted, or expired — and the message in the result area will say which. For everything else, the [how-it-works explanation](/how-it-works/) describes the fetching process in full.

## Questions

## Where to go next

If the link itself is fine but the result looks wrong, the [video quality guide](/guides/instagram-video-quality-explained/) explains what resolution Instagram actually stored. On iPhone, the [Reels on iPhone guide](/guides/how-to-download-instagram-reels-on-iphone/) covers the Files-app step that hides most finished downloads. For photos that saved smaller than expected, the [full-size photo guide](/guides/how-to-save-instagram-photos-full-size/) shows how to check the real dimensions before saving. And when several links need saving at once, the [batch downloader](/instagram-batch-downloader/) fetches up to ten together.
