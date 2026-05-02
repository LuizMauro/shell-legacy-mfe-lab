import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { Button, tokens } from '@novo/design-system';
import { LegacyModule } from './LegacyModule';
import profiles from './profiles.json';

// MFEs precisam de import estático para Module Federation resolver
const mfeMap: Record<string, React.LazyExoticComponent<React.FC>> = {
  modulo1: lazy(() => import('mfe_modulo1/App')),
};

const legacyProfiles = profiles.filter((p) => p.type === 'legacy');

const Loading = () => (
  <div style={{ padding: 40 }}>Carregando módulo...</div>
);


const Header: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

    
  if(location.pathname === '/'){
    return null;
  }

  return <Button onClick={() => navigate('/')}>← Voltar</Button>
}


const Home: React.FC = () => {
  return <div style={{ padding: 40 }}>
    <h1>Novo Projeto</h1>
    <p style={{ color: tokens.colors.muted, margin: '8px 0 24px' }}>
      Selecione um módulo:
    </p>
    <div style={{ display: 'flex', gap: 12 }}>
      {profiles.map((p) => (
        <Link
          key={p.name}
          to={`/${p.name}`}
          style={{
            padding: '12px 24px',
            backgroundColor: p.type === 'mfe' ? tokens.colors.primary : tokens.colors.accent,
            color: tokens.colors.white,
            borderRadius: tokens.radii.md,
            fontSize: 14,
            fontWeight: 600,
          }}
        >
          {p.name} ({p.type === 'mfe' ? 'MFE novo' : 'Legado'})
        </Link>
      ))}
    </div>
  </div>
}

export const App: React.FC = () => (
  <>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      {/* MFEs - mapeados estaticamente (Module Federation exige) */}
      {profiles
        .filter((p) => p.type === 'mfe' && mfeMap[p.name])
        .map((p) => {
          const MfeApp = mfeMap[p.name];
          return (
            <Route
              key={p.name}
              path={`/${p.name}`}
              element={
                <Suspense fallback={<Loading />}>
                  <MfeApp />
                </Suspense>
              }
            />
          );
        })}
      {/* Legados - totalmente dinâmicos a partir do JSON */}
      {legacyProfiles.map((p) => (
        <Route
          key={p.name}
          path={`/${p.name}/*`}
          element={
            <LegacyModule
              family={p.family}
              module={p.name}
              moduleBaseUrl={p.moduleBaseUrl!}
              containerId={`modules-${p.family}-${p.name}`}
              basename={`/${p.name}`}
            />
          }
        />
      ))}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </>
);
