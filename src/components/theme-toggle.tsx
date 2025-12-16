'use client';

import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from '@/components/providers/theme-provider';
import { Button } from '@/components/ui/button';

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
    <Button variant="outline" size="lg" onClick={toggleTheme} className="w-full justify-start">
      {theme === 'light' && <Sun className="mr-2 h-4 w-4" />}
      {theme === 'dark' && <Moon className="mr-2 h-4 w-4" />}
      {theme === 'system' && <Monitor className="mr-2 h-4 w-4" />}
      <span className="capitalize">{theme} Mode</span>
    </Button>
  );
}
