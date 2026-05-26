export function FormField({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-bold uppercase text-slas-on-variant">{label}</span>
      {children}
    </label>
  )
}
