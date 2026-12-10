import type { Metadata } from "next";

import { RouxPage } from "./RouxPage";

const APP_STORE_URL = "https://apps.apple.com/us/app/roux-cooking-assistant/id6834947267";

export const metadata: Metadata = {
  title: "Roux — Your recipes, your kitchen",
  description: "A calm, local-first home for recipes, shopping lists, and meal plans.",
};

export default function RouxHomePage() {
  return (
    <RouxPage eyebrow="A SMALLER WAY TO PLAN" title="Make every meal feel a little easier.">
      <p className="roux-lede">
        Roux keeps your recipes, shopping list, and meal plans together — without asking you to hand
        over your data.
      </p>
      <section className="roux-download" aria-labelledby="roux-download-heading">
        <div>
          <p className="roux-eyebrow">AVAILABLE FOR IOS</p>
          <h2 id="roux-download-heading">Take Roux into the kitchen.</h2>
          <p>Download Roux for iPhone and keep your recipes, plans, and shopping list close by.</p>
        </div>
        <a href={APP_STORE_URL} rel="noreferrer" target="_blank">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M17.05 12.54c.03 3.02 2.65 4.03 2.68 4.04-.02.07-.42 1.43-1.38 2.84-.83 1.22-1.69 2.43-3.05 2.45-1.34.03-1.77-.79-3.3-.79-1.54 0-2.01.77-3.28.82-1.32.05-2.32-1.32-3.16-2.53-1.72-2.49-3.03-7.03-1.27-10.08a4.88 4.88 0 0 1 4.14-2.5c1.29-.02 2.5.87 3.3.87.78 0 2.27-1.08 3.83-.92.65.03 2.47.26 3.64 1.97-.1.06-2.17 1.26-2.15 3.83ZM14.5 5.11c.7-.85 1.18-2.03 1.05-3.21-1.01.04-2.24.67-2.97 1.52-.65.75-1.22 1.95-1.07 3.1 1.13.09 2.29-.57 2.99-1.41Z" />
          </svg>
          Download on the App Store
        </a>
      </section>
      <section className="roux-download roux-coming-soon" aria-labelledby="roux-android-heading">
        <div>
          <p className="roux-eyebrow">COMING SOON</p>
          <h2 id="roux-android-heading">Roux is coming to Android.</h2>
          <p>Roux will be available on the Google Play Store soon.</p>
        </div>
      </section>
      <div className="roux-feature-grid">
        <section>
          <span aria-hidden="true">✦</span>
          <h2>Keep recipes close</h2>
          <p>Save the meals you love, add your own notes, and find something good to make.</p>
        </section>
        <section>
          <span aria-hidden="true">☰</span>
          <h2>Plan the week</h2>
          <p>Build flexible plans around the recipes already in your collection.</p>
        </section>
        <section>
          <span aria-hidden="true">✓</span>
          <h2>Shop simply</h2>
          <p>Make a list, add quantities when they matter, and cross things off as you go.</p>
        </section>
      </div>
      <div className="roux-callout">
        <p className="roux-eyebrow">PRIVATE BY DESIGN</p>
        <h2>Your data stays with you.</h2>
        <p>
          Roux stores your recipes and plans locally on your device. No accounts, analytics, or
          advertising trackers.
        </p>
        <a href="/roux/privacy/">Read the privacy policy</a>
      </div>
    </RouxPage>
  );
}
