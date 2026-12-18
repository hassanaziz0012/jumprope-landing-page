**Privacy Policy**

**Jump Rope Tracker**

Effective Date: April 7, 2026  ·  Last Updated: December 18, 2026

**The short version:** Jumprope Tracker is offline-first, but you do need a free account to use it. Your workouts stay on your phone unless you turn on Cloud Sync. Cloud Sync and the AI Coach are both off by default. Crash reporting is always on. The details are below.

# **1\. Who made this app?**

Jump Rope Tracker was built by **Hassan Aziz**, an independent developer. This is not a company — it's a solo hobby project.

If you have any questions or concerns about your privacy, you can reach out directly at hassanaziz0012@gmail.com.

# **2\. Who is this app for?**

This app is for people aged 13 and older. If you're under 13, please don't use it. I don't knowingly collect information from children under 13, and if I find out that's happened, I'll delete that data.

# **3\. By default: your workouts stay on your phone**

Everything you log — workouts, goals, streaks, charts, notes — is saved on your device. It isn't uploaded to my server unless you turn on Cloud Sync.

Streak reminders and weekly digest reminders are scheduled entirely on your device. No server is involved. From version 3.0.2, the digest reminder is only scheduled while AI is on.

The social sharing and export features work the same way: they create an image or a file on your device. It goes nowhere unless you choose to send it yourself. Once you share it via WhatsApp, email, or any other app, what happens to it is up to that app, not this one.

A few things do use the internet even with everything optional turned off: creating or signing in to your account, checking for app updates, and crash reporting. Also, your phone's own backup feature (such as Android's Google backup) may include the app's data.

# **4\. Your account**

The app asks you to create an account or sign in the first time you open it. To create one, you give your name, email address, and a password. These are sent to my server. Your password is stored only as a salted hash, never as plain text.

Your account also has a random account ID, which the app uses to identify you to the server. You can add a profile picture; the picture itself stays on your phone.

# **5\. Cloud Sync (optional — off by default)**

If you turn on Cloud Sync, a copy of the following is uploaded to my server:

* Your profile: name, email, settings, the location of your profile picture file on your phone (not the picture), and your AI provider, model, and API key if you've saved them
* Your workouts: date, duration, skips, trips, calories, heart rate, and notes
* Your goals, rest days, and custom charts

Syncing happens when you turn it on, when you open the app, and when you tap Sync Now. It's currently one-way: the app uploads a copy but doesn't download it back onto a new phone.

**Heads up:** turning Cloud Sync off stops syncing, but it does **not** delete what's already on the server. From version 3.0.2, when you delete a workout, chart, or rest day on your phone, its server copy is removed the next time a sync succeeds. If you're offline or Cloud Sync is off, the app remembers the deletion and applies it when sync runs again. Version 3.0.1 and older don't remove server copies, and updating doesn't remove copies of things you had already deleted. Anything the AI Coach already looked up stays in your chat history. To delete everything, see "Deleting your data" below.

## **Where is it stored?**

Your account and synced data are stored on servers hosted by Vercel and NeonDB. These are reputable cloud infrastructure providers, but they operate under their own privacy policies and terms of service, which are outside my control.

# **6\. AI Training Coach (optional — off by default)**

The AI Coach gives you personalized coaching, chat, and weekly digests based on your workout history. You pick the AI provider and supply your own API key: **Claude** (Anthropic), **ChatGPT** (OpenAI), **Gemini** (Google), **Grok** (xAI), or **Groq**.

When you turn AI on from Settings, the AI tab, or (from version 3.0.2) the Weekly Digest screen, you're told your training data will be sent to the provider you select, and you have to agree. You can also switch it on while creating your account.

## **Your API key**

Your key is saved on your phone, and it is also sent to my server and stored in my database so the server can call your provider for you. This happens when you save it, **even if Cloud Sync is off**, along with your name, email, and chosen model. It is encrypted in my database. The app doesn't add extra encryption to the copy on your phone, and as the person running the server I can technically access your key. I recommend using a separate key with a spending limit, which you can revoke at your provider at any time.

## **What reaches my server?**

Your chat messages, your account ID, and your AI settings and key. Turning AI on doesn't upload your workouts — that's Cloud Sync's job. So with Cloud Sync off, the coach can only read whatever you synced earlier (nothing, if you've never synced).

## **What gets sent to your AI provider?**

My server sends the following to the provider you chose:

* Your messages and the earlier messages in that conversation
* Synced data the coach looks up to answer you: workouts (including notes, heart rate, and calories), goals and progress, streaks and rest days, and chart data
* Records of actions the coach proposed (like logging a workout)

**Heads up:** your workout notes are plain text and are included. Avoid putting sensitive personal information in your notes if you plan to use the AI Coach. Your provider processes all of this according to their own privacy policy and terms. I don't control what they do with it.

## **Chat history and weekly digests**

Your conversations (including the data the coach looked up) and your weekly digests are stored on my server with no automatic expiry. Server logs record that requests happened and whether they failed, not your messages, the coach's replies, or your workout data. Web request logs kept by the hosting provider can include your account ID if you use app version 3.0.1 or older. You can delete an individual chat from the menu on the chat screen. Weekly digests can only be deleted by deleting all your data (see below), or you can email me and I'll remove them.

## **Turning it off**

You can turn AI off at any time in Settings, which locks the chat screen. From version 3.0.2, it also stops the Weekly Digest screen from generating, so the app sends nothing to your provider. In version 3.0.1 and older, the Weekly Digest screen can still send data to your provider if you tap Generate. Turning AI off doesn't delete your chat history or the API key stored on my server. To cut off access completely, delete your data or revoke the key with your provider.

# **7\. Reporting AI replies**

The app is getting a "Report" button on AI replies and weekly digests. If you use it, the text you're reporting, the reason you pick, and your comment (if you add one) are sent to me through Sentry, so I can review it. Nothing is sent this way unless you submit a report.

# **8\. Crash reporting (Sentry)**

The app uses a service called Sentry to catch bugs and crashes. This runs in the background for all users and helps me fix problems.

Sentry may collect:

* Your device type and operating system version
* The app version you're running
* Your IP address
* What you were doing in the app before the error, such as screens, taps, internal log messages, and web requests (these can include your account ID or a conversation title)
* Technical error details
* Basic session information, such as when the app was opened and whether it crashed

The app doesn't deliberately attach your name or email to crash reports. Crash data is handled by Sentry, Inc. under their own privacy policy at https://sentry.io/privacy/. I only use this data to fix bugs.

# **9\. Deleting your data**

In the app, go to **Settings → Sync → Delete Data**, while connected to the internet. This deletes your account from my server, along with your profile and API key, workouts, goals, rest days, charts, AI conversations, and weekly digests. It also signs you out; the workouts on your phone stay there.

It does **not** remove server logs, crash reports or AI reports held by Sentry, or anything your AI provider already received.

You can also email me at hassanaziz0012@gmail.com from your account's email address to ask me to delete your account and data — you don't need the app installed for that. Please do this too if you're not sure the in-app deletion went through.

# **10\. A note on third-party services**

This app connects to a few external services. Each of these is responsible for their own data practices:

* Vercel — hosts the backend server
* NeonDB — stores account and synced data
* Anthropic, OpenAI, Google, xAI, or Groq — whichever you choose for the AI Coach
* Sentry — handles crash reporting and AI reports
* Expo — delivers app updates

I've chosen reputable providers and use encrypted connections for data in transit. But I'm a solo developer, not a security company. If something goes wrong on the side of one of these providers, that's outside my control and beyond what I can be held responsible for. By using these features, you're also agreeing to those providers' own terms.

# **11\. Changes to this policy**

If I make significant changes to this policy, I'll let you know through the app. The "Last Updated" date at the top of this document will always reflect the latest version. Continuing to use the app after a change means you're okay with the updated policy.
