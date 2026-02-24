import React from "react";

interface StarsetLogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const StarsetLogo: React.FC<StarsetLogoProps> = ({
  width = 300,
  height = 100,
  className = "",
}) => {
  return (
    <div className={className}>
      {/* Logo Image Only */}
      <img
        src="/starset-logo.png"
        alt="Starset Solutions Logo"
        width={width}
        height={height}
        className="object-contain"
      />
    </div>
  );
};

export default StarsetLogo;