import { cn } from "@/lib/utils";

export function Cloud({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 170 80" fill="none" aria-hidden="true">
      <path d="M33 65C14 65 5 54 9 43C13 32 26 29 36 34C38 17 51 7 67 10C77 12 84 18 88 27C96 7 124 5 134 26C153 22 166 33 163 47C160 59 148 65 132 65H33Z" fill="var(--card)" opacity="0.9" />
    </svg>
  );
}

export function GardenScene({ className, simple = false }: { className?: string; simple?: boolean }) {
  return (
    <svg className={cn("w-full", className)} viewBox="0 0 1440 390" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <g className="animate-sun" opacity="0.9">
        <circle cx="1190" cy="70" r="45" fill="var(--sunshine)" />
        {Array.from({ length: 12 }).map((_, index) => (
          <line key={index} x1="1190" y1="5" x2="1190" y2="-10" stroke="var(--sunshine)" strokeWidth="7" strokeLinecap="round" transform={`rotate(${index * 30} 1190 70)`} />
        ))}
      </g>
      <path d="M0 235C180 140 330 160 500 235C685 320 780 135 995 190C1175 235 1290 170 1440 115V390H0V235Z" fill="var(--leaf-pale)" />
      <path d="M0 275C170 215 315 265 475 295C655 330 790 220 945 245C1125 275 1245 235 1440 195V390H0V275Z" fill="var(--leaf)" opacity="0.72" />
      <path d="M0 340C230 275 355 350 570 335C790 320 995 280 1180 330C1290 360 1370 335 1440 315V390H0V340Z" fill="var(--primary)" />
      <path d="M-30 350C215 280 335 365 560 350C800 335 920 295 1170 345C1300 372 1375 360 1470 330" stroke="var(--sky)" strokeWidth="30" strokeLinecap="round" />
      <path d="M-30 346C215 276 335 361 560 346C800 331 920 291 1170 341C1300 368 1375 356 1470 326" stroke="var(--sky-pale)" strokeWidth="7" strokeLinecap="round" opacity="0.7" />
      {!simple && (
        <g className="animate-sprout">
          <path d="M176 324V267M1115 332V270M1320 326V283" stroke="var(--forest)" strokeWidth="7" strokeLinecap="round" />
          <path d="M176 285C151 282 143 265 145 250C165 250 178 262 176 285ZM177 276C180 254 196 246 211 250C208 268 196 278 177 276Z" fill="var(--forest)" />
          <path d="M1115 294C1090 290 1082 273 1085 258C1105 259 1117 271 1115 294ZM1116 282C1120 260 1136 252 1151 257C1147 275 1135 285 1116 282Z" fill="var(--forest)" />
          <path d="M1320 299C1302 296 1294 284 1296 272C1311 272 1321 282 1320 299ZM1321 291C1325 276 1336 270 1348 274C1345 287 1335 293 1321 291Z" fill="var(--forest)" />
        </g>
      )}
      <g fill="var(--peach)">
        <circle cx="92" cy="329" r="8" /><circle cx="111" cy="329" r="8" /><circle cx="101" cy="316" r="8" /><circle cx="101" cy="341" r="8" />
        <circle cx="1240" cy="320" r="8" /><circle cx="1259" cy="320" r="8" /><circle cx="1249" cy="307" r="8" /><circle cx="1249" cy="332" r="8" />
      </g>
      <g fill="var(--sunshine)"><circle cx="101" cy="329" r="6" /><circle cx="1249" cy="320" r="6" /></g>
    </svg>
  );
}

export function Butterfly({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 54 44" fill="none" aria-hidden="true">
      <path d="M25 22C17 3 2 4 4 16C5 24 15 27 25 22ZM29 22C37 3 52 4 50 16C49 24 39 27 29 22Z" fill="var(--peach)" />
      <path d="M25 24C14 23 10 33 16 37C22 40 26 32 25 24ZM29 24C40 23 44 33 38 37C32 40 28 32 29 24Z" fill="var(--sunshine)" />
      <path d="M27 17V31M27 17L23 11M27 17L31 11" stroke="var(--brown)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
