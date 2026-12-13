import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';

interface DepthLayerCardProps {
  children: ReactNode;
  className?: string;
  accent?: boolean;
  onClick?: () => void;
}

export function DepthLayerCard({
  children,
  className = '',
  accent = false,
  onClick,
}: DepthLayerCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [pose, setPose] = useState({ rx: 0, ry: 0, sheenX: 50, sheenY: 20, hovered: false });

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsFinePointer(fine && !reduced);
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    setPose({
      rx: Number(((0.5 - ny) * 5.2).toFixed(2)),
      ry: Number(((nx - 0.5) * 6.2).toFixed(2)),
      sheenX: Math.round(nx * 100),
      sheenY: Math.round(ny * 100),
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setPose({ rx: 0, ry: 0, sheenX: 50, sheenY: 20, hovered: false });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isFinePointer
          ? `perspective(1200px) rotateX(${pose.rx}deg) rotateY(${pose.ry}deg) translateZ(0)`
          : undefined,
        transition: pose.hovered
          ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms ease'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
      }}
      className={`group relative preserve-3d rounded-xl will-change-transform ${
        accent ? 'titanium-glass-featured' : 'titanium-glass'
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Cool brushed-platinum specular highlight strictly inside card surface */}
      {isFinePointer && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{
            background: `radial-gradient(420px circle at ${pose.sheenX}% ${pose.sheenY}%, rgba(226, 232, 240, 0.08), transparent 60%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
