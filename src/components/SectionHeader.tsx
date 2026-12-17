import type { ReactNode } from 'react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, HelpCircle, Info, Mail, Menu, Shield, X } from 'lucide-react';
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
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const companyLinks = [
    { to: '/sobre', icon: Info, label: t('nav.companyLinks.about.label') },
    { to: '/faq', icon: HelpCircle, label: t('nav.companyLinks.faq.label') },
    { to: '/politica-privacidade', icon: Shield, label: t('nav.companyLinks.privacy.label') },
    { to: '/termos-de-uso', icon: FileText, label: t('nav.companyLinks.terms.label') },
    { to: '/suporte', icon: Mail, label: t('nav.companyLinks.support.label') },
  ];

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (menuToggleRef.current?.contains(event.target as Node)) return;
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsMenuOpen(false);
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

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
          <div className="hidden lg:block">
            <LanguageSwitcher />
          </div>

          <div className="relative">
            <button
              ref={menuToggleRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-label={t(isMenuOpen ? 'nav.menu.close' : 'nav.menu.open')}
              title={t(isMenuOpen ? 'nav.menu.close' : 'nav.menu.open')}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-sidebar-foreground transition-colors hover:bg-sidebar-accent/70"
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            {isMenuOpen && (
              <div
                ref={menuRef}
                className="absolute right-0 top-[calc(100%+10px)] z-50 w-[260px] overflow-hidden rounded-2xl bg-popover p-2 animate-in fade-in slide-in-from-top-1 duration-150"
              >
                <div className="px-2 pt-1 pb-2 lg:hidden">
                  <LanguageSwitcher />
                </div>
                <div className="mt-1 border-t border-border pt-1">
                  {companyLinks.map(({ to, icon: Icon, label }) => (
                    <Link
                      key={to}
                      to={to}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent/50"
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}