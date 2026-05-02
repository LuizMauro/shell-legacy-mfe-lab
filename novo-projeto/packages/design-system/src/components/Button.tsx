import React from 'react';
import { tokens } from '../tokens';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({ children, onClick, style }) => (
  <button
    onClick={onClick}
    style={{
      padding: '12px 24px',
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.white,
      borderRadius: tokens.radii.md,
      fontSize: '14px',
      fontWeight: 600,
      ...style,
    }}
  >
    {children}
  </button>
);
