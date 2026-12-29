import {SeoHead} from '../components/SeoHead';

export function PrivacyPage() {
  return (
    <>
      <SeoHead
        title="Privacy Policy | BloodForge"
        description="Privacy notice, cookie-free operation, and browser security policy for BloodForge."
        path="/privacy"
        breadcrumbs={[
          {name: 'Home', path: '/'},
          {name: 'Privacy Policy', path: '/privacy'},
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="space-y-3 border-b border-zinc-800 pb-8">
          <p className="text-xs font-medium text-red-400">Legal &amp; Security</p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-zinc-400">Effective December 2026</p>
        </div>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-zinc-300">
          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-zinc-100">
              1. Zero Tracking &amp; Cookie-Free Operation
            </h2>
            <p className="text-zinc-400">
              BloodForge does not set advertising cookies, third-party analytics trackers, or
              cross-site user identifiers. Standard web navigation operates statelessly inside your
              browser.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-zinc-100">
              2. Browser Security &amp; Permissions
            </h2>
            <p className="text-zinc-400">
              When deployed behind Cloudflare Pages, responses enforce HTTPS transport security
              (HSTS), strict Content Security Policy rules, and a Permissions-Policy disabling
              camera, microphone, geolocation, and cohort tracking (`interest-cohort=()`).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-lg font-semibold text-zinc-100">
              3. External Links
            </h2>
            <p className="text-zinc-400">
              Documentation links to external repositories such as `blood-lang.org` and
              `github.com/anomalyco/blood` use `rel="noopener noreferrer"` and are governed by their
              respective site privacy policies.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
