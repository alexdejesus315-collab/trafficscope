import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import LogoLupa from './LogoLupa';
import Logo from './Logo';

type Section = 'blog' | 'news';

interface SectionHeaderProps {
  section?: Section;
  isTranslating?: boolean;
  actions?: ReactNode;
}

export function SectionHeader({ section, isTranslating = false, actions }: SectionHeaderProps) {
  const { t } = useLanguage();

  const navLinkClass = (active: boolean) =>
    `rounded-full px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors max-[360px]:px-1.5 max-[360px]:text-[11px] ${
      active
        ? 'bg-muted text-foreground'
        : 'text-sidebar-foreground hover:bg-sidebar-accent/70'
    }`;

  return (
    <header className="sticky top-0 z-[60] bg-sidebar/95 text-sidebar-foreground backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-2 px-3 max-[360px]:px-2 sm:px-6 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-3 transition-opacity hover:opacity-80">
          <LogoLupa className="h-9 w-auto shrink-0 text-sidebar-foreground sm:hidden" lineColor="var(--sidebar)" />
          <div className="hidden sm:block">
            <Logo className="h-6 text-sidebar-foreground" />
          </div>
          <span className="sr-only">TrafficScope</span>
        </Link>

        <div className="flex min-w-0 items-center gap-1 max-[360px]:gap-0 sm:gap-2">
          <nav aria-label="Navegação principal" className="flex shrink-0 items-center gap-1 max-[360px]:gap-0">
            <Link to="/blog" aria-current={section === 'blog' ? 'page' : undefined} className={navLinkClass(section === 'blog')}>
              {t('nav.blog')}
            </Link>
            <Link to="/noticias" aria-current={section === 'news' ? 'page' : undefined} className={navLinkClass(section === 'news')}>
              Notícias
            </Link>
          </nav>

          {isTranslating && (
            <span className="hidden whitespace-nowrap text-xs text-sidebar-foreground/70 md:inline">
              {t('blog.translating', 'A traduzir...')}
            </span>
          )}

          {actions}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}