type Props = {
  className?: string;
  title?: string;
};

/** A hovering kestrel: the studio's mark. Decorative unless a title is passed. */
export function KestrelMark({ className, title }: Props) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <path d="M16 5.2C16.7 5.2 17.2 5.9 17.3 7l.2 2.6c3-.4 7.5-1.2 13.1.2-3.8 1.6-8.2 3.8-12.4 6.6l-.7 3.4 1.2 6.8c-1.7.7-3.7.7-5.4 0l1.2-6.8-.7-3.4C9.6 13.6 5.2 11.4 1.4 9.8c5.6-1.4 10.1-.6 13.1-.2l.2-2.6c.1-1.1.6-1.8 1.3-1.8Z" />
    </svg>
  );
}
