import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '../molecules/sectionHeading';
import { marqueItems } from '@/assets/images/images';

export function SpecialDevelopersSec() {
  const t = useTranslations('guest.home.specialDevelopers');

  return (
    <section className="flex flex-col py-12 px-4 bg-background w-full overflow-hidden">
      <SectionHeading
        title={t('title')}
        subtitle={t('subtitle')}
      />

      <div dir="ltr" className="flex mt-6 w-full overflow-hidden" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0  items-center justify-around ds-animate-marquee"
          >
            {marqueItems.map((item, index) => (
              <div key={index} className="px-8 py-4 shrink-0">
                <Image src={item} alt="" className="w-32 h-32 object-contain" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}