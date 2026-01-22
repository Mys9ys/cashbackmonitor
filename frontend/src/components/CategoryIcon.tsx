import React from 'react'

interface CategoryIconProps {
  iconUrl: string | null | undefined;
  categoryName: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

const CategoryIcon: React.FC<CategoryIconProps> = ({ iconUrl, categoryName, size = 'medium', className = '' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-8 h-8',
    large: 'w-10 h-10'
  }

  const altText = iconUrl ? `${categoryName} icon` : 'No icon'

  return (
    <div className={`flex items-center justify-center rounded-full overflow-hidden bg-gray-100 ${sizeClasses[size]} ${className}`}>
      {iconUrl ? (
        <img
          src={iconUrl}
          alt={altText}
          className="w-full h-full object-contain"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = 'none';
          }}
        />
      ) : (
        <span className="text-gray-500 text-xs font-medium">{categoryName[0].toUpperCase()}</span>
      )}
    </div>
  )
}

export default CategoryIcon