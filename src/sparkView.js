// Presentation-only view of Spark sources. Never changes game state.
export function sparkSources(p) {
  const sources = [];
  const names = p.conduitNames || [];
  for (let i = 0; i < (p.lands || 0); i++) {
    sources.push({ kind: "conduit", name: names[i] || null });
  }
  const rocks = p.sparkRocks || [];
  for (let i = 0; i < (p.manaRocks || 0); i++) {
    sources.push({ kind: "pillar", name: rocks[i] || null });
  }
  for (let i = 0; i < (p.sparkWells || 0); i++) sources.push({ kind: "well", name: "Wellspring" });
  for (let i = 0; i < (p.sparkWeavers || 0); i++) sources.push({ kind: "weaver", name: "Sparkweaver" });
  while (sources.length < (p.mana || 0)) sources.push({ kind: "extra", name: "Extra Spark" });
  return sources;
}
