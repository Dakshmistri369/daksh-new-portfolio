/**
 * src/components/ui/TornClipDefs.tsx
 * Reusable SVG <clipPath> definitions for authentic jagged ripped paper edges.
 */

export function TornClipDefs() {
  return (
    <svg
      aria-hidden="true"
      width="0"
      height="0"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
    >
      <defs>
        <clipPath id="clip-all-edges-rip" clipPathUnits="objectBoundingBox">
          <polygon points="0.012,0.018 0.08,0.004 0.16,0.022 0.24,0.006 0.33,0.021 0.42,0.004 0.51,0.019 0.6,0.005 0.69,0.023 0.78,0.007 0.87,0.021 0.94,0.005 0.992,0.018 0.996,0.13 0.983,0.26 0.997,0.41 0.984,0.56 0.996,0.71 0.985,0.85 0.993,0.982 0.91,0.996 0.82,0.98 0.73,0.995 0.64,0.981 0.54,0.997 0.45,0.981 0.35,0.995 0.26,0.979 0.17,0.994 0.08,0.981 0.01,0.992 0.004,0.86 0.017,0.71 0.004,0.56 0.016,0.41 0.005,0.26 0.017,0.13" />
        </clipPath>
        <clipPath id="clip-corner-tear" clipPathUnits="objectBoundingBox">
          <polygon points="0,0 0.84,0 0.875,0.045 0.91,0.022 0.945,0.082 0.982,0.068 1,0.135 1,1 0.92,0.988 0.84,0.997 0.75,0.984 0.66,0.996 0.56,0.985 0.47,0.997 0.37,0.986 0.27,0.996 0.17,0.985 0.08,0.995 0,0.988" />
        </clipPath>
        <clipPath id="clip-jagged-strip" clipPathUnits="objectBoundingBox">
          <polygon points="0,0.055 0.06,0.01 0.14,0.065 0.22,0.008 0.31,0.06 0.39,0.014 0.47,0.068 0.56,0.01 0.64,0.062 0.73,0.012 0.81,0.066 0.89,0.015 0.95,0.058 1,0.018 1,0.94 0.93,0.99 0.85,0.93 0.77,0.995 0.69,0.935 0.61,0.99 0.52,0.93 0.44,0.99 0.35,0.93 0.27,0.99 0.19,0.935 0.11,0.99 0.04,0.94 0,0.98" />
        </clipPath>
      </defs>
    </svg>
  );
}
