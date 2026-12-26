function hash(value: string) {
  return [...value].reduce((sum, char) => sum + char.charCodeAt(0), 0);
}

const palettes: Record<string, { bg: string; primary: string; accent: string; ink: string }> = {
  Seeds: { bg: "#e7f8ec", primary: "#2f9e57", accent: "#c9842a", ink: "#176b38" },
  Fertilizers: { bg: "#eef8e4", primary: "#3d8b4a", accent: "#8fbf4a", ink: "#245c32" },
  "Crop Protection": { bg: "#e6f6f1", primary: "#1f7a5c", accent: "#d9a441", ink: "#145544" },
  "Farm Equipment": { bg: "#eef4ea", primary: "#2b6b45", accent: "#6b8f71", ink: "#1d4a30" },
  Irrigation: { bg: "#e5f7f4", primary: "#1d7a78", accent: "#4fb3a5", ink: "#145854" },
};

function SeedsArt({ name, primary, accent, ink }: { name: string; primary: string; accent: string; ink: string }) {
  const wheat = /wheat|paddy|mustard|basmati/i.test(name);
  return (
    <>
      {wheat ? (
        <>
          <path d="M78 128c8-42 18-70 22-92" stroke={ink} strokeWidth="4" fill="none" />
          <path d="M118 130c-2-40 8-72 18-96" stroke={primary} strokeWidth="4" fill="none" />
          <path d="M156 128c-10-38-6-70 8-94" stroke={accent} strokeWidth="4" fill="none" />
          {[0, 1, 2, 3, 4].map((i) => (
            <ellipse key={i} cx={92 + i * 4} cy={48 + i * 12} rx="10" ry="5" fill={accent} transform={`rotate(-30 ${92 + i * 4} ${48 + i * 12})`} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={`b${i}`} cx={132} cy={46 + i * 14} rx="11" ry="5" fill={primary} />
          ))}
        </>
      ) : (
        <>
          <rect x="70" y="42" width="78" height="92" rx="12" fill={primary} />
          <rect x="78" y="54" width="62" height="28" rx="8" fill="#f7fff8" />
          <circle cx="96" cy="104" r="8" fill={accent} />
          <circle cx="116" cy="112" r="7" fill="#f4e2b8" />
          <circle cx="132" cy="100" r="6" fill={accent} />
          <path d="M148 78c18 8 28 22 30 40" stroke={ink} strokeWidth="3" fill="none" />
        </>
      )}
    </>
  );
}

function FertilizerArt({ name, primary, accent }: { name: string; primary: string; accent: string }) {
  const bottle = /extract|seaweed|liquid|consortium|litre|bio npk/i.test(name);
  if (bottle) {
    return (
      <>
        <rect x="98" y="36" width="28" height="16" rx="4" fill={accent} />
        <rect x="86" y="50" width="52" height="86" rx="16" fill={primary} />
        <rect x="94" y="78" width="36" height="28" rx="6" fill="#f4fff6" />
      </>
    );
  }
  return (
    <>
      <path d="M78 58h84l10 78H68z" fill={primary} />
      <path d="M78 58c8-18 76-18 84 0" fill={accent} />
      <rect x="96" y="82" width="48" height="22" rx="6" fill="#f7fff8" />
      <circle cx="168" cy="118" r="16" fill={accent} opacity="0.7" />
    </>
  );
}

function ProtectionArt({ name, primary, accent, ink }: { name: string; primary: string; accent: string; ink: string }) {
  if (/trap/i.test(name)) {
    return (
      <>
        <rect x="62" y="48" width="52" height="78" rx="8" fill={accent} />
        <rect x="126" y="48" width="52" height="78" rx="8" fill="#5aa7d6" />
        <path d="M70 70h36M70 86h36M134 70h36M134 86h36" stroke="#fff" strokeWidth="3" />
      </>
    );
  }
  return (
    <>
      <rect x="104" y="34" width="22" height="18" rx="4" fill={ink} />
      <path d="M92 52h46l8 84H84z" fill={primary} />
      <rect x="98" y="78" width="34" height="24" rx="6" fill="#f4fff8" />
      <path d="M148 46c18-8 28 6 22 18" stroke={accent} strokeWidth="5" fill="none" />
      <circle cx="176" cy="70" r="6" fill={accent} />
    </>
  );
}

function EquipmentArt({ name, primary, accent, ink }: { name: string; primary: string; accent: string; ink: string }) {
  if (/sprayer/i.test(name)) {
    return (
      <>
        <rect x="86" y="48" width="58" height="84" rx="18" fill={primary} />
        <rect x="104" y="34" width="22" height="18" rx="4" fill={ink} />
        <path d="M144 70h28l10 18" stroke={accent} strokeWidth="5" fill="none" />
        <circle cx="186" cy="92" r="7" fill={accent} />
      </>
    );
  }
  if (/hoe|spares|drill/i.test(name)) {
    return (
      <>
        <rect x="116" y="28" width="10" height="96" rx="4" fill={ink} />
        <path d="M78 118h86l-10 18H88z" fill={primary} />
        <circle cx="168" cy="58" r="18" fill={accent} opacity="0.8" />
      </>
    );
  }
  return (
    <>
      <circle cx="120" cy="86" r="36" fill={primary} />
      <circle cx="120" cy="86" r="14" fill="#f7fff8" />
      <rect x="156" y="80" width="42" height="12" rx="6" fill={accent} />
    </>
  );
}

function IrrigationArt({ primary, accent, ink }: { primary: string; accent: string; ink: string }) {
  return (
    <>
      <path d="M40 108c30-18 50-18 80 0s50 18 80 0" stroke={primary} strokeWidth="8" fill="none" />
      <path d="M40 78c30-18 50-18 80 0s50 18 80 0" stroke={accent} strokeWidth="8" fill="none" />
      {[56, 96, 136, 176].map((x) => (
        <g key={x}>
          <circle cx={x} cy="108" r="5" fill={ink} />
          <path d={`M${x} 114v16`} stroke={ink} strokeWidth="3" />
        </g>
      ))}
    </>
  );
}

export function ProductArt({
  category,
  name,
  size = "md",
}: {
  category?: string;
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const palette = palettes[category || ""] || palettes.Seeds;
  const tilt = (hash(name) % 9) - 4;
  const height = size === "sm" ? "h-20" : size === "lg" ? "h-72" : "h-44";

  return (
    <div className={`relative overflow-hidden rounded-[1.4rem] ${height}`} style={{ background: palette.bg }}>
      <svg viewBox="0 0 240 160" className="h-full w-full" style={{ transform: `rotate(${tilt / 8}deg) scale(1.04)` }}>
        <circle cx="198" cy="28" r="34" fill={palette.accent} opacity="0.22" />
        <circle cx="28" cy="132" r="26" fill={palette.primary} opacity="0.12" />
        <path d="M0 124c46-28 78-16 118-6 42 10 78 4 122-20v62H0z" fill={palette.primary} opacity="0.14" />
        {category === "Fertilizers" && <FertilizerArt name={name} primary={palette.primary} accent={palette.accent} />}
        {category === "Crop Protection" && <ProtectionArt name={name} primary={palette.primary} accent={palette.accent} ink={palette.ink} />}
        {category === "Farm Equipment" && <EquipmentArt name={name} primary={palette.primary} accent={palette.accent} ink={palette.ink} />}
        {category === "Irrigation" && <IrrigationArt primary={palette.primary} accent={palette.accent} ink={palette.ink} />}
        {(category === "Seeds" || !category || !palettes[category]) && (
          <SeedsArt name={name} primary={palette.primary} accent={palette.accent} ink={palette.ink} />
        )}
      </svg>
      {size !== "sm" && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-semibold text-leaf-dark shadow-sm">
          {category || "Farm input"}
        </span>
      )}
    </div>
  );
}
