import { Fragment } from 'react';

interface RichTextProps {
  text: string;
}

/**
 * Renders **bold** segments inside plain strings from portfolio.ts as semantic <strong> tags.
 */
export function RichText({ text }: RichTextProps) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}
