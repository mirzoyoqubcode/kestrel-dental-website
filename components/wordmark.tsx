import { clinic } from "@/lib/clinic";
import { KestrelMark } from "./kestrel-mark";

/** Mark plus name. Place inside an inline-flex parent (a link or a paragraph). */
export function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <>
      <KestrelMark className={`size-8 shrink-0 ${tone === "dark" ? "text-chestnut" : "text-buff"}`} />
      <span className="whitespace-nowrap leading-none">
        <span className="font-display text-[1.6rem] font-normal tracking-[-0.01em]">{clinic.shortName}</span>{" "}
        <span className={`ml-0.5 text-[0.8125rem] font-medium ${tone === "dark" ? "text-slate-2" : "text-enamel/75"}`}>
          Dental Studio
        </span>
      </span>
    </>
  );
}
