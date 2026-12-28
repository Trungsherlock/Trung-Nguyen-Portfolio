import type { ReactNode } from "react";
import type { Project } from "../data/resume";

// Small looping illustrations that stand in until a project has a real video.
// The resting styles are the finished frame, so nothing is missing with motion turned off.

function EmailRow({ y, width }: { y: number; width: number }) {
  return (
    <g>
      <rect x="52" y={y} width="216" height="21" rx="6" className="fill-card stroke-border" />
      <circle cx="65" cy={y + 10.5} r="4.5" className="fill-border" />
      <rect x="77" y={y + 5.5} width="46" height="3.5" rx="1.75" className="fill-muted-foreground/60" />
      <rect x="77" y={y + 12} width={width} height="3.5" rx="1.75" className="fill-border" />
    </g>
  );
}

function SearchArt() {
  return (
    <g className="art-loop">
      <rect x="40" y="16" width="240" height="27" rx="13.5" className="fill-card stroke-border" />
      <g className="fill-none stroke-accent" strokeWidth="1.75" strokeLinecap="round">
        <circle cx="55.5" cy="28.5" r="4" />
        <path d="m58.5 31.5 3 3" />
      </g>
      <text x="69" y="33" fontSize="10.5" className="art-search-text fill-foreground">
        When does my lease end?
      </text>

      <EmailRow y={54} width={120} />
      <EmailRow y={80} width={150} />
      <EmailRow y={106} width={98} />
      <rect
        x="52"
        y="80"
        width="216"
        height="21"
        rx="6"
        strokeWidth="1.5"
        className="art-search-match fill-accent/10 stroke-accent"
      />

      <g className="art-search-lens" strokeWidth="2.25" strokeLinecap="round">
        <circle cx="236" cy="90" r="12" className="fill-accent/15 stroke-accent" />
        <path d="m245 99 8 8" className="fill-none stroke-accent" />
      </g>

      <g className="art-search-answer">
        <rect x="52" y="138" width="124" height="25" rx="8" className="fill-foreground" />
        <text x="62" y="154" fontSize="10.5" fontWeight="500" className="fill-background">
          It ends on June 30.
        </text>
      </g>
    </g>
  );
}

const TILE_X = [33, 99, 165, 231];

function Tile({ x, y, match, className }: { x: number; y: number; match: boolean; className?: string }) {
  return (
    <g className={className}>
      <rect x={x} y={y} width="56" height="62" rx="8" className="fill-card stroke-border" />
      {match ? (
        <circle cx={x + 28} cy={y + 23} r="11" className="fill-accent" />
      ) : (
        <rect x={x + 18} y={y + 13} width="20" height="20" rx="4" className="fill-border" />
      )}
      <rect x={x + 9} y={y + 44} width="32" height="3.5" rx="1.75" className="fill-muted-foreground/60" />
      <rect x={x + 9} y={y + 51} width="18" height="3.5" rx="1.75" className="fill-border" />
    </g>
  );
}

/** Someone likes one item, and similar items move up the feed. */
function FeedArt() {
  return (
    <g className="art-loop">
      {TILE_X.map((x, column) => (
        <Tile
          key={`down-${x}`}
          x={x}
          y={column === 1 ? 20 : 96}
          match={column === 1}
          className={column === 1 ? undefined : `art-feed-down art-step-${column}`}
        />
      ))}
      {TILE_X.map((x, column) => (
        <Tile
          key={`up-${x}`}
          x={x}
          y={column === 1 ? 96 : 20}
          match={column !== 1}
          className={column === 1 ? undefined : `art-feed-up art-step-${column}`}
        />
      ))}
      <g className="art-feed-like">
        <circle cx="153" cy="22" r="9.5" className="fill-foreground" />
        <path
          d="M153 27c-3-2.2-5-3.9-5-6.1 0-1.6 1.2-2.7 2.6-2.7 1 0 1.9.5 2.4 1.4.5-.9 1.4-1.4 2.4-1.4 1.4 0 2.6 1.1 2.6 2.7 0 2.2-2 3.9-5 6.1Z"
          className="fill-background"
        />
      </g>
    </g>
  );
}

function AgentRow({ y, name, meter, children }: { y: number; name: number; meter: string; children: ReactNode }) {
  return (
    <g>
      <rect x="82" y={y} width="180" height="26" rx="6" className="fill-muted stroke-border" />
      {children}
      <rect x="108" y={y + 11} width={name} height="4" rx="2" className="fill-muted-foreground/60" />
      <rect x="176" y={y + 10.5} width="74" height="5" rx="2.5" className="fill-border" />
      <rect x="176" y={y + 10.5} width="74" height="5" rx="2.5" className={`art-meter ${meter} fill-foreground/70`} />
    </g>
  );
}

function AgentsArt() {
  return (
    <g>
      <rect x="46" y="16" width="228" height="148" rx="10" className="fill-card stroke-border" />
      <path d="M71 16.5v147" className="stroke-border" />
      <g className="fill-border">
        <rect x="53" y="28" width="11" height="11" rx="3" />
        <rect x="53" y="47" width="11" height="11" rx="3" className="fill-accent" />
        <rect x="53" y="66" width="11" height="11" rx="3" />
      </g>
      <rect x="82" y="31" width="52" height="5" rx="2.5" className="fill-foreground" />

      <AgentRow y={50} name={44} meter="art-meter-1">
        <circle cx="95" cy="63" r="4" className="art-pulse fill-accent" />
        <circle cx="95" cy="63" r="3.5" className="fill-accent" />
      </AgentRow>
      <AgentRow y={84} name={34} meter="art-meter-2">
        <circle cx="95" cy="97" r="4" className="art-pulse art-pulse-late fill-accent" />
        <circle cx="95" cy="97" r="3.5" className="fill-accent" />
      </AgentRow>
      <AgentRow y={118} name={52} meter="art-meter-3">
        <circle cx="95" cy="131" r="3.5" className="art-agent-busy fill-accent" />
        <path
          d="m91 131 3 3 5.5-6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="art-agent-done fill-none stroke-foreground"
        />
      </AgentRow>
    </g>
  );
}

const BLOCKS = ["forward", "turn right", "forward", "light on"];

/** Code blocks run one at a time and the robot follows them. */
function BlocksArt() {
  return (
    <g className="art-loop">
      {BLOCKS.map((label, index) => {
        const y = 28 + index * 31;
        return (
          <g key={y}>
            <path
              d={`M34 ${y}h12l3 4h10l3-4h58a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H62l-3 4H49l-3-4H34a6 6 0 0 1-6-6V${y + 6}a6 6 0 0 1 6-6Z`}
              className="fill-card stroke-border"
            />
            <path
              d={`M34 ${y}h12l3 4h10l3-4h58a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6H62l-3 4H49l-3-4H34a6 6 0 0 1-6-6V${y + 6}a6 6 0 0 1 6-6Z`}
              strokeWidth="1.5"
              className={`art-block art-block-${index + 1} fill-accent/15 stroke-accent`}
            />
            <text x="40" y={y + 19} fontSize="10.5" fontWeight="500" className="fill-foreground">
              {label}
            </text>
          </g>
        );
      })}

      <rect x="150" y="28" width="142" height="124" rx="10" className="fill-card stroke-border" />
      <path
        d="M180 126V62h80"
        strokeWidth="1.5"
        strokeDasharray="1 6"
        strokeLinecap="round"
        className="fill-none stroke-muted-foreground"
      />
      <g className="art-robot">
        <g className="art-robot-turn">
          <circle r="25" className="art-robot-light fill-accent/25" />
          {[-13, 5].map((y) => (
            <g key={y} className="fill-muted-foreground">
              <rect x="-17.5" y={y} width="5" height="9" rx="1.5" />
              <rect x="12.5" y={y} width="5" height="9" rx="1.5" />
            </g>
          ))}
          <rect x="-13" y="-15" width="26" height="31" rx="7" className="fill-foreground" />
          <circle cx="-5" cy="-9" r="2" className="fill-background" />
          <circle cx="5" cy="-9" r="2" className="fill-background" />
          <circle cy="4" r="6" strokeWidth="2.5" className="fill-none stroke-background/25" />
          <circle cy="4" r="6" strokeWidth="2.5" className="art-robot-ring fill-none stroke-accent" />
        </g>
      </g>
    </g>
  );
}

const ART = {
  search: SearchArt,
  feed: FeedArt,
  agents: AgentsArt,
  blocks: BlocksArt,
};

export function ProjectArt({ art, className }: { art: NonNullable<Project["art"]>; className: string }) {
  const Art = ART[art];
  return (
    <div aria-hidden className={`${className} dot-grid`}>
      <svg viewBox="0 0 320 180" className="art size-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        <Art />
      </svg>
    </div>
  );
}
