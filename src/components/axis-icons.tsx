function AxisMark({
  src,
  width,
  height,
}: {
  src: string;
  width: number;
  height: number;
}) {
  return (
    <img
      src={src}
      alt=""
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="size-16 object-contain sm:size-20 lg:size-24"
      aria-hidden="true"
    />
  );
}

export function IconScale() {
  return <AxisMark src="/icons/poids.webp" width={160} height={192} />;
}

export function IconTrophy() {
  return <AxisMark src="/icons/competition.webp" width={160} height={192} />;
}

export function IconRecovery() {
  return <AxisMark src="/icons/recuperation.webp" width={170} height={192} />;
}

export function IconPill() {
  return <AxisMark src="/icons/complements.webp" width={160} height={192} />;
}

export function IconGauge() {
  return <AxisMark src="/icons/performances.webp" width={160} height={192} />;
}