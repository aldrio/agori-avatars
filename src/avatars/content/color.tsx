export interface ColorProps {
  id: string;
  color: string;
  preview?: boolean;
}

export function Color({ id, color }: ColorProps) {
  return (
    <pattern
      id={id}
      width={1}
      height={1}
      patternContentUnits="objectBoundingBox"
    >
      <rect fill={color} width={1} height={1} />
    </pattern>
  );
}
