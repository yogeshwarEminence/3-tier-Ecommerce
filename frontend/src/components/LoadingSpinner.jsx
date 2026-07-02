import React from "react";

const LoadingSpinner = ({ fullPage = false, size = 32 }) => {
  const spinner = (
    <div
      style={{
        width: size,
        height: size,
        border: `3px solid var(--color-border)`,
        borderTopColor: "var(--color-primary)",
        borderRadius: "50%",
        animation: "spin 0.7s linear infinite",
      }}
    />
  );

  return (
    <>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      {fullPage ? (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
          {spinner}
        </div>
      ) : (
        spinner
      )}
    </>
  );
};

export default LoadingSpinner;
