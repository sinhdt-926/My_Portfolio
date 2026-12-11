import { Globe, Grid3x3, Layers, Palette, Sparkles, Wand2 } from 'lucide-react';

interface TechLogoProps {
  name: string;
  size?: number;
  invert?: boolean;
}

const OFFICIAL_LOGOS: Record<string, string> = {
  godot: '/logos/godot.svg',
  gdscript: '/logos/gdscript.svg',
  unity: '/logos/unity.svg',
  csharp: '/logos/csharp.svg',
  git: '/logos/git.svg',
  github: '/logos/github.svg',
};

/**
 * Renders official Devicon SVG brand logos (stored locally in public/logos/)
 * for real tools/languages, and crisp Lucide icons for general concepts.
 */
export function TechLogo({ name, size = 18, invert = false }: TechLogoProps) {
  const key = name.toLowerCase();

  let logoSrc: string | null = null;
  if (key.includes('godot')) logoSrc = OFFICIAL_LOGOS.godot;
  else if (key.includes('gdscript')) logoSrc = OFFICIAL_LOGOS.gdscript;
  else if (key.includes('unity')) logoSrc = OFFICIAL_LOGOS.unity;
  else if (key.includes('c#')) logoSrc = OFFICIAL_LOGOS.csharp;
  else if (key.includes('github')) logoSrc = OFFICIAL_LOGOS.github;
  else if (key === 'git' || key.includes('git')) logoSrc = OFFICIAL_LOGOS.git;

  if (logoSrc) {
    return (
      <img
        src={logoSrc}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        style={{
          width: size,
          height: size,
          objectFit: 'contain',
          flexShrink: 0,
          filter: invert ? 'brightness(0) invert(1)' : undefined,
        }}
      />
    );
  }

  // Non-brand concepts: crisp standard icons
  if (key.includes('web')) return <Globe size={size} color="#0284c7" aria-hidden="true" />;
  if (key.includes('ai')) return <Sparkles size={size} color="#d4321f" aria-hidden="true" />;
  if (key.includes('shader')) return <Palette size={size} color="#7c3aed" aria-hidden="true" />;
  if (key.includes('vfx') || key.includes('ui'))
    return <Wand2 size={size} color="#d97706" aria-hidden="true" />;
  if (key.includes('tilemap')) return <Grid3x3 size={size} color="#15803d" aria-hidden="true" />;
  if (key.includes('level')) return <Layers size={size} color="#478CBF" aria-hidden="true" />;

  return <Sparkles size={size} color="#1b1a17" aria-hidden="true" />;
}
