export default function AuthField({ label, error, ...inputProps }) {
  return (
    <label className="block text-sm font-semibold">
      {label}
      <input className="field mt-1 font-normal" {...inputProps} />
      {error && <span className="text-xs font-normal text-red-600">{error}</span>}
    </label>
  );
}
