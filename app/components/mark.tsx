// The mark: a D with an S cut through it. Same path as public/mark.svg and app/icon.svg.
export function Mark({ size = 28 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      <path d="M8 8H32A24 24 0 0 1 50.32 16.5H28A9.75 9.75 0 0 0 28 36H36A1.75 1.75 0 0 1 36 39.5H8ZM54.8 24.5H28A1.75 1.75 0 0 0 28 28H36A9.75 9.75 0 0 1 36 47.5H8V56H32A24 24 0 0 0 54.8 24.5Z" />
    </svg>
  );
}
