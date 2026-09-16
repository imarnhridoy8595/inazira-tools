'use client';

import { useMemo } from 'react';

export default function ToolClient({ tool }) {
  const srcDoc = useMemo(
    () => `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <style>
      html, body { margin: 0; padding: 0; background: transparent; }
      body { min-height: 100vh; }
    </style>
  </head>
  <body>${tool.html || ''}</body>
</html>`,
    [tool.html]
  );

  return (
    <iframe
      title={tool.name || 'Tool'}
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-forms allow-modals allow-popups allow-downloads"
      style={{ width: '100%', minHeight: '900px', border: 0, display: 'block' }}
    />
  );
}
