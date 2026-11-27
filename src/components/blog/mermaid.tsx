'use client';

import { useEffect, useId, useRef, useState } from 'react';

export default function Mermaid({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reactId = useId().replace(/:/g, '');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function renderChart() {
      try {
        const mermaid = (await import('mermaid')).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: 'base',
          securityLevel: 'strict',
          flowchart: { curve: 'monotoneX', htmlLabels: false, padding: 20 },
          themeVariables: {
            // canvas
            background: '#ffffff',
            // nodes
            primaryColor: '#f4f4f5',
            primaryBorderColor: '#d4d4d8',
            primaryTextColor: '#18181b',
            // secondary (subgraph fill)
            secondaryColor: '#fafafa',
            secondaryBorderColor: '#e4e4e7',
            secondaryTextColor: '#52525b',
            // tertiary
            tertiaryColor: '#f4f4f5',
            tertiaryBorderColor: '#d4d4d8',
            tertiaryTextColor: '#18181b',
            // edges
            edgeLabelBackground: '#ffffff',
            lineColor: '#a1a1aa',
            // font
            fontFamily: 'ui-sans-serif, system-ui, sans-serif',
            fontSize: '13px',
            // clusters
            clusterBkg: '#fafafa',
            clusterBorder: '#e4e4e7',
            titleColor: '#18181b',
          },
        });
        const { svg } = await mermaid.render(`mermaid-${reactId}`, chart.trim());
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
        }
      } catch {
        if (!cancelled) setFailed(true);
      }
    }

    void renderChart();
    return () => {
      cancelled = true;
    };
  }, [chart, reactId]);

  if (failed) {
    return (
      <pre className="overflow-x-auto">
        <code>{chart.trim()}</code>
      </pre>
    );
  }

  return (
    <div
      ref={ref}
      className="my-8 overflow-x-auto rounded-xl border border-zinc-100 bg-zinc-50 px-6 py-8 [&_svg]:mx-auto [&_svg]:max-w-full"
      aria-label="Architecture diagram"
    />
  );
}
