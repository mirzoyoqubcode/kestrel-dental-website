import { clinic, team } from "@/lib/clinic";
import { Container, SectionIntro } from "./layout";

/**
 * Initials set inside a ring. Clinicians get a solid slate disc, the rest of the team an outline,
 * so the difference in role reads at a glance without photos.
 */
function Monogram({ initials, clinician }: { initials: string; clinician: boolean }) {
  return (
    <svg viewBox="0 0 80 80" className="size-[4.5rem] shrink-0" aria-hidden="true" focusable="false">
      <circle
        cx="40"
        cy="40"
        r="38.5"
        className={clinician ? "fill-slate" : "fill-porcelain stroke-line"}
        strokeWidth={clinician ? 0 : 1}
      />
      <path
        d="M14 52c8 7 17 10.5 26 10.5S58 59 66 52"
        fill="none"
        className={clinician ? "stroke-buff/50" : "stroke-chestnut/45"}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <text
        x="40"
        y="44"
        textAnchor="middle"
        className={`font-display ${clinician ? "fill-enamel" : "fill-slate"}`}
        style={{ fontSize: 26, fontStyle: "italic", letterSpacing: "0.02em" }}
      >
        {initials}
      </text>
    </svg>
  );
}

export function Team() {
  const languages = clinic.languages;
  const spoken = `${languages.slice(0, -1).join(", ")} and ${languages[languages.length - 1]}`;

  return (
    <section aria-labelledby="team-title" id="team" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionIntro id="team-title" title="The team">
            <p>Two dentists, a hygienist and a front desk that answers the phone.</p>
            <p>We speak {spoken}.</p>
          </SectionIntro>
        </div>

        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
          {team.map((member) => (
            <li key={member.name} className="flex items-start gap-5 border-t border-mist pt-6">
              <Monogram initials={member.initials} clinician={Boolean(member.credentials)} />
              <div>
                <h3 className="font-display text-[1.5rem] font-normal leading-tight text-slate">
                  {member.name}
                  {member.credentials ? <span className="text-slate-2">, {member.credentials}</span> : null}
                </h3>
                <p className="mt-1.5 text-[1rem] text-slate-2">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
