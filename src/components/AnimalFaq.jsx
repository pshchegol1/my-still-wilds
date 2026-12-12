import { useEffect } from 'react';
import { ChevronDown, CircleHelp } from 'lucide-react';
import SectionTag from './SectionTag';
import { buildAnimalFaq, faqAnswerText } from '../utils/animalFaq';

// Блок «Частые вопросы» на странице животного: раскрывающиеся ответы
// (<details> — работает без скриптов, с клавиатуры и читалками) плюс те же
// вопросы как структурированные данные FAQPage для поисковиков. Ответы в
// разметке видны на странице, как того требует Google.
const LD_ID = 'animal-faq-jsonld';

export default function AnimalFaq({ animal, accent }) {
  const faq = buildAnimalFaq(animal);

  useEffect(() => {
    if (!faq.length) return undefined;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = LD_ID;
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: faqAnswerText(item) },
      })),
    });
    document.head.appendChild(script);
    return () => script.remove();
    // faq пересобирается на каждый рендер; нужное изменение — другое животное
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animal.slug]);

  if (!faq.length) return null;

  return (
    <section id="faq" className="space-y-6 scroll-mt-10">
      <div className="space-y-3">
        <SectionTag icon={CircleHelp} color={accent}>Common Questions</SectionTag>
        <h2 className="text-[28px] leading-[1.1] tracking-wide text-white md:text-[34px]">
          {animal.name} <span style={{ color: accent }}>FAQ</span>
        </h2>
      </div>

      <div className="space-y-3">
        {faq.map((item) => (
          <details key={item.q} className="group glass glass--sm rounded-2xl">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
              {item.q}
              <ChevronDown className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-open:rotate-180" />
            </summary>
            <div className="px-5 pb-5 text-sm leading-relaxed text-gray-400">
              {item.a ? (
                <p>{item.a}</p>
              ) : (
                <ul className="space-y-2">
                  {item.list.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full" style={{ background: accent }} />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
