import Icon from "@/components/Icon";
import { faqs as defaultFaqs } from "@/lib/site";

// Every question AND answer is in the server-rendered HTML, so Google and AI
// answer engines can read all of them. <details> handles open/close natively
// with no JavaScript. Pass `items` to show a page's own FAQs.
export default function Faq({ items = defaultFaqs }) {
  return (
    <div className="mx-auto max-w-3xl divide-y-2 divide-ink frame bg-white p-0">
      {items.map((f, i) => (
        <details key={f.q} open={i === 0} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-lg tracking-tight text-ink sm:text-xl">{f.q}</h3>
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-green text-ink transition-colors group-open:bg-ink group-open:text-green">
              <Icon name="plus" className="h-4 w-4 transition-transform group-open:rotate-45" stroke={2.5} />
            </span>
          </summary>
          <p className="-mt-1 px-6 pb-6 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
