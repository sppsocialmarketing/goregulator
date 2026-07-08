import { site } from '@/lib/site';

type SiteLogoProps = {
  className?: string;
  showText?: boolean;
};

export function SiteLogo({ className = '', showText = false }: SiteLogoProps) {
  return (
    <span className={`siteLogo ${className}`.trim()}>
      <img src={site.logoPath} alt={`${site.name} logo`} className="siteLogoImage" />
      {showText ? <span className="siteLogoText">{site.name}</span> : null}
    </span>
  );
}
