import React, { useEffect, useState } from 'react';
import { Search, Plus, X, Layers } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '../context/LanguageContext';
import TextoAnimado from './TextoAnimado';

const animatedDomains = ['google.com', 'amazon.com', 'netflix.com'];

interface DomainInputHeaderProps {
  selectedDomains: string[];
  primaryDomain?: string;
  onSelectPrimaryDomain?: (domain: string) => void;
  onAddDomain: (domain: string) => void;
  onRemoveDomain: (domain: string) => void;
  onClearAllDomains: () => void;
  onExportPdf: () => void;
  onExportExcel: () => void;
}

export const DomainInputHeader: React.FC<DomainInputHeaderProps> = ({
  selectedDomains,
  primaryDomain,
  onSelectPrimaryDomain,
  onAddDomain,
  onRemoveDomain,
  onClearAllDomains,
  onExportPdf,
  onExportExcel
}) => {
  const { t } = useLanguage();
  const [inputValue, setInputValue] = useState('');
  const isEmpty = selectedDomains.length === 0;
  const [animatedPlaceholder, setAnimatedPlaceholder] = useState('');

  useEffect(() => {
    if (!isEmpty || inputValue) {
      setAnimatedPlaceholder('');
      return;
    }

    let domainIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const domain = animatedDomains[domainIndex];
      characterIndex += deleting ? -1 : 1;
      setAnimatedPlaceholder(domain.slice(0, characterIndex));

      if (!deleting && characterIndex === domain.length) {
        deleting = true;
        timeoutId = setTimeout(tick, 1000);
        return;
      }

      if (deleting && characterIndex === 0) {
        deleting = false;
        domainIndex = (domainIndex + 1) % animatedDomains.length;
      }

      timeoutId = setTimeout(tick, deleting ? 45 : 85);
    };

    timeoutId = setTimeout(tick, 250);
    return () => clearTimeout(timeoutId);
  }, [inputValue, isEmpty]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const domainsToAdd = inputValue
      .split(/[\s,]+/)
      .map(d => d.trim().toLowerCase())
      .filter(d => d.length > 2);

    domainsToAdd.forEach(d => onAddDomain(d));
    setInputValue('');
  };

  // Sem domínios selecionados: layout "hero" centrado, como a primeira página de um app de IA.
  if (isEmpty) {
    const suggestedDomains = ['google.com', 'amazon.com', 'netflix.com'];

    return (
      <div className="bg-background text-foreground min-h-[60vh] flex items-center justify-center px-4">
        <div className="w-full max-w-2xl text-center">
          <TextoAnimado texto={t('domainInput.hero.animatedMessage')} />

          <h1 className="entra text-3xl sm:text-4xl font-bold text-foreground tracking-tight" style={{ animationDelay: '0.2s' }}>
            {t('domainInput.hero.title')}
          </h1>
          <p className="entra text-sm sm:text-base text-muted-foreground mt-3" style={{ animationDelay: '0.4s' }}>
            {t('domainInput.hero.subtitle')}
          </p>

          <form onSubmit={handleSearchSubmit} className="entra relative mt-8" style={{ animationDelay: '0.6s' }}>
            <div className="pulsa relative flex items-center rounded-2xl border border-border bg-muted p-1.5 transition-shadow focus-within:ring-2 focus-within:ring-primary/30">
              <Search className="absolute left-5 h-5 w-5 text-muted-foreground pointer-events-none z-10" />
              <Input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={animatedPlaceholder}
                className="pl-12 pr-28 py-3 h-auto text-sm sm:text-base rounded-xl border-0 shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                autoFocus
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-2.5 gap-1.5 hover:bg-[#3C4043] dark:hover:bg-[#E8EAED] transition-colors"
              >
                {t('domainInput.addButton')}
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            <span className="entra text-xs text-muted-foreground" style={{ animationDelay: '0.8s' }}>{t('domainInput.hero.suggestedLabel')}</span>
            {suggestedDomains.map((d, index) => (
              <button
                key={d}
                type="button"
                onClick={() => onAddDomain(d)}
                className="entra text-xs font-mono px-3 py-1 rounded-full bg-muted text-muted-foreground hover:text-link-hover transition-all"
                style={{ animationDelay: `${0.8 + index * 0.15}s` }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Com domínios ativos: barra compacta no topo, como antes.
  return (
    <div className="bg-background pt-6 pb-6 text-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 flex flex-col items-center text-center">

        {/* Title */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
            {t('domainInput.bar.title')}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {t('domainInput.hero.subtitle')}
          </p>
        </div>

        {/* Input Form Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full max-w-4xl">
          <div className="relative flex items-center bg-muted rounded-2xl p-1 transition-shadow focus-within:ring-2 focus-within:ring-primary/30">
            <Search className="absolute left-5 h-5 w-5 text-muted-foreground pointer-events-none z-10" />
            <Input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t('domainInput.placeholder')}
              className="pl-12 pr-28 py-3 h-auto text-sm sm:text-base rounded-xl border-0 shadow-none bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            />
            <Button
              type="submit"
              size="sm"
              className="absolute right-2.5 gap-1.5"
            >
              {t('domainInput.addButton')}
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {/* Active Domains Chips */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-muted-foreground font-semibold flex items-center gap-1">
            <Layers className="h-3.5 w-3.5 text-brand" />
            {t('domainInput.bar.activeDomainsLabel')}
          </span>

          {/* ALTERADO: chip clicável — clicar troca qual domínio fica em destaque no painel principal */}
          {selectedDomains.map((d) => {
            const isActive = d === primaryDomain;
            return (
              <button
                key={d}
                type="button"
                onClick={() => onSelectPrimaryDomain?.(d)}
                title={isActive ? t('domainInput.bar.activeDomainTooltip') : t('domainInput.bar.inactiveDomainTooltip')}
                className={cn(
                  'inline-flex items-center gap-4 pl-1 pr-0.2 py-0.1 rounded-full font-mono text-xs font-semibold transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'bg-muted text-foreground hover:bg-secondary'
                    : 'text-muted-foreground hover:bg-muted hover:text-link-hover'
                )}
              >
                <span>{d}</span>
                <Button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveDomain(d);
                  }}
                  variant="ghost"
                  size="icon-xs"
                  className={cn(
                    'hover:bg-transparent',
                    isActive ? 'text-muted-foreground hover:text-foreground' : 'text-destructive/50 hover:text-destructive'
                  )}
                  title={t('domainInput.bar.removeDomainTooltip')}
                >
                  <X className="h-3 w-3" />
                </Button>
              </button>
            );
          })}

          <button
            onClick={onClearAllDomains}
            className="text-xs text-muted-foreground hover:text-destructive underline ml-1 cursor-pointer"
          >
            {t('domainInput.bar.clearAll')}
          </button>
        </div>

      </div>
    </div>
  );
};