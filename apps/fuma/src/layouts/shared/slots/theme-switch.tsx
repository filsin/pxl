'use client';
import { cva } from 'class-variance-authority';
import { Airplay, Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { type ComponentProps, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { cn } from '../../../lib/cn';
import { useTranslations } from '@fuma-translate/react';

const itemVariants = cva('size-6.5 p-1.5 text-teal-900/72 dark:text-[#888888]', {
  variants: {
    active: {
      true: 'bg-teal-900/14 text-teal-900 dark:bg-[#303030] dark:text-white',
      false: 'text-teal-900/72 dark:text-[#888888]',
    },
  },
});

const themes = [['light', Sun] as const, ['dark', Moon] as const, ['system', Airplay] as const];

export interface ThemeSwitchProps extends ComponentProps<'div'> {
  mode?: 'light-dark' | 'light-dark-system';
}

export function ThemeSwitch({ className, mode = 'light-dark', ...props }: ThemeSwitchProps) {
  const { setTheme, theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const t = useTranslations({ note: 'theme switcher' });
  const themeAriaLabels = {
    light: t('Light', { note: 'aria-label' }),
    dark: t('Dark', { note: 'aria-label' }),
    system: t('System', { note: 'aria-label' }),
  };

  const handleThemeChange = (newTheme: string) => {
    if (document?.startViewTransition) {
      document.startViewTransition(() => flushSync(() => setTheme(newTheme)));
    } else {
      setTheme(newTheme);
    }
  };

  useEffect(() => {
    setMounted(true);
  }, []);

  if (mode === 'light-dark') {
    const value = mounted ? resolvedTheme : null;
    const Icon = value === 'dark' ? Moon : Sun;

    return (
      <button
        className={cn(
          'inline-flex size-20 items-center justify-center p-0 text-teal-900/72 transition-colors hover:text-teal-900 dark:text-[#888888] dark:hover:text-white',
          className,
        )}
        aria-label={t('Toggle Theme', { note: 'aria-label' })}
        onClick={() => handleThemeChange(value === 'light' ? 'dark' : 'light')}
        data-theme-toggle=""
      >
        <Icon fill="currentColor" className="size-16" />
      </button>
    );
  }

  const container = cn(
    'inline-flex items-center rounded-full border p-1 overflow-hidden *:rounded-full',
    className,
  );

  const value = mounted ? theme : null;

  return (
    <div className={container} data-theme-toggle="" {...props}>
      <button
        aria-label={themeAriaLabels.light}
        className={cn(itemVariants({ active: value === 'light' }))}
        onClick={() => handleThemeChange('light')}
      >
        <Sun className="size-full" fill="currentColor" />
      </button>
      <button
        aria-label={themeAriaLabels.dark}
        className={cn(itemVariants({ active: value === 'dark' }))}
        onClick={() => handleThemeChange('dark')}
      >
        <Moon className="size-full" fill="currentColor" />
      </button>
      <button
        aria-label={themeAriaLabels.system}
        className={cn(itemVariants({ active: value === 'system' }))}
        onClick={() => handleThemeChange('system')}
      >
        <Airplay className="size-full" fill="currentColor" />
      </button>
    </div>
  );
}
