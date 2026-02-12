import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import GoogleAnalytics from '@/components/GoogleAnalytics';
import { Footer } from '@/components/Footer';
import '../globals.css';
 
type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};
 
export default async function LocaleLayout({children, params}: Props) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
 
  return (
     <html lang={locale}>
      <body>
        <GoogleAnalytics />
        <NextIntlClientProvider locale={locale}>
          {children}
          <Footer />
       </NextIntlClientProvider>
      </body>
    </html>
   
  );
}