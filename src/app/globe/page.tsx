// components/GlobeViewer.tsx
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';

interface GlobeViewerProps {
  height?: number | string;
  showHeader?: boolean;
  showControls?: boolean;
  className?: string;
  reloadOnFocus?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const GlobeViewer: React.FC<GlobeViewerProps> = ({
  height = 1000,
  showHeader = true,
  showControls = true,
  className = '',
  reloadOnFocus = true,
  onLoad,
  onError,
}) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  const globeSrc =
    'https://imf-dataviz.maps.arcgis.com/apps/instant/3dviewer/index.html?appid=2116586ea519488389e905f9bcd536dd';

  const reloadGlobe = useCallback(() => {
    if (iframeRef.current) {
      const currentSrc = iframeRef.current.src;
      iframeRef.current.src = 'about:blank';
      setTimeout(() => {
        if (iframeRef.current) {
          iframeRef.current.src = currentSrc;
          setIsLoading(true);
          setLoadError(false);
        }
      }, 100);
    }
  }, []);

  const handleIframeLoad = () => {
    setIsLoading(false);
    setLoadError(false);
    onLoad?.();
  };

  const handleIframeError = () => {
    setIsLoading(false);
    setLoadError(true);
    onError?.();
  };

  useEffect(() => {
    if (!reloadOnFocus) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && iframeRef.current && !isLoading) {
        console.log('Globe tab active');
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [reloadOnFocus, isLoading]);

  const iframeHeight = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`globe-viewer-container ${className}`}
      style={{
        maxWidth: '1400px',
        width: '100%',
        margin: '0 auto',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 25px 45px -12px rgba(0, 0, 0, 0.35), 0 2px 8px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#ffffff',
        fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {showHeader && (
        <div
          style={{
            padding: '1rem 1.5rem',
            background: 'linear-gradient(135deg, #1e3c72 0%, #2b4c7c 100%)',
            color: 'white',
            borderBottom: '1px solid rgba(255,255,255,0.15)',
          }}
        >
          <h2
            style={{
              fontWeight: 600,
              fontSize: '1.35rem',
              letterSpacing: '-0.2px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: 0,
            }}
          >
            <span style={{ fontSize: '1.6rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}>
              🌍
            </span>
            ArcGIS 3D Globe Viewer
          </h2>
          <p
            style={{
              fontSize: '0.8rem',
              opacity: 0.85,
              marginTop: '6px',
              marginBottom: 0,
            }}
          >
            Interactive 3D globe | Ports & maritime data | Terrain & satellite view
          </p>
        </div>
      )}

      <div
        style={{
          position: 'relative',
          width: '100%',
          backgroundColor: '#eef2f7',
        }}
      >
        {isLoading && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(30, 40, 50, 0.7)',
              backdropFilter: 'blur(4px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 10,
              flexDirection: 'column',
              gap: '12px',
              borderRadius: '12px',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                border: '4px solid rgba(255,255,255,0.3)',
                borderTopColor: '#3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
              }}
            />
            <span style={{ color: 'white', fontWeight: 500, background: 'rgba(0,0,0,0.5)', padding: '6px 14px', borderRadius: '40px' }}>
              Loading 3D Globe...
            </span>
          </div>
        )}

        {loadError && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0,0,0,0.85)',
              backdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '18px',
              zIndex: 10,
              borderRadius: '12px',
            }}
          >
            <span style={{ fontSize: '3rem' }}>⚠️</span>
            <span style={{ color: 'white', fontSize: '1rem', textAlign: 'center', maxWidth: '280px' }}>
              Failed to load 3D globe. Check your network connection.
            </span>
            <button
              onClick={reloadGlobe}
              style={{
                background: '#3b82f6',
                border: 'none',
                padding: '8px 24px',
                borderRadius: '40px',
                color: 'white',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '0.9rem',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = '#2563eb')}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = '#3b82f6')}
            >
              ⟳ Reload Globe
            </button>
          </div>
        )}

        <div className="hub-iframe" style={{ width: '100%' }}>
          <iframe
            ref={iframeRef}
            title="Ports - Instant App - 3D Globe Component"
            src={globeSrc}
            scrolling="no"
            frameBorder="0"
            allow="local-network-access; geolocation https://imf-dataviz.maps.arcgis.com; autoplay; clipboard-write; encrypted-media; picture-in-picture"
            style={{
              width: '100%',
              height: iframeHeight,
              border: 'none',
              display: 'block',
              backgroundColor: '#f4f7fb',
            }}
            onLoad={handleIframeLoad}
            onError={handleIframeError}
          />
        </div>

        {!loadError && (
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              right: '20px',
              background: 'rgba(0, 0, 0, 0.65)',
              backdropFilter: 'blur(8px)',
              color: 'white',
              fontSize: '0.7rem',
              padding: '6px 12px',
              borderRadius: '40px',
              fontWeight: 500,
              pointerEvents: 'none',
              zIndex: 10,
              fontFamily: 'monospace',
              letterSpacing: '0.3px',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            🗺️ 3D Globe Active | Drag to rotate • Scroll to zoom
          </div>
        )}
      </div>

      {showControls && (
        <div
          style={{
            padding: '0.8rem 1.5rem',
            background: '#f8fafc',
            borderTop: '1px solid #e2e8f0',
            fontSize: '0.75rem',
            color: '#334155',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '18px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                background: '#eef2ff',
                borderRadius: '40px',
                padding: '4px 10px',
                fontSize: '0.7rem',
                fontWeight: 500,
                color: '#1e40af',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              🖱️ <strong>Left click + drag:</strong> Rotate globe
            </span>
            <span
              style={{
                background: '#eef2ff',
                borderRadius: '40px',
                padding: '4px 10px',
                fontSize: '0.7rem',
                fontWeight: 500,
                color: '#1e40af',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              ✍️ <strong>Right click + drag:</strong> Pan
            </span>
            <span
              style={{
                background: '#eef2ff',
                borderRadius: '40px',
                padding: '4px 10px',
                fontSize: '0.7rem',
                fontWeight: 500,
                color: '#1e40af',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              📌 <strong>Scroll:</strong> Zoom in/out
            </span>
          </div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button
              onClick={reloadGlobe}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#2c7da0',
                cursor: 'pointer',
                fontSize: '0.75rem',
                fontWeight: 500,
                padding: '4px 8px',
                borderRadius: '8px',
                transition: 'background 0.2s',
              }}
              onMouseEnter={(e) => ((e.target as HTMLButtonElement).style.background = '#e2e8f0')}
              onMouseLeave={(e) => ((e.target as HTMLButtonElement).style.background = 'transparent')}
            >
              ⟳ Reload Globe
            </button>
            <span style={{ color: '#cbd5e1' }}>|</span>
            <a
              href="https://imf-dataviz.maps.arcgis.com/apps/instant/3dviewer/index.html?appid=2116586ea519488389e905f9bcd536dd"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#2c7da0',
                textDecoration: 'none',
                fontSize: '0.75rem',
              }}
              onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.textDecoration = 'underline')}
              onMouseLeave={(e) => ((e.target as HTMLAnchorElement).style.textDecoration = 'none')}
            >
              Open fullscreen ↗
            </a>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default GlobeViewer;