function FormPanel({ title, subtitle, children, wide = false }) {
  return (
    <div className={`ps-form-panel${wide ? " ps-form-panel--wide" : ""}`}>
      <div className="ps-card ps-card--glass">
        <div className="ps-card__body">
          {title && <h1 className="ps-page-title ps-form-panel__title">{title}</h1>}
          {subtitle && <p className="ps-page-subtitle ps-form-panel__hint">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}

export default FormPanel;
