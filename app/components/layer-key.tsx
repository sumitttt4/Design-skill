// The small plate that marks a layer in lists and navigation. Colour comes from data-layer on a parent.
export function LayerKey() {
  return (
    <svg className="stack-key" viewBox="0 0 28 16" aria-hidden="true">
      <path d="M0 6.5v3L14 16l14-6.5v-3L14 13Z" />
      <path d="M14 0l14 6.5L14 13 0 6.5Z" />
    </svg>
  );
}
