import { redirect } from 'next/navigation';

/** Retired: Margin Bonus promotion — redirect to Trading hub. */
export default async function Page({ params }) {
  const { locale } = await params;
  redirect(`/${locale}/trading`);
}

/** No indexable metadata; route redirects before render. */
export async function generateMetadata() {
  return { robots: { index: false, follow: false } };
}