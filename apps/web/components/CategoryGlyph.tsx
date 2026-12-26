const glyphs: Record<string, string> = {
  Seeds: "M12 20c6-1 9-6 9-12-6 1-10 5-11 12 4 0 7-1 9-3",
  Fertilizers: "M7 8h10l2 12H5L7 8zm2-3h6l1 3H8l1-3z",
  "Crop Protection": "M12 3l7 4v5c0 5-3 8-7 9-4-1-7-4-7-9V7l7-4z",
  "Farm Equipment": "M4 16l6-6 3 3 7-7 2 2-9 9-3-3-4 4-2-2z",
  Irrigation: "M4 14c3-3 5-3 8 0s5 3 8 0M4 9c3-3 5-3 8 0s5 3 8 0",
};

export function CategoryGlyph({ name }: { name: string }) {
  return (
    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-leaf-dark shadow-sm">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d={glyphs[name] || glyphs.Seeds} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
