// Renders a sprite from /assets, or falls back to plain text/emoji.
export default function Ico({ src, className = "" }) {
  return src.startsWith("/")
    ? <img src={src} alt="" draggable={false} className={`inline-block object-contain ${className}`} />
    : <span className={className}>{src}</span>;
}
