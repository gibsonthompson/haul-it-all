import Link from "next/link";
import { metroCities, northGaCities } from "@/lib/citiesData";

// Every town page, linked by name. Used on the homepage, the service hubs, and
// the service pages so each town page gets internal links and crawlers find
// all of them. `label` is the service, e.g. "Junk removal".
export default function CityLinks({ label = "Junk removal", dark = false }) {
  const groups = [
    { name: "North Atlanta suburbs", list: metroCities },
    { name: "Lake Lanier & North Georgia", list: northGaCities },
  ];
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {groups.map((g) => (
        <div key={g.name}>
          <h3 className={`eyebrow ${dark ? "text-green" : "text-green-deep"}`}>{g.name}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {g.list.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/service-areas/${c.slug}`}
                  title={`${label} in ${c.name}, GA`}
                  className={`inline-block rounded-full border-2 px-3.5 py-1.5 text-sm font-bold transition-colors ${dark ? "border-bone/25 text-bone hover:border-green hover:text-green" : "border-ink bg-white text-ink hover:bg-ink hover:text-green"}`}
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
