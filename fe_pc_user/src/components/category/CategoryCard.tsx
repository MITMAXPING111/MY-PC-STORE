import React from 'react';
import { Category } from '@/types/category';
import * as LucideIcons from 'lucide-react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  // Safely get the icon component
  const getIcon = (iconName?: string | null): React.ComponentType<any> => {
    if (!iconName) {
      return LucideIcons.Package; // Return a default icon if name is missing
    }

    const icons: Record<string, React.ComponentType<any>> = {
      monitor: LucideIcons.Monitor,
      laptop: LucideIcons.Laptop,
      tv: LucideIcons.Tv,
      cpu: LucideIcons.Cpu,
      circuitboard: LucideIcons.CircuitBoard,
      memorystick: LucideIcons.MemoryStick,
      harddrive: LucideIcons.HardDrive,
      keyboard: LucideIcons.Keyboard,
      mouse: LucideIcons.Mouse,
      headphones: LucideIcons.Headphones,
      package: LucideIcons.Package,
      box: LucideIcons.Box,
      zap: LucideIcons.Zap,
      power: LucideIcons.Power,
      fan: LucideIcons.Fan,
      thermometer: LucideIcons.Thermometer,
      gamepad2: LucideIcons.Gamepad2,
    };

    const IconComponent = icons[iconName.toLowerCase()];
    return IconComponent || LucideIcons.Package; // Fallback to default icon
  };

  const Icon = getIcon(category.icon);

  return (
    <Link
      to={`/categories/${category.id}`}
      className="flex flex-col items-center p-3 bg-white rounded-xl hover:shadow-md transition border border-gray-100 group"
    >
      <div
        className={`w-12 h-12 bg-gradient-to-br rounded-lg flex items-center justify-center text-white mb-2 group-hover:scale-110 transition`}
        style={{
          backgroundImage: `linear-gradient(to bottom right, ${category.color || '#ef4444'}, ${category.color || '#f97316'})`,
        }}
      >
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-xs text-center font-medium">{category.name}</span>
    </Link>
  );
};

