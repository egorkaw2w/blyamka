'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function PortfolioContent() {
  const params = useSearchParams();
  const type = params.get('type');

  return (
    <div className="portfolio-page">
      <div className="portfolio-stars-hint" />

      <div className="portfolio-content">
        <div className="portfolio-badge">ПОРТФОЛИО</div>

        <div className="portfolio-icon">🛸</div>

        <h1 className="portfolio-title">
          {type ? (
            <>Примеры: <span className="portfolio-type">{type}</span></>
          ) : (
            'Наши работы'
          )}
        </h1>

        <div className="portfolio-wip">
          <div className="wip-badge">В РАЗРАБОТКЕ</div>
          <p className="wip-text">
            Мы собираем портфолио и скоро покажем лучшие проекты.
            {type && (
              <> Раздел с примерами <strong>{type}</strong> будет одним из первых.</>
            )}
          </p>
          <p className="wip-subtext">
            Пока можете оставить заявку — покажем релевантные кейсы лично на звонке.
          </p>
        </div>

        <Link href="/" className="portfolio-back">
          ← Вернуться к квизу
        </Link>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense>
      <PortfolioContent />
    </Suspense>
  );
}
