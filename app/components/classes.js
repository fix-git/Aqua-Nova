export function cn(...args) {
  return args
    .flatMap((v) =>
      v && typeof v === "object" ? Object.keys(v).filter((k) => v[k]) : v,
    )
    .filter(Boolean)
    .join(" ");
}
