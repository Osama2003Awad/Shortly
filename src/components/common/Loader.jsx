export default function Loader({ fullScreen = true }) {
  const wrapperClass = fullScreen
    ? "fixed inset-0 z-50 flex items-center justify-center bg-black/20"
    : "flex items-center justify-center";

  return (
    <div className={wrapperClass} role="status" aria-live="polite">
      <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}