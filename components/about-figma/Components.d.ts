// Components.d.ts — the complete catalog of the 1 component(s) in
// Components.bundle.js. READ THIS FILE BEFORE USING THE BUNDLE: component
// names are derived from Figma layer names (sanitized to PascalCase,
// deduplicated) and may differ from what the design calls them — the
// "figma layer" comment above each interface maps them back.
// After the bundle <script> loads, every component is a window global
// (e.g. window.BinkCBus6133102316) and usable directly in JSX.
import * as React from 'react';

// figma layer: "33102316_bink_c_bus_61_tale_01 [Converted] copy 1" (node 1:42)
export interface BinkCBus6133102316Props {
  className?: string;
  style?: React.CSSProperties;
}

declare const BinkCBus6133102316: React.FC<BinkCBus6133102316Props>;
declare global {
  interface Window {
    BinkCBus6133102316: React.FC<BinkCBus6133102316Props>;
  }
}
