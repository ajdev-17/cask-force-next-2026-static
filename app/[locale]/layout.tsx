import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { Footer } from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { getTranslations } from 'next-intl/server';
import { Metadata } from 'next';
import { localBusinessJsonLd, SITE_NAME, SITE_URL } from '@/lib/seo';
import '../globals.css';
 
type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};
 
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return {
    metadataBase: new URL(SITE_URL),
    title: t('seo.title'),
    description: t('seo.description'),
    applicationName: SITE_NAME,
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({children, params}: Props) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
 
  return (
     <html lang={locale}>
      <body>
        <JsonLd data={localBusinessJsonLd(locale)} />
        <GoogleAnalytics />
        <NextIntlClientProvider locale={locale}>
          {children}
          <Footer />
       </NextIntlClientProvider>
      </body>
    </html>
   
  );
}