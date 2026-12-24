/* Lines of a sports hall floor, painted over each other as in a real gym. Each page shows another corner. */
const VIEWS = {
  centre: "620 60 1000 520",
  key: "60 0 1000 520",
  corner: "1180 300 1000 520",
  arc: "340 260 1000 520",
};

export default function Court({ view = "centre" }) {
  return (
    <svg className="court" viewBox={VIEWS[view]} preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" strokeWidth="7">
        <path className="court__white" d="M80 60H2160V860H80ZM1120 60V860M1120 350a110 110 0 1 0 0 220a110 110 0 1 0 0-220M80 340H460V580H80M460 340a120 120 0 0 1 0 240M2160 340H1780V580H2160M1780 340a120 120 0 0 0 0 240" />
        <path className="court__yellow" d="M300 -20V940M1940 -20V940M300 200H1940M300 720H1940M880 200V720M1360 200V720" />
        <path className="court__coral" d="M80 130a420 330 0 0 1 0 660M2160 130a420 330 0 0 0 0 660M-20 460H700" />
      </g>
    </svg>
  );
}
