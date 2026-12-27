type SvgProps = { className?: string };

// The stem sits at the horizontal centre of the viewBox so it lines up with
// the timeline below it.
export function Seedling({ className }: SvgProps) {
  return (
    <svg className={className} viewBox="492 565 450 340" aria-hidden="true">
      <path
        d="M504 658C600 630 685 665 716 742C640 765 540 735 504 658Z"
        fill="var(--leaf)"
      />
      <path
        d="M718 802C735 715 820 668 929 682C910 775 820 825 718 802Z"
        fill="var(--stem)"
      />
      <path
        d="M714 570C735 588 743 615 721 639C693 623 696 591 714 570Z"
        fill="var(--stem)"
      />
      <g fill="none" strokeWidth="3">
        <path d="M504 658Q620 678 716 741" stroke="var(--stem)" />
        <path
          d="M721 634C719 670 716 710 716 760S717 860 717 905"
          stroke="var(--stem)"
          strokeWidth="7"
        />
        <path d="M717 802Q810 716 929 682" stroke="var(--leaf)" />
      </g>
    </svg>
  );
}

// Stretches to whatever box CSS gives it while keeping a constant line width.
export function Curve({ className }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 0C0 60 100 40 100 100"
        stroke="currentColor"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Roots({ className }: SvgProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 650"
      fill="none"
      stroke="var(--root)"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <g strokeWidth="11">
        <path d="M720 -6C715 85 560 100 440 108C310 118 230 185 205 281C192 350 190 455 96 560" />
        <path d="M720 -6C725 85 880 102 1000 111C1135 120 1205 200 1229 284C1250 350 1255 470 1350 590" />
      </g>
      <g strokeWidth="7">
        <path d="M400 113C270 100 140 100 40 176" />
        <path d="M1010 113C1150 90 1290 100 1410 190" />
      </g>
      <g strokeWidth="5">
        <path d="M203 282Q105 310 50 390" />
        <path d="M190 380Q228 490 190 620" />
        <path d="M1229 282Q1330 308 1390 400" />
        <path d="M1245 383Q1212 490 1252 640" />
      </g>
      <g strokeWidth="3">
        <path d="M120 128Q80 92 24 92" />
        <path d="M90 340Q78 300 30 296" />
        <path d="M1332 142Q1370 94 1424 92" />
        <path d="M1348 340Q1370 300 1420 298" />
      </g>
    </svg>
  );
}
