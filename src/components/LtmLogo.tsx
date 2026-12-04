import React from 'react';
import { useWallet } from '../context/PrimeContext';

interface LtmLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const DEFAULT_ORIGINAL_LOGO_SRC =
  './assets/aistudio/ChatGPT_Image_Dec_4__2026__06_44_18_PM_7b571c11.jpg';

/**
 * Renders the exact uploaded original LTM Group 力天集团 logo without altering its colors or pattern.
 */
export const LtmLogo: React.FC<LtmLogoProps> = ({ size = 'md' }) => {
  const { customLogoUrl } = useWallet();
  const src = customLogoUrl || DEFAULT_ORIGINAL_LOGO_SRC;

  const sizeClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-lg'
      : size === 'lg'
      ? 'h-16 w-16 rounded-xl'
      : 'h-11 w-11 rounded-lg';

  return (
    <div
      className={`${sizeClass} bg-white p-0.5 border border-[#D4AF6A]/50 overflow-hidden shrink-0 flex items-center justify-center shadow-sm`}
    >
      <img
        src={src}
        alt="LTM Group 力天集团原版 Logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain"
      />
    </div>
  );
};
