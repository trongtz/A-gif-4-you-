// Generated with the tree artwork (public/assets/christmas/christmas-tree.svg).
// Coordinates are percentages of the tree box (viewBox 600 × 820).

export type TreePoint = { x: number; y: number };
export type HangerKind = "gift" | "bell" | "stocking";

export const TREE_ASPECT = 600 / 820;

/** Star centre. */
export const STAR_ANCHOR: TreePoint = {"x":50,"y":9.02};

/** Hook points for interactive message ornaments, spread top-to-bottom. */
export const ORNAMENT_ANCHORS: TreePoint[] = [{"x":30.77,"y":68.04},{"x":27.74,"y":55.02},{"x":15.07,"y":80.45},{"x":35.03,"y":42.29},{"x":68.94,"y":82.54},{"x":50.45,"y":55.26},{"x":78.05,"y":66.68},{"x":42.09,"y":31.16},{"x":71.89,"y":55.11},{"x":58.31,"y":43.67},{"x":39.07,"y":81.75},{"x":62.52,"y":68.4}];

/** Hook points for swinging decorations. */
export const HANGER_ANCHORS: (TreePoint & { kind: HangerKind })[] = [{"x":72.95,"y":43.94,"kind":"gift"},{"x":20.74,"y":56.24,"kind":"bell"},{"x":85.81,"y":68.05,"kind":"gift"},{"x":85.28,"y":82.47,"kind":"stocking"},{"x":23.15,"y":83.85,"kind":"gift"},{"x":65.55,"y":32.97,"kind":"bell"}];

/** Bulb positions along each tier's light wire. */
export const LIGHT_ANCHORS: TreePoint[] = [{"x":47.45,"y":19.08},{"x":51.11,"y":20.45},{"x":54.77,"y":20.81},{"x":44.77,"y":27.45},{"x":49.44,"y":29.1},{"x":54.11,"y":29.96},{"x":58.78,"y":30.01},{"x":63.45,"y":29.27},{"x":36.57,"y":34.88},{"x":41.85,"y":37.35},{"x":47.12,"y":39.17},{"x":52.4,"y":40.33},{"x":57.68,"y":40.84},{"x":62.96,"y":40.7},{"x":68.23,"y":39.91},{"x":33.21,"y":45.85},{"x":38.16,"y":47.95},{"x":43.11,"y":49.64},{"x":48.05,"y":50.93},{"x":53,"y":51.81},{"x":57.95,"y":52.3},{"x":62.9,"y":52.39},{"x":67.85,"y":52.07},{"x":72.79,"y":51.36},{"x":29.85,"y":57.8},{"x":35.13,"y":59.84},{"x":40.41,"y":61.54},{"x":45.69,"y":62.89},{"x":50.96,"y":63.9},{"x":56.24,"y":64.56},{"x":61.52,"y":64.88},{"x":66.8,"y":64.86},{"x":72.07,"y":64.49},{"x":77.35,"y":63.78},{"x":26.67,"y":70.49},{"x":31.67,"y":72.35},{"x":36.67,"y":73.96},{"x":41.67,"y":75.31},{"x":46.67,"y":76.41},{"x":51.67,"y":77.26},{"x":56.67,"y":77.86},{"x":61.68,"y":78.2},{"x":66.68,"y":78.29},{"x":71.68,"y":78.13},{"x":76.68,"y":77.71},{"x":81.68,"y":77.04}];
