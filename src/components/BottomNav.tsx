import React from 'react';
import { Trees, BookOpen, Sliders } from 'lucide-react';

export type NavTab = 'village' | 'library' | 'settings';

interface BottomNavProps {
  active: NavTab;
  onChange: (tab: NavTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ active, onChange }) => {
  const items: { id: NavTab; label: string; Icon: React.FC<{ size?: number }> }[] = [
    { id: 'village', label: 'Village', Icon: Trees },
    { id: 'library', label: 'Library', Icon: BookOpen },
    { id: 'settings', label: 'Settings', Icon: Sliders },
  ];

  return (
    <nav
      style={{
        position: 'absolute',
        bottom: '12px',
        left: '14px',
        right: '14px',
        zIndex: 40,
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        padding: '6px',
        borderRadius: '20px',
        background: 'rgba(17, 30, 26, 0.86)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        border: '1px solid rgba(235, 212, 152, 0.25)',
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45)',
      }}
    >
      {items.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '3px',
              padding: '8px 4px',
              borderRadius: '14px',
              border: 'none',
              background: isActive ? 'rgba(229, 183, 82, 0.22)' : 'transparent',
              color: isActive ? '#f8d77a' : 'rgba(244, 238, 223, 0.65)',
              fontWeight: isActive ? 800 : 600,
              fontSize: '11px',
              cursor: 'pointer',
              transition: 'background 0.16s ease, color 0.16s ease',
            }}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
};
