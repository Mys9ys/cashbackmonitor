import React from 'react'

interface BankLogoProps {
  logoUrl: string | null | undefined;
  bankName: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const BankLogo: React.FC<BankLogoProps> = ({ logoUrl, bankName, size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  const altText = logoUrl ? `${bankName} logo` : 'No logo'

  return (
    <div className={`flex items-center justify-center rounded-full overflow-hidden bg-gray-100 ${sizeClasses[size]} ${className}`}>
      {logoUrl ? (
        <img
          src={logoUrl}
          alt={altText}
          className="w-full h-full object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
      ) : (
        <span className="text-gray-500 text-xs font-medium">No Logo</span>
      )}
    </div>
  )
}

export default BankLogo