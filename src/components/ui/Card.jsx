const Card = ({ children, className = '' }) => {
  return (
    <div className={`gradient-border-wrap ${className}`}>
      <div className="gradient-border-content glass-panel">
        {children}
      </div>
    </div>
  );
};

export default Card;
