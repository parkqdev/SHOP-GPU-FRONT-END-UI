import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
};

const Button: React.FC<ButtonProps> = ({ children, onClick, disabled }) => {
  return (
    <button disabled={disabled} onClick={onClick} className="btn">
      {children}
    </button>
  );
};

export default Button;
