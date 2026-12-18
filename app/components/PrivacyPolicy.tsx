type HeadingTag = "h1" | "h2" | "h3" | "h4";

// On the homepage the policy is a section under the hero's h1, so its title is
// an h2; on the standalone /privacy page the title is the page's h1.
export default function PrivacyPolicy({ standalone = false }: { standalone?: boolean }) {
  const email = "hassanaziz0012@gmail.com"
  const [Title, Section, Sub]: HeadingTag[] = standalone ? ["h1", "h2", "h3"] : ["h2", "h3", "h4"];

  return (
    <section
      className={`py-[clamp(3rem,6vh,5rem)] ${standalone ? "" : "border-t border-border "}`}
      id="privacy-policy"
    >
      <div className="w-full max-w-[720px] mx-auto px-[clamp(1rem,5vw,3rem)]">
        <Title
          className={
            standalone
              ? "text-[clamp(2rem,3vw+0.5rem,3rem)] font-bold leading-tight tracking-tight mb-6"
              : "text-text-muted text-sm font-semibold uppercase tracking-wider mb-6"
          }
        >
          Privacy Policy
        </Title>
        <div className="text-text-secondary text-[0.8125rem] leading-relaxed space-y-8">
          <div className="space-y-4">
            <div>
              <p>Effective Date: April 7, 2026 &middot; Last Updated: December 18, 2026</p>
            </div>

            <p><strong className="text-text-primary">The short version:</strong> Jumprope Tracker is offline-first, but you do need a free account to use it. Your workouts stay on your phone unless you turn on Cloud Sync. Cloud Sync and the AI Coach are both off by default. Crash reporting is always on. The details are below.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">1. Who made this app?</Section>
            <p>Jump Rope Tracker was built by <strong className="text-text-primary">Hassan Aziz</strong>, an independent developer. This is not a company &mdash; it&apos;s a solo hobby project.</p>
            <p>If you have any questions or concerns about your privacy, you can reach out directly at <a href={`mailto:${email}`} className="text-text-secondary hover:text-text-primary transition-colors duration-200 underline underline-offset-2 font-medium">{email}</a>.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">2. Who is this app for?</Section>
            <p>This app is for people aged 13 and older. If you&apos;re under 13, please don&apos;t use it. I don&apos;t knowingly collect information from children under 13, and if I find out that&apos;s happened, I&apos;ll delete that data.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">3. By default: your workouts stay on your phone</Section>
            <p>Everything you log &mdash; workouts, goals, streaks, charts, notes &mdash; is saved on your device. It isn&apos;t uploaded to my server unless you turn on Cloud Sync.</p>
            <p>Streak reminders and weekly digest reminders are scheduled entirely on your device. No server is involved. From version 3.0.2, the digest reminder is only scheduled while AI is on.</p>
            <p>The social sharing and export features work the same way: they create an image or a file on your device. It goes nowhere unless you choose to send it yourself. Once you share it via WhatsApp, email, or any other app, what happens to it is up to that app, not this one.</p>
            <p>A few things do use the internet even with everything optional turned off: creating or signing in to your account, checking for app updates, and crash reporting. Also, your phone&apos;s own backup feature (such as Android&apos;s Google backup) may include the app&apos;s data.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">4. Your account</Section>
            <p>The app asks you to create an account or sign in the first time you open it. To create one, you give your name, email address, and a password. These are sent to my server. Your password is stored only as a salted hash, never as plain text.</p>
            <p>Your account also has a random account ID, which the app uses to identify you to the server. You can add a profile picture; the picture itself stays on your phone.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">5. Cloud Sync (optional &mdash; off by default)</Section>
            <p>If you turn on Cloud Sync, a copy of the following is uploaded to my server:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your profile: name, email, settings, the location of your profile picture file on your phone (not the picture), and your AI provider, model, and API key if you&apos;ve saved them</li>
              <li>Your workouts: date, duration, skips, trips, calories, heart rate, and notes</li>
              <li>Your goals, rest days, and custom charts</li>
            </ul>
            <p>Syncing happens when you turn it on, when you open the app, and when you tap Sync Now. It&apos;s currently one-way: the app uploads a copy but doesn&apos;t download it back onto a new phone.</p>
            <p><strong className="text-text-primary">Heads up:</strong> turning Cloud Sync off stops syncing, but it does <strong className="text-text-primary">not</strong> delete what&apos;s already on the server. From version 3.0.2, when you delete a workout, chart, or rest day on your phone, its server copy is removed the next time a sync succeeds. If you&apos;re offline or Cloud Sync is off, the app remembers the deletion and applies it when sync runs again. Version 3.0.1 and older don&apos;t remove server copies, and updating doesn&apos;t remove copies of things you had already deleted. Anything the AI Coach already looked up stays in your chat history. To delete everything, see &quot;Deleting your data&quot; below.</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">Where is it stored?</Sub>
            <p>Your account and synced data are stored on servers hosted by Vercel and NeonDB. These are reputable cloud infrastructure providers, but they operate under their own privacy policies and terms of service, which are outside my control.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">6. AI Training Coach (optional &mdash; off by default)</Section>
            <p>The AI Coach gives you personalized coaching, chat, and weekly digests based on your workout history. You pick the AI provider and supply your own API key: <strong className="text-text-primary">Claude</strong> (Anthropic), <strong className="text-text-primary">ChatGPT</strong> (OpenAI), <strong className="text-text-primary">Gemini</strong> (Google), <strong className="text-text-primary">Grok</strong> (xAI), or <strong className="text-text-primary">Groq</strong>.</p>
            <p>When you turn AI on from Settings, the AI tab, or (from version 3.0.2) the Weekly Digest screen, you&apos;re told your training data will be sent to the provider you select, and you have to agree. You can also switch it on while creating your account.</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">Your API key</Sub>
            <p>Your key is saved on your phone, and it is also sent to my server and stored in my database so the server can call your provider for you. This happens when you save it, <strong className="text-text-primary">even if Cloud Sync is off</strong>, along with your name, email, and chosen model. It is encrypted in my database. The app doesn&apos;t add extra encryption to the copy on your phone, and as the person running the server I can technically access your key. I recommend using a separate key with a spending limit, which you can revoke at your provider at any time.</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">What reaches my server?</Sub>
            <p>Your chat messages, your account ID, and your AI settings and key. Turning AI on doesn&apos;t upload your workouts &mdash; that&apos;s Cloud Sync&apos;s job. So with Cloud Sync off, the coach can only read whatever you synced earlier (nothing, if you&apos;ve never synced).</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">What gets sent to your AI provider?</Sub>
            <p>My server sends the following to the provider you chose:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your messages and the earlier messages in that conversation</li>
              <li>Synced data the coach looks up to answer you: workouts (including notes, heart rate, and calories), goals and progress, streaks and rest days, and chart data</li>
              <li>Records of actions the coach proposed (like logging a workout)</li>
            </ul>
            <p><strong className="text-text-primary">Heads up:</strong> your workout notes are plain text and are included. Avoid putting sensitive personal information in your notes if you plan to use the AI Coach. Your provider processes all of this according to their own privacy policy and terms. I don&apos;t control what they do with it.</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">Chat history and weekly digests</Sub>
            <p>Your conversations (including the data the coach looked up) and your weekly digests are stored on my server with no automatic expiry. Server logs record that requests happened and whether they failed, not your messages, the coach&apos;s replies, or your workout data. Web request logs kept by the hosting provider can include your account ID if you use app version 3.0.1 or older. You can delete an individual chat from the menu on the chat screen. Weekly digests can only be deleted by deleting all your data (see below), or you can email me and I&apos;ll remove them.</p>

            <Sub className="text-sm font-semibold text-text-primary mt-4">Turning it off</Sub>
            <p>You can turn AI off at any time in Settings, which locks the chat screen. From version 3.0.2, it also stops the Weekly Digest screen from generating, so the app sends nothing to your provider. In version 3.0.1 and older, the Weekly Digest screen can still send data to your provider if you tap Generate. Turning AI off doesn&apos;t delete your chat history or the API key stored on my server. To cut off access completely, delete your data or revoke the key with your provider.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">7. Reporting AI replies</Section>
            <p>The app is getting a &quot;Report&quot; button on AI replies and weekly digests. If you use it, the text you&apos;re reporting, the reason you pick, and your comment (if you add one) are sent to me through Sentry, so I can review it. Nothing is sent this way unless you submit a report.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">8. Crash reporting (Sentry)</Section>
            <p>The app uses a service called Sentry to catch bugs and crashes. This runs in the background for all users and helps me fix problems.</p>
            <p>Sentry may collect:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Your device type and operating system version</li>
              <li>The app version you&apos;re running</li>
              <li>Your IP address</li>
              <li>What you were doing in the app before the error, such as screens, taps, internal log messages, and web requests (these can include your account ID or a conversation title)</li>
              <li>Technical error details</li>
              <li>Basic session information, such as when the app was opened and whether it crashed</li>
            </ul>
            <p>The app doesn&apos;t deliberately attach your name or email to crash reports. Crash data is handled by Sentry, Inc. under their own privacy policy at <a href="https://sentry.io/privacy/" target="_blank" rel="noopener noreferrer" className="text-text-secondary hover:text-text-primary transition-colors duration-200 underline underline-offset-2">https://sentry.io/privacy/</a>. I only use this data to fix bugs.</p>
          </div>

          <div className="space-y-3" id="delete-your-data">
            <Section className="text-base font-bold text-text-primary">9. Deleting your data</Section>
            <p>In the app, go to <strong className="text-text-primary">Settings &rarr; Sync &rarr; Delete Data</strong>, while connected to the internet. This deletes your account from my server, along with your profile and API key, workouts, goals, rest days, charts, AI conversations, and weekly digests. It also signs you out; the workouts on your phone stay there.</p>
            <p>It does <strong className="text-text-primary">not</strong> remove server logs, crash reports or AI reports held by Sentry, or anything your AI provider already received.</p>
            <p>You can also email me at <a href={`mailto:${email}`} className="text-text-secondary hover:text-text-primary transition-colors duration-200 underline underline-offset-2 font-medium">{email}</a> from your account&apos;s email address to ask me to delete your account and data &mdash; you don&apos;t need the app installed for that. Please do this too if you&apos;re not sure the in-app deletion went through.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">10. A note on third-party services</Section>
            <p>This app connects to a few external services. Each of these is responsible for their own data practices:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Vercel &mdash; hosts the backend server</li>
              <li>NeonDB &mdash; stores account and synced data</li>
              <li>Anthropic, OpenAI, Google, xAI, or Groq &mdash; whichever you choose for the AI Coach</li>
              <li>Sentry &mdash; handles crash reporting and AI reports</li>
              <li>Expo &mdash; delivers app updates</li>
            </ul>
            <p>I&apos;ve chosen reputable providers and use encrypted connections for data in transit. But I&apos;m a solo developer, not a security company. If something goes wrong on the side of one of these providers, that&apos;s outside my control and beyond what I can be held responsible for. By using these features, you&apos;re also agreeing to those providers&apos; own terms.</p>
          </div>

          <div className="space-y-3">
            <Section className="text-base font-bold text-text-primary">11. Changes to this policy</Section>
            <p>If I make significant changes to this policy, I&apos;ll let you know through the app. The &quot;Last Updated&quot; date at the top of this document will always reflect the latest version. Continuing to use the app after a change means you&apos;re okay with the updated policy.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
