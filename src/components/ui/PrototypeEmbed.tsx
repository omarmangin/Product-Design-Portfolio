interface PrototypeEmbedProps {
  embedUrl?: string;
  title?: string;
  caption?: string;
}

export function PrototypeEmbed({
  embedUrl,
  title,
  caption,
}: PrototypeEmbedProps) {
  if (!embedUrl) {
    return null;
  }

  return (
    <div className="mx-auto flex w-full max-w-[896px] flex-col justify-start gap-[16px] rounded-[24px] bg-[var(--bg-surface)] p-[24px] text-[var(--text-primary)] shadow-[var(--shadow-card-sm)]">
      <div className="flex flex-col justify-start gap-[4px]">
        <h3 className="font-heading text-[24px] font-bold leading-[32px] text-[var(--text-primary)]">
          {title || "Interactive prototype"}
        </h3>
        {caption && (
          <p className="font-sans text-[14px] leading-[20px] text-[var(--text-secondary)]">
            {caption}
          </p>
        )}
      </div>
      <div className="aspect-video w-full overflow-hidden rounded-[16px] border border-[var(--border-subtle)]">
        <iframe
          src={embedUrl}
          title={title || "Interactive prototype"}
          className="h-full w-full"
          allowFullScreen
        />
      </div>
    </div>
  );
}
