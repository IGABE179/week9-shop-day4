export function Button({ loading = false, disabled = false, children, className = "", ...props }) {
  return (
    <button {...props} className={`btn ${className}`} disabled={loading || disabled}>
      {loading ? "Loading..." : children}
    </button>
  )
}