'use client';

import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '@/components/providers/theme-provider';
import { DropdownMenuItem } from '@/components/ui/dropdown-menu';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return (
    <DropdownMenuItem onClick={toggleTheme}>
      {theme === 'light' && <Sun className="mr-2 h-4 w-4" />}
      {theme === 'dark' && <Moon className="mr-2 h-4 w-4" />}
      {theme === 'system' && <Monitor className="mr-2 h-4 w-4" />}
      <span className="capitalize">{theme} Mode</span>
    </DropdownMenuItem>
  );
}
