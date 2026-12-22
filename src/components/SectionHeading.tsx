import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { AnimatedText } from './AnimatedText';

interface Props {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({ eyebrow, title, text, align = 'left', className = '' }: Props) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>
          <span className="h-0.5 w-8 rounded-full bg-gradient-to-r from-brand-blue to-brand-red" />
          {eyebrow}
        </span>
      </Reveal>
      <h2 className="mt-5 text-h2">
        <AnimatedText>{title}</AnimatedText>
      </h2>
      {text && (
        <Reveal delay={0.2}>
          <p className="mt-6 text-lead text-muted">{text}</p>
        </Reveal>
      )}
    </div>
  );
}
