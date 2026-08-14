'use client';

import React from 'react';

interface FuriganaTextProps {
  text: string;
  className?: string;
  rubyClassName?: string;
  rtClassName?: string;
}

/**
 * Parses text containing `Kanji[Furigana]` patterns (e.g. `作業[さぎょう]現場[げんば]`)
 * and renders them as standard HTML `<ruby>Kanji<rt>Furigana</rt></ruby>` elements.
 */
export default function FuriganaText({
  text,
  className = '',
  rubyClassName = 'mx-[1px]',
  rtClassName = 'text-[10px] text-[#2563eb] dark:text-cyan-300 font-bold select-none'
}: FuriganaTextProps) {
  if (!text) return null;

  // Regex matches pattern: Kanji/Text[Furigana/Reading]
  const pattern = /([^\s\[\]]+)\[([^\s\[\]]+)\]/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    // Push preceding normal text before the match
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }

    const baseText = match[1];
    const furiganaReading = match[2];

    parts.push(
      <ruby key={`${match.index}-${baseText}`} className={rubyClassName}>
        <span>{baseText}</span>
        <rt className={rtClassName}>{furiganaReading}</rt>
      </ruby>
    );

    lastIndex = pattern.lastIndex;
  }

  // Push remaining normal text after the last match
  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return <span className={className}>{parts}</span>;
}
