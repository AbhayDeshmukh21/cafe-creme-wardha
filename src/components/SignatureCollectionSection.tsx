import { useState } from 'react';
import { ASSETS, SIGNATURE_PRODUCTS, type SignatureProduct, resolveActiveProduct } from '../data/cafeData';

export function SignatureCollectionSection() {
  const [activeProductId, setActiveProductId] = useState<SignatureProduct['id'] | null>(null);

  const handleProductTap = (id: SignatureProduct['id']) => {
    setActiveProductId((current) => resolveActiveProduct(current, id, 'tap'));
  };

  const activeProduct =
    SIGNATURE_PRODUCTS.find((p) => p.id === activeProductId) || null;

  return (
    <section
      id="collection"
      tabIndex={-1}
      aria-labelledby="collection-heading"
      style={{
        /* Matches the exact studio lighting gradient of Minimal_Beige_Podium_Display_Scene_e08a526a.png so there are zero visible container boundaries */
        background:
          'linear-gradient(90deg, #F9DCBA 0%, #F1BE8C 52%, #DFA26C 100%)',
      }}
      className="relative w-full text-[#321D18] pt-14 sm:pt-20 pb-12 sm:pb-16 overflow-hidden select-none"
    >
      {/* Top & bottom subtle vertical studio blend so the section transitions smoothly while remaining one continuous studio environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#EEC69B]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E5B380]/50 to-transparent"
      />

      {/* Section Heading & Introductory Description */}
      <div className="relative z-20 max-w-3xl mx-auto px-6 sm:px-10 text-center mb-2 sm:mb-4">
        <p className="collection-header-reveal font-mono text-[11px] uppercase tracking-[0.24em] text-[#321D18]/75 mb-2.5">
          THE CRÈME COLLECTION
        </p>

        <h2
          id="collection-heading"
          style={{ textWrap: 'balance' }}
          className="collection-header-reveal font-serif text-[#24130F] text-3xl sm:text-4xl lg:text-[3.25rem] leading-[1.05] tracking-[-0.015em] font-normal mb-3"
        >
          Four Café Crème <em className="italic font-normal">signatures.</em>
        </h2>

        <p className="collection-header-reveal font-sans text-[#321D18]/80 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          From rich chocolate indulgences to refreshing sips and delicious
          bites, discover the flavours that make every Café Crème moment
          special.
        </p>
      </div>

      {/* Seamless Four-Podium Studio Composition Stage */}
      <div className="podium-stage-container relative w-full max-w-[1120px] mx-auto -mt-2 sm:-mt-4">
        <div className="relative w-full aspect-[1672/941]">
          {/* Empty 4-Podium Studio Background Image seamlessly blended into the continuous section background */}
          <img
            src={ASSETS.podiumEmptyBg}
            srcSet="/assets/cafe/podium-768.webp 768w, /assets/cafe/podium-1280.webp 1280w"
            sizes="(min-width: 1120px) 1120px, 100vw"
            alt="Four warm cream cylindrical pedestals in a sunlit beige studio"
            width={1672}
            height={941}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="podium-stage-mask w-full h-full object-cover pointer-events-none select-none"
          />

          {/* Realistic Multi-Layered Contact Shadows on Each Podium Top Surface */}
          {SIGNATURE_PRODUCTS.map((product) => {
            const isActive = activeProductId === product.id;
            const {
              shadowLeftPct,
              shadowBottomPct,
              shadowWidthPct,
              shadowHeightPct,
            } = product.stagePlacement;

            return (
              <div
                key={`shadow-${product.id}`}
                aria-hidden="true"
                style={{
                  left: `${shadowLeftPct}%`,
                  bottom: `${shadowBottomPct}%`,
                  width: `${shadowWidthPct}%`,
                  height: `${shadowHeightPct}%`,
                  transform: 'translate(-50%, 50%)',
                  zIndex: product.zIndex - 1,
                }}
                className="pointer-events-none absolute"
              >
                {/* Soft warm ambient cast shadow across pedestal top */}
                <div
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(82, 40, 16, 0.42) 0%, rgba(124, 69, 33, 0.22) 52%, rgba(168, 102, 54, 0) 78%)',
                  }}
                  className={`w-full h-full rounded-full mix-blend-multiply transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-105 scale-y-95 opacity-75 blur-[3px]'
                      : 'scale-100 opacity-95 blur-[1.5px]'
                  }`}
                />
                {/* Tight grounding contact shadow right under the physical glass/plate base */}
                <div
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(42, 18, 8, 0.62) 0%, rgba(76, 36, 15, 0.30) 54%, rgba(76, 36, 15, 0) 82%)',
                  }}
                  className={`absolute inset-x-[12%] inset-y-[18%] rounded-full mix-blend-multiply transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'scale-x-90 opacity-60 blur-[2px]'
                      : 'scale-100 opacity-95 blur-[0.5px]'
                  }`}
                />
              </div>
            );
          })}

          {/* Four Independent High-Resolution Transparent PNG Products */}
          {SIGNATURE_PRODUCTS.map((product) => {
            const isActive = activeProductId === product.id;
            const { widthPct, leftPct, bottomPct } = product.stagePlacement;

            return (
              <div
                key={product.id}
                style={{
                  width: `${widthPct}%`,
                  left: `${leftPct}%`,
                  bottom: `${bottomPct}%`,
                  zIndex: isActive ? 35 : product.zIndex,
                }}
                className="podium-product-reveal absolute"
              >
                {/* Atmospheric Luminous Active Spotlight Halo (revealed on mobile tap & desktop hover) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-x-[22%] -inset-y-[14%] rounded-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isActive
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75'
                  }`}
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(255, 248, 238, 0.78) 0%, rgba(245, 228, 206, 0.48) 45%, rgba(223, 162, 108, 0) 72%)',
                    filter: 'blur(10px)',
                  }}
                />

                <button
                  type="button"
                  aria-label={`${product.name} — ${product.description}`}
                  aria-pressed={isActive}
                  onClick={() => handleProductTap(product.id)}
                  className="group relative block w-full h-full p-0 bg-transparent border-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#321D18] rounded-xl touch-manipulation"
                >
                  <img
                    src={product.imageSrc}
                    srcSet={product.imageSrcSet}
                    sizes={`(min-width: 1120px) ${1120 * widthPct / 100}px, ${widthPct}vw`}
                    alt={`${product.name}: ${product.description}`}
                    width={product.imageWidth}
                    height={product.imageHeight}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className={`w-full h-auto block select-none pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? '-translate-y-2 sm:-translate-y-3 scale-[1.04] drop-shadow-[0_8px_20px_rgba(255,245,230,0.55)]'
                        : 'translate-y-0 scale-100'
                    }`}
                  />
                </button>
              </div>
            );
          })}

        </div>
      </div>

      {/* Accessible Interactive Product Selector & Mobile Active Detail Readout */}
      <div className="relative z-20 max-w-3xl mx-auto px-6 sm:px-10 mt-3 sm:mt-5 text-center">
        {/* Mobile Active Product Detail Readout (shown on < md so narrow viewports never overlap text over glasses) */}
        <div
          id="tasting-note"
          aria-live="polite"
          className="min-h-[90px] flex flex-col items-center justify-center mb-3 px-4 py-2.5 rounded-2xl bg-[#F5EBDD]/60 border border-[#321D18]/12 transition-all duration-300"
        >
          {activeProduct ? (
            <div>
              <p className="font-script text-3xl text-[#24130F] leading-none">
                {activeProduct.name}
              </p>
              <p className="mt-1 font-sans text-sm text-[#321D18]/90">
                {activeProduct.description}
              </p>
            </div>
          ) : (
            <p className="font-serif italic text-base text-[#321D18]/80">
              Choose a signature to read its tasting notes.
            </p>
          )}
        </div>

        {/* Interactive Product Quick-Select Bar (Expanded 44px min touch target with aria-pressed) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-5">
          {SIGNATURE_PRODUCTS.map((product) => {
            const isSelected = activeProductId === product.id;
            return (
              <button
                key={`quick-${product.id}`}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Select ${product.name}`}
                onClick={() => handleProductTap(product.id)}
                className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-full font-serif italic text-base sm:text-lg transition-all duration-200 cursor-pointer max-w-full whitespace-normal touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#321D18] ${
                  isSelected
                    ? 'bg-[#24130F] text-[#F5EBDD] shadow-sm scale-[1.02]'
                    : 'bg-[#F5EBDD]/55 hover:bg-[#F5EBDD]/85 text-[#321D18]/85 border border-[#321D18]/15 hover:border-[#321D18]/30'
                }`}
              >
                <span>{product.name}</span>
              </button>
            );
          })}
        </div>

        {/* Primary Conversion Bridge CTA */}
        <div className="mt-4 mb-6 flex items-center justify-center">
          <a
            href="#visit-us"
            className="group inline-flex items-center justify-center gap-2.5 bg-[#24130F] hover:bg-[#321D18] text-[#F5EBDD] font-mono text-[11px] uppercase tracking-[0.20em] px-7 py-3.5 sm:py-4 rounded-full transition-all duration-200 shadow-sm hover:shadow-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#321D18]"
          >
            <span>PLAN YOUR VISIT</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>

        {/* Supporting Bottom Labels required by spec 7.10 */}
        <div className="pt-2 space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#24130F] font-medium">
            SIGNATURE CREATIONS • HANDCRAFTED DAILY
          </p>
        </div>
      </div>
    </section>
  );
}
