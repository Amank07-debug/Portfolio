/**
 * Campus layout. Block names and adjacency follow the student-made USICT ONE
 * campus map (https://usict1.vercel.app/campus), which is itself illustrative
 * and not to scale. Positions, sizes and colours are artistic choices.
 * World axes: +x east, -z north. Gate 1 is on the south edge (Sector 16C road).
 */
export type LocationId = 'gate' | 'classroom' | 'lab' | 'tnp' | 'library' | 'devroom';
export type Facing = 'n' | 's' | 'e' | 'w';

export type BuildingDef = {
  id: string;
  name: string;
  pos: [number, number];
  size: [number, number, number];
  color: string;
  facing: Facing;
  location?: LocationId;
  dome?: boolean;
  dev?: boolean;
};

export const WORLD_HALF = 66;
export const GATE_Z = 60;

export const buildings: BuildingDef[] = [
  { id: 'admin', name: 'Administrative Block', pos: [-26, 38], size: [20, 9, 12], color: '#a9503a', facing: 'e', location: 'tnp' },
  { id: 'bblock', name: 'B-Block', pos: [-32, 6], size: [14, 12, 24], color: '#b25c3e', facing: 'e', location: 'classroom' },
  { id: 'cblock', name: 'C-Block · USICT', pos: [-24, -28], size: [20, 13, 14], color: '#a8533b', facing: 's' },
  { id: 'dblock', name: 'D-Block · USICT', pos: [6, -34], size: [24, 14, 13], color: '#b0583d', facing: 's', location: 'lab' },
  { id: 'cc', name: 'Computer Centre', pos: [32, -30], size: [13, 8, 13], color: '#9f4c37', facing: 'w' },
  { id: 'eblock', name: 'E-Block', pos: [34, -2], size: [13, 11, 20], color: '#ab553b', facing: 'w' },
  { id: 'library', name: 'Central Library', pos: [30, 30], size: [18, 10, 16], color: '#b8623f', facing: 'w', location: 'library', dome: true },
  { id: 'canteen', name: 'Central Canteen', pos: [14, 44], size: [11, 6, 9], color: '#9c4b36', facing: 'w' },
  { id: 'devroom', name: 'Dev Room', pos: [-6, -56], size: [16, 7, 10], color: '#151a33', facing: 's', location: 'devroom', dev: true },
];

/** Point just outside the entrance, where the interaction trigger sits. */
export function doorOf(b: BuildingDef, out = 3): [number, number] {
  const [x, z] = b.pos;
  const [w, , d] = b.size;
  switch (b.facing) {
    case 'n': return [x, z - d / 2 - out];
    case 's': return [x, z + d / 2 + out];
    case 'e': return [x + w / 2 + out, z];
    case 'w': return [x - w / 2 - out, z];
  }
}

export const facingYaw: Record<Facing, number> = { s: 0, e: Math.PI / 2, n: Math.PI, w: -Math.PI / 2 };

export type LocationDef = {
  id: LocationId;
  name: string;
  status: string;
  blurb: string;
  quote: string;
  trigger: [number, number];
  spawn: [number, number];
};

function loc(id: LocationId, name: string, status: string, blurb: string, quote: string): LocationDef {
  if (id === 'gate') return { id, name, status, blurb, quote, trigger: [0, GATE_Z - 3], spawn: [0, GATE_Z - 5] };
  const b = buildings.find((x) => x.location === id)!;
  return { id, name, status, blurb, quote, trigger: doorOf(b, 3), spawn: doorOf(b, 7) };
}

export const locations: LocationDef[] = [
  loc('gate', 'Gate 1 · Main Entrance', 'ARRIVING', 'Where the story starts: who I am, in one screen.', 'Took this road every morning since 2024.'),
  loc('classroom', 'Classroom · B-Block', 'IN LECTURE', 'Back bench, laptop open. My intro, education and college journey.', 'Back row. Notes in one tab, code in the other.'),
  loc('lab', 'Computer Lab · D-Block', 'CODING', 'Workstations and the stack I actually use.', "If I'm not in class, I'm probably here."),
  loc('tnp', 'Training & Placement Cell', 'COORDINATING', 'Placement drives, recruiters, schedules, and my internship.', 'Spreadsheets, recruiter calls, and a lot of chai.'),
  loc('library', 'Central Library', 'LEARNING', 'Coursework and the things I study on my own time.', 'Quiet floor, loud thoughts.'),
  loc('devroom', 'Dev Room', 'SHIPPING', 'The project vault. Every build gets its own little world.', 'This is where the side projects live.'),
];

export const locationById = Object.fromEntries(locations.map((l) => [l.id, l])) as Record<LocationId, LocationDef>;

/** Hand-laid road (asphalt) and path (sandstone) rectangles: centre x/z, width, depth. */
export type Rect = { x: number; z: number; w: number; d: number; kind: 'road' | 'path' };
export const roads: Rect[] = [
  // ring around the central lawn
  { x: 0, z: -17, w: 56, d: 6, kind: 'road' },
  { x: 0, z: 17, w: 56, d: 6, kind: 'road' },
  { x: -17, z: 0, w: 6, d: 28, kind: 'road' },
  { x: 17, z: 0, w: 6, d: 28, kind: 'road' },
  // main road from Gate 1
  { x: 0, z: 43, w: 7, d: 46, kind: 'road' },
  // north service road towards the Dev Room
  { x: -10, z: -33, w: 4.5, d: 28, kind: 'road' },
  { x: -5, z: -46, w: 34, d: 4.5, kind: 'road' },
  // walkways to entrances
  { x: -9.75, z: 38, w: 12.5, d: 3.2, kind: 'path' },
  { x: 6, z: 44, w: 5, d: 3.2, kind: 'path' },
  { x: 12.25, z: 30, w: 17.5, d: 3.2, kind: 'path' },
  { x: -22.5, z: 6, w: 5, d: 3.2, kind: 'path' },
  { x: 23.75, z: -2, w: 7.5, d: 3.2, kind: 'path' },
  { x: 6, z: -23.75, w: 3.2, d: 7.5, kind: 'path' },
  { x: 22, z: -26.5, w: 3.2, d: 13, kind: 'path' },
  { x: 23.75, z: -31.5, w: 3.5, d: 3.2, kind: 'path' },
  { x: -6, z: -49.5, w: 3.2, d: 3, kind: 'path' },
  { x: 0, z: 68, w: 30, d: 12, kind: 'path' },
];

export const inRect = (x: number, z: number, r: Rect, pad = 0) =>
  Math.abs(x - r.x) < r.w / 2 + pad && Math.abs(z - r.z) < r.d / 2 + pad;
