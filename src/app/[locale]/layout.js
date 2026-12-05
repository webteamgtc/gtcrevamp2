import '@fontsource-variable/inter';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '../globals.css';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';
import ClientMessages from '@/i18n/ClientMessages';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Providers from '@/components/Providers';
import { routing } from '@/i18n/routing';
import { getDir, hreflangOf } from '@/i18n/locales';
import { SITE_URL } from '@/lib/seo';
import { INTRO_SCRIPT } from '@/components/shared/intro/introScript';
import { Analytics } from '@vercel/analytics/next';
import UmamiScript from '@/lib/analytics/UmamiScript';
import ConsentScripts from '@/components/shared/consent/ConsentScripts';
import ConvrsChatScript from '@/config/ConvrsChatScript';

const VERCEL_ANALYTICS = process.env.NEXT_PUBLIC_STATIC_EXPORT !== '1';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'meta' });
  return {
    metadataBase: new URL(SITE_URL),
    title: t('title'),
    description: t('description')
    // no alternates here: they would be inherited by every page that doesn't set its own, pointing its hreflang at
    // the homepages (non-reciprocal). Each page declares its own set through pageMetadata() in src/lib/seo.js.
  };
}

export default async function LocaleLayout({ children, schema, params }) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  return (
    <html lang={hreflangOf(locale)} dir={getDir(locale)} suppressHydrationWarning>
      <head>
        {/* before first paint: once-per-session intro + cookie-banner visibility (introScript.js) */}
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
        {/* page structured data (JSON-LD) from the @schema slot — see ./@schema/routes.js */}
        {schema}
      </head>
      <body className="min-h-screen bg-white text-ink">
        <ClientMessages>
          <Providers>{children}</Providers>
        </ClientMessages>
        {/* site-wide analytics / ads tags (off in local development); on the UAE CAT 5 site only after cookie consent */}
        <ConsentScripts />
        {/* Vercel Web Analytics (Dashboard → Analytics; active on Vercel deployments) */}
        {VERCEL_ANALYTICS ? <Analytics /> : null}
        <UmamiScript />
        {/* Convrs live chat widget (loads when the browser is idle) */}
        <ConvrsChatScript />
      </body>
    </html>
  );
}
