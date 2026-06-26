export default function Logo({ size = 44, wordmark = true, variant = 'dark' }) {
  const height = Math.max(30, size)
  const width = Math.round(height * 3.7)

  return (
    <span className={`brand-logo brand-logo--${variant}`}>
      <img
        src="/image/logoBN.png"
        width={width}
        height={height}
        alt="Banco de la Nacion"
        className="brand-logo__img"
      />
      {wordmark && <span className="brand-logo__tag">Core bancario</span>}
    </span>
  )
}
