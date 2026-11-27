interface BlogVideoProps {
  src?: string;
  caption?: string;
}

function isYouTube(src: string) {
  return src.includes('youtube.com') || src.includes('youtu.be');
}

function isGoogleDrive(src: string) {
  return src.includes('drive.google.com');
}

function googleDriveEmbedUrl(src: string) {
  const match = src.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/file/d/${match[1]}/preview`;
  return src;
}

function youtubeEmbedUrl(src: string) {
  const short = src.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (short) return `https://www.youtube.com/embed/${short[1]}`;
  const watch = src.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watch) return `https://www.youtube.com/embed/${watch[1]}`;
  return src;
}

export default function BlogVideo({ src, caption }: BlogVideoProps) {
  const hasVideo = Boolean(src && src.trim());

  return (
    <figure className="flex flex-col gap-3">
      {hasVideo && src && isYouTube(src) ? (
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
          <iframe
            src={youtubeEmbedUrl(src)}
            title={caption || 'Video'}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : hasVideo && src && isGoogleDrive(src) ? (
        <div className="aspect-video w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
          <iframe
            src={googleDriveEmbedUrl(src)}
            title={caption || 'Video'}
            className="h-full w-full"
            allow="autoplay"
            allowFullScreen
          />
        </div>
      ) : hasVideo && src ? (
        <video
          src={src}
          controls
          playsInline
          preload="metadata"
          className="aspect-video w-full rounded-xl border border-zinc-200 bg-zinc-100">
          <track kind="captions" />
        </video>
      ) : (
        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-6 text-center">
          <p className="text-sm font-medium text-zinc-700">Video — the assistant</p>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
            Drop a 60–90s recording at{' '}
            <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-zinc-700">
              public/videos/ask-ai-fiskil-docs.mp4
            </code>{' '}
            (or a YouTube URL), then set{' '}
            <code className="rounded bg-zinc-100 px-1 py-0.5 text-xs text-zinc-700">video</code> in
            this post&apos;s frontmatter.
          </p>
        </div>
      )}
      {caption ? (
        <figcaption className="text-center text-sm text-zinc-500">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
