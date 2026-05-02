import React, { useEffect, useRef } from 'react';

interface CoreModule {
  load: (data: Record<string, unknown>, functios: Record<string, unknown>) => void;
  unload: () => void;
}

declare global {
  interface Window {
    Core?: {
      basename?: string;
      platform?: string;
      theme?: Record<string, unknown>;
      module: Record<string, Record<string, CoreModule>>;
    };
  }
}

interface LegacyModuleProps {
  family: string;
  module: string;
  moduleBaseUrl: string;
  containerId: string;
  basename: string;
}

function loadScript(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = reject;
    document.body.appendChild(script);
  });
}

function loadStyle(url: string): void {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.type = 'text/css';
  link.href = url;
  document.head.appendChild(link);
}

export const LegacyModule: React.FC<LegacyModuleProps> = ({
  family,
  module: moduleName,
  moduleBaseUrl,
  containerId,
  basename,
}) => {
  const loaded = useRef(false);

  useEffect(() => {
    if (!window.Core) {
      window.Core = { module: {} };
    }
    if (!window.Core.module) {
      window.Core.module = {};
    }
    if (!window.Core.module[family]) {
      window.Core.module[family] = {} as Record<string, CoreModule>;
    }

    let cancelled = false;

    (async () => {
      try {
        // Busca versão igual dashboard-core (moduleLoader action)
        // Tenta buscar versão igual dashboard-core, com fallback para versão fixa
        let version = '1.0.0';
        try {
          const res = await fetch(`${moduleBaseUrl}/.currentVersion`);
          if (res.ok) version = (await res.text()).trim();
        } catch { /* usa versão padrão */ }

        const jsUrl = `${moduleBaseUrl}/js/index.${version}.js`;
        const cssUrl = `${moduleBaseUrl}/css/index.${version}.css`;

        if (cancelled) return;

        await Promise.all([loadScript(jsUrl), Promise.resolve(loadStyle(cssUrl))]);

        if (cancelled) return;

        const mod = window.Core?.module[family]?.[moduleName];
        if (mod) {
          const container = document.getElementById(containerId);
          if (container) container.style.display = 'block';

          mod.load(
            {
              basename,
              platform: window.Core?.platform,
              theme: window.Core?.theme,
            },
            {},
          );
          loaded.current = true;
        }
      } catch {
        // erro ao carregar módulo legado
      }
    })();

    return () => {
      cancelled = true;
      if (loaded.current) {
        const mod = window.Core?.module[family]?.[moduleName];
        if (mod) mod.unload();
        const container = document.getElementById(containerId);
        if (container) container.style.display = 'none';
        loaded.current = false;
      }
    };
  }, [family, moduleName, moduleBaseUrl, containerId, basename]);

  return (
    <div id="modules">
      <div id={containerId} className="container-module" />
      <div id="modules-styles">
        <div id={`${containerId}-style`} className="container-module-style" style={{ display: 'none' }} />
      </div>
    </div>
  );
};
