import './Loader.css'

export default function Loader({ message = 'Cargando', error = '' }) {
  return (
    <div className={`loader${error ? ' loader--error' : ''}`} role={error ? 'alert' : 'status'} aria-live="polite">
      <div className="loader__sky" aria-hidden="true" />
      <div className="loader__panel">
        <div className="loader__orbit" aria-hidden="true">
          <svg className="loader__globe" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.25" />
            <ellipse cx="12" cy="12" rx="3.4" ry="8.25" />
            <path d="M4 12h16" />
            <path d="M5.2 8.4c2.1 1.1 4.4 1.6 6.8 1.6s4.7-.5 6.8-1.6" />
            <path d="M5.2 15.6c2.1-1.1 4.4-1.6 6.8-1.6s4.7.5 6.8 1.6" />
          </svg>
          {!error && <span className="loader__star" />}
        </div>
        <p className="loader__brand">Tu idea digital</p>
        <p className="loader__sub">JRNCarrizo</p>
        {error ? (
          <>
            <p className="loader__status">No se pudo cargar</p>
            <p className="loader__text">{error}</p>
          </>
        ) : (
          <p className="loader__status">
            {message}
            <span className="loader__dots" aria-hidden="true">
              <i /><i /><i />
            </span>
          </p>
        )}
      </div>
    </div>
  )
}
