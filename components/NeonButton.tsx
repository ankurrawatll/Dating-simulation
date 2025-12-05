import React from 'react';

interface NeonButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

export default function NeonButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: NeonButtonProps) {
  const baseStyles = `
    px-8 py-4 rounded-full font-semibold text-lg
    transition-all duration-300 ease-in-out
    transform hover:scale-105 active:scale-95
  `;

  const variants = {
    primary: `
      bg-gradient-neon text-white
      shadow-neon-glow hover:shadow-neon-purple
      hover:bg-gradient-neon-hover
    `,
    secondary: `
      glass text-white border-2 border-neon-purple/50
      hover:border-neon-purple hover:shadow-neon-purple
      hover:bg-white/20
    `,
    outline: `
      bg-transparent text-white border-2 border-neon-violet
      hover:bg-neon-violet/20 hover:shadow-neon-violet
    `,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}

