import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from './locale-context';
import type { RichText as RichTextValue } from './messages/types';

export function RichText({ parts }: { parts: RichTextValue }) {
  const { staticPath } = useLocale();

  return (
    <>
      {parts.map((part, index) => {
        if (typeof part === 'string') {
          return <Fragment key={index}>{part}</Fragment>;
        }
        if ('strong' in part) {
          return <strong key={index}>{part.strong}</strong>;
        }
        if ('internal' in part) {
          return (
            <Link key={index} className="inline-link" to={staticPath(part.internal)}>
              {part.linkLabel}
            </Link>
          );
        }
        return (
          <a
            key={index}
            className="inline-link"
            href={part.external}
            target="_blank"
            rel="noreferrer noopener"
          >
            {part.linkLabel}
          </a>
        );
      })}
    </>
  );
}
