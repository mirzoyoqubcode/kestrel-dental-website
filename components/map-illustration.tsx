import { clinic } from "@/lib/clinic";

/**
 * A drawn street map. No map embed and no network requests: the page stays fully static.
 */
export function MapIllustration() {
  return (
    <figure className="overflow-hidden rounded-[1.75rem] border border-mist bg-[#e2eae8]">
      {/* Square on phones (cropped to the studio side of the map), 3:2 from small tablets up. */}
      <div className="aspect-square sm:aspect-[3/2]">
        <svg
          viewBox="0 0 720 480"
          preserveAspectRatio="xMaxYMid slice"
          className="block size-full"
          role="img"
          aria-label={`Street map: ${clinic.name} on Example Avenue, with free parking behind the building.`}
        >
          <defs>
            <pattern id="map-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="8" height="8" fill="#fafcfb" />
              <line x1="0" y1="0" x2="0" y2="8" stroke="#c9d5d3" strokeWidth="3" />
            </pattern>
            <path id="avenue-label" d="M40 352 C 240 338, 460 332, 700 300" />
          </defs>

          {/* Land and city blocks */}
          <rect width="720" height="480" fill="#e2eae8" />
          <g fill="#d5dfdd">
            <rect x="196" y="30" width="190" height="92" rx="6" />
            <rect x="196" y="176" width="190" height="118" rx="6" />
            <rect x="196" y="378" width="190" height="80" rx="6" />
            <rect x="470" y="378" width="140" height="80" rx="6" />
            <rect x="660" y="30" width="60" height="92" rx="6" />
            <rect x="660" y="176" width="60" height="100" rx="6" />
            <rect x="0" y="388" width="140" height="70" rx="6" />
          </g>

          {/* Park with a pond */}
          <rect x="0" y="0" width="142" height="300" fill="#cddbd4" />
          <ellipse cx="70" cy="150" rx="40" ry="26" fill="#c3d6dc" />
          <g fill="#b8ccc3">
            <circle cx="30" cy="40" r="11" />
            <circle cx="62" cy="62" r="9" />
            <circle cx="110" cy="38" r="12" />
            <circle cx="118" cy="230" r="10" />
            <circle cx="34" cy="250" r="12" />
            <circle cx="80" cy="268" r="8" />
          </g>

          {/* Streets */}
          <g stroke="#fafcfb" fill="none" strokeLinecap="round">
            <path d="M-10 148 L730 148" strokeWidth="14" />
            <path d="M168 -10 L168 490" strokeWidth="16" />
            <path d="M440 -10 L440 490" strokeWidth="16" />
            <path d="M636 -10 L636 490" strokeWidth="12" />
            <path d="M-10 352 C 240 338, 460 332, 730 300" strokeWidth="30" />
          </g>
          <path d="M-10 352 C 240 338, 460 332, 730 300" stroke="#d5dfdd" strokeWidth="1.5" strokeDasharray="10 12" fill="none" />

          <text className="font-sans" fontSize="15" fontWeight="600" fill="#4a606b" letterSpacing="0.02em">
            <textPath href="#avenue-label" startOffset="40%">
              Example Avenue
            </textPath>
          </text>

          {/* Parking behind the building */}
          <rect x="462" y="166" width="156" height="52" rx="6" fill="url(#map-hatch)" stroke="#c9d5d3" />
          <rect x="474" y="179" width="26" height="26" rx="6" fill="#1e3039" />
          <text x="487" y="198" textAnchor="middle" className="font-sans" fontSize="16" fontWeight="700" fill="#fafcfb">
            P
          </text>
          <text x="510" y="197" className="font-sans" fontSize="13.5" fontWeight="600" fill="#1e3039">
            Free parking
          </text>

          {/* The studio */}
          <rect x="462" y="228" width="156" height="72" rx="6" fill="#1e3039" />
          <g transform="translate(476 245) scale(1.15)" fill="#e8d9c2">
            <path d="M16 5.2C16.7 5.2 17.2 5.9 17.3 7l.2 2.6c3-.4 7.5-1.2 13.1.2-3.8 1.6-8.2 3.8-12.4 6.6l-.7 3.4 1.2 6.8c-1.7.7-3.7.7-5.4 0l1.2-6.8-.7-3.4C9.6 13.6 5.2 11.4 1.4 9.8c5.6-1.4 10.1-.6 13.1-.2l.2-2.6c.1-1.1.6-1.8 1.3-1.8Z" />
          </g>
          <text x="520" y="262" className="font-sans" fontSize="14" fontWeight="600" fill="#eef3f2">
            Kestrel
          </text>
          <text x="520" y="280" className="font-sans" fontSize="12.5" fill="#eef3f2" fillOpacity="0.75">
            Suite 4
          </text>

          {/* Pin */}
          <g transform="translate(598 280)">
            <ellipse cx="0" cy="22" rx="10" ry="3.5" fill="#1e3039" fillOpacity="0.18" />
            <path d="M0 20 C -6 10, -16 2, -16 -10 A16 16 0 1 1 16 -10 C 16 2, 6 10, 0 20 Z" fill="#9a4a26" />
            <circle cx="0" cy="-10" r="6" fill="#fafcfb" />
          </g>

          {/* North marker */}
          <g transform="translate(686 440)" className="font-sans">
            <circle r="18" fill="#fafcfb" stroke="#c9d5d3" />
            <path d="M0 -11 L5 4 L0 1 L-5 4 Z" fill="#1e3039" />
            <text y="14" textAnchor="middle" fontSize="9" fontWeight="700" fill="#4a606b">
              N
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="flex flex-col gap-1 border-t border-mist bg-porcelain px-5 py-4 text-[0.9375rem] text-slate-2 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          <strong className="font-semibold text-slate">{clinic.address.line1}</strong>
        </p>
        <p>{clinic.parking}.</p>
      </figcaption>
    </figure>
  );
}
