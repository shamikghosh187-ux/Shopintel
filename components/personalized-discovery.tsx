"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Heart, ShieldCheck, Sparkles, Trash2 } from "lucide-react";
import { searchProductList, type SearchableProduct } from "@/lib/catalog-search";
import styles from "./personalized-discovery.module.css";

type Product = SearchableProduct & {
  price: number;
  mrp?: number;
};

type MemoryEventType = "category_view" | "product_dwell" | "product_view" | "search_match" | "save" | "compare";

type MemoryEvent = {
  type: MemoryEventType;
  productId?: string;
  category?: string;
  occurredAt: number;
  durationMs?: number;
};

type MemorySnapshot = {
  enabled: boolean;
  events: MemoryEvent[];
};

type Props = {
  products: Product[];
  shortlist: string[];
  onOpenProduct: (productId: string) => void;
  onToggleShortlist: (productId: string) => void;
};

const STORAGE_KEY = "shopintel:shopping-memory:v1";
const RETENTION_MS = 90 * 24 * 60 * 60 * 1000;
const MAX_EVENTS = 250;
const MEMORY_EVENT_NAME = "shopintel:memory-updated";

const categoryImages: Record<string, string> = {
  Fashion: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=85",
  Footwear: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85",
  Electronics: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
  Beauty: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85",
  "Home & Living": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85",
  Accessories: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
};

const emptyMemory: MemorySnapshot = { enabled: true, events: [] };

function readMemory(): MemorySnapshot {
  if (typeof window === "undefined") return emptyMemory;

  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<MemorySnapshot> | null;
    if (!parsed || typeof parsed !== "object") return emptyMemory;

    const events = Array.isArray(parsed.events)
      ? parsed.events.filter((event): event is MemoryEvent =>
          Boolean(
            event &&
            typeof event === "object" &&
            typeof event.occurredAt === "number" &&
            Date.now() - event.occurredAt <= RETENTION_MS &&
            ["category_view", "product_dwell", "product_view", "search_match", "save", "compare"].includes(event.type)
          )
        ).slice(-MAX_EVENTS)
      : [];

    // Shopping Memory is a core, always-on feature; migrate older opt-in records without losing history.
    return { enabled: true, events };
  } catch {
    return emptyMemory;
  }
}

function writeMemory(next: MemorySnapshot) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...next, enabled: true }));
    window.dispatchEvent(new Event(MEMORY_EVENT_NAME));
  } catch {
    // Shopping Memory stays active in this browser session if persistent storage is unavailable.
  }
}

function recordMemoryEvent(event: Omit<MemoryEvent, "occurredAt">) {
  const current = readMemory();
  if (!current.enabled) return;

  const now = Date.now();
  const recentDuplicate = current.events.some((saved) =>
    saved.type === event.type &&
    saved.productId === event.productId &&
    saved.category === event.category &&
    now - saved.occurredAt < 30_000
  );
  if (recentDuplicate) return;

  const nextEvents = [
    ...current.events.filter((saved) => now - saved.occurredAt <= RETENTION_MS),
    { ...event, occurredAt: now },
  ].slice(-MAX_EVENTS);

  writeMemory({ enabled: true, events: nextEvents });
}

function getProductTokens(product: Product): string[] {
  const source = [
    product.name,
    product.tags?.join(" ") ?? "",
    product.features?.join(" ") ?? "",
    product.strengths?.join(" ") ?? "",
    product.useCases?.join(" ") ?? "",
  ].join(" ");

  const stopWords = new Set([
    "the", "and", "for", "with", "from", "your", "that", "this", "everyday",
    "style", "easy", "product", "use", "wear", "design", "best", "new",
  ]);

  return [...new Set(
    source.toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ")
      .filter((word) => word.length > 2 && !stopWords.has(word))
  )].slice(0, 24);
}

function getRecommendations(products: Product[], events: MemoryEvent[]): Product[] {
  if (!events.length) return [];

  const now = Date.now();
  const categoryScores = new Map<string, number>();
  const productScores = new Map<string, number>();
  const tokenScores = new Map<string, number>();

  const eventWeights: Record<MemoryEventType, number> = {
    category_view: 0.9,
    product_dwell: 1.4,
    product_view: 2.2,
    search_match: 1.8,
    save: 4.2,
    compare: 3.2,
  };

  for (const event of events) {
    const age = Math.max(0, now - event.occurredAt);
    const recency = Math.pow(0.5, age / (30 * 24 * 60 * 60 * 1000));
    const weight = eventWeights[event.type] * recency;

    if (event.category) {
      categoryScores.set(event.category, (categoryScores.get(event.category) ?? 0) + weight);
    }

    if (event.productId) {
      productScores.set(event.productId, (productScores.get(event.productId) ?? 0) + weight);
      const sourceProduct = products.find((product) => product.id === event.productId);
      if (sourceProduct) {
        for (const token of getProductTokens(sourceProduct)) {
          tokenScores.set(token, (tokenScores.get(token) ?? 0) + weight * 0.28);
        }
      }
    }
  }

  const ranked = products.map((product, originalIndex) => {
    const tokenScore = getProductTokens(product).reduce(
      (total, token) => total + (tokenScores.get(token) ?? 0),
      0,
    );
    const categoryScore = categoryScores.get(product.category ?? "") ?? 0;
    const directScore = productScores.get(product.id) ?? 0;

    return {
      product,
      originalIndex,
      score: categoryScore * 1.1 + tokenScore + directScore * 0.12,
    };
  }).filter((item) => item.score > 0.05)
    .sort((a, b) => b.score - a.score || a.originalIndex - b.originalIndex);

  // Keep the feed varied instead of filling it with one category.
  const selected: Product[] = [];
  const categoryCounts = new Map<string, number>();
  for (const item of ranked) {
    const category = item.product.category ?? "Other";
    const count = categoryCounts.get(category) ?? 0;
    if (count >= 3) continue;
    selected.push(item.product);
    categoryCounts.set(category, count + 1);
    if (selected.length === 6) break;
  }

  return selected;
}

export default function PersonalizedDiscovery({
  products,
  shortlist,
  onOpenProduct,
  onToggleShortlist,
}: Props) {
  const [memory, setMemory] = useState<MemorySnapshot>(emptyMemory);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const refresh = () => setMemory(readMemory());
    refresh();
    setHydrated(true);
    window.addEventListener(MEMORY_EVENT_NAME, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(MEMORY_EVENT_NAME, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  useEffect(() => {
    if (!hydrated || !memory.enabled) return;

    const dwellLogged = new Set<string>();
    const pendingTimers = new Map<Element, number>();
    const observedElements = new WeakSet<Element>();
    let searchTimer: number | undefined;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target as HTMLElement;
        const productId = element.dataset.shopintelProductId;
        const category = element.dataset.shopintelProductCategory;
        const isVisible = entry.isIntersecting && entry.intersectionRatio >= 0.55;

        if (isVisible && productId && !dwellLogged.has(productId) && !pendingTimers.has(element)) {
          const timer = window.setTimeout(() => {
            pendingTimers.delete(element);
            if (document.visibilityState !== "visible") return;
            dwellLogged.add(productId);
            recordMemoryEvent({ type: "product_dwell", productId, category, durationMs: 2500 });
          }, 2500);
          pendingTimers.set(element, timer);
        } else if (!isVisible) {
          const timer = pendingTimers.get(element);
          if (timer !== undefined) window.clearTimeout(timer);
          pendingTimers.delete(element);
        }
      }
    }, { threshold: [0, 0.55, 0.8] });

    const observeProductCards = () => {
      document.querySelectorAll<HTMLElement>("[data-shopintel-product-id]").forEach((element) => {
        if (observedElements.has(element)) return;
        observedElements.add(element);
        observer.observe(element);
      });
    };

    observeProductCards();
    const mutationObserver = new MutationObserver(observeProductCards);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const categoryElement = target.closest<HTMLElement>("[data-shopintel-category]");
      if (categoryElement?.dataset.shopintelCategory) {
        recordMemoryEvent({ type: "category_view", category: categoryElement.dataset.shopintelCategory });
        return;
      }

      const productElement = target.closest<HTMLElement>("[data-shopintel-product-id]");
      const productId = productElement?.dataset.shopintelProductId;
      const category = productElement?.dataset.shopintelProductCategory;
      if (!productId || !productElement) return;

      if (target.closest(".shortlist-button, .finder-match-save")) {
        const buttonText = target.closest("button")?.textContent ?? "";
        if (!/shortlisted|saved/i.test(buttonText)) {
          recordMemoryEvent({ type: "save", productId, category });
        }
        return;
      }

      if (target.closest(".compare-product-button")) {
        const buttonText = target.closest("button")?.textContent ?? "";
        if (!/comparing/i.test(buttonText)) {
          recordMemoryEvent({ type: "compare", productId, category });
        }
        return;
      }

      if (target.closest(".product-art-button, .product-title-button, .finder-match-detail")) {
        recordMemoryEvent({ type: "product_view", productId, category });
      }
    };

    const onSearch = (event: Event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement) || !target.matches("[data-shopintel-search]")) return;

      if (searchTimer !== undefined) window.clearTimeout(searchTimer);
      const value = target.value.trim();
      if (!value) return;

      searchTimer = window.setTimeout(() => {
        try {
          const matches = searchProductList(products, value).slice(0, 3);
          for (const match of matches) {
            recordMemoryEvent({
              type: "search_match",
              productId: match.id,
              category: match.category,
            });
          }
        } catch {
          // A search that cannot be matched is not stored.
        }
      }, 450);
    };

    document.addEventListener("click", onClick);
    document.addEventListener("input", onSearch);
    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      for (const timer of pendingTimers.values()) window.clearTimeout(timer);
      if (searchTimer !== undefined) window.clearTimeout(searchTimer);
      document.removeEventListener("click", onClick);
      document.removeEventListener("input", onSearch);
    };
  }, [hydrated, memory.enabled, products]);

  const recommendations = useMemo(
    () => getRecommendations(products, memory.events),
    [products, memory.events],
  );

  const recentlyViewed = useMemo(() => {
    const orderedEvents = [...memory.events]
      .filter((event) => event.productId && (event.type === "product_view" || event.type === "product_dwell"))
      .sort((a, b) => b.occurredAt - a.occurredAt);
    const seen = new Set<string>();
    const recentIds: string[] = [];
    for (const event of orderedEvents) {
      const id = event.productId;
      if (!id || seen.has(id)) continue;
      seen.add(id);
      recentIds.push(id);
      if (recentIds.length === 4) break;
    }
    return recentIds
      .map((id) => products.find((product) => product.id === id))
      .filter((product): product is Product => Boolean(product));
  }, [products, memory.events]);

  const clearMemory = () => {
    writeMemory({ enabled: true, events: [] });
    setMemory(readMemory());
  };

  return (
    <section className={styles.section} aria-labelledby="personalized-discovery-title">
      <div className={styles.inner}>
        <div className={styles.heading}>
          <div className={styles.headingCopy}>
            <span className={styles.kicker}>YOUR SHOPPING MEMORY</span>
            <h2 id="personalized-discovery-title">A feed that learns <em>your taste.</em></h2>
            <p>Shopping Memory is always on. It learns from product views, searches, saves and comparisons on this website to make discovery more relevant.</p>
          </div>
          {hydrated && (
            <div className={styles.status} aria-live="polite">
              <span />
              Memory on · This browser
            </div>
          )}
        </div>

        {!hydrated ? (
          <div className={styles.emptyState}>Loading your shopping memory…</div>
        ) : recommendations.length > 0 ? (
          <>
            <div className={styles.feedToolbar}>
              <span><Sparkles size={15} /> Recommended from your recent activity</span>
              <div>
                <button type="button" onClick={clearMemory}><Trash2 size={14} /> Clear memory</button>
              </div>
            </div>
            {recentlyViewed.length > 0 && (
              <div className={styles.recentSection}>
                <div className={styles.recentHeading}>
                  <div><strong>Pick up where you left off</strong><span>Your recently explored products</span></div>
                  <span>{recentlyViewed.length} recent</span>
                </div>
                <div className={styles.recentGrid}>
                  {recentlyViewed.map((product) => (
                    <button
                      type="button"
                      className={styles.recentCard}
                      key={product.id}
                      data-shopintel-product-id={product.id}
                      data-shopintel-product-category={product.category}
                      onClick={() => {
                        recordMemoryEvent({ type: "product_view", productId: product.id, category: product.category });
                        onOpenProduct(product.id);
                      }}
                    >
                      <span
                        className={styles.recentImage}
                        style={{ backgroundImage: `linear-gradient(180deg,rgba(0,0,0,.04),rgba(0,0,0,.18)),url("${categoryImages[product.category ?? ""] ?? categoryImages.Fashion}")` }}
                      />
                      <span className={styles.recentCopy}><strong>{product.name}</strong><small>{product.category ?? "Other"} · Demo listing</small></span>
                      <ArrowUpRight size={15} />
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div className={styles.productGrid}>
              {recommendations.map((product) => (
                <article className={styles.productCard} key={product.id}>
                  <div
                    className={styles.productArtwork}
                    data-category={product.category}
                    style={{
                      backgroundImage: `linear-gradient(180deg, rgba(10,10,10,.10), rgba(10,10,10,.24)), url("${categoryImages[product.category ?? ""] ?? categoryImages.Fashion}")`,
                    }}
                  >
                    <span className={styles.artIndex}>SHOPINTEL / DISCOVERY</span>
                    <strong>{(product.category ?? "Other") === "Home & Living" ? "H/L" : (product.category ?? "Other").slice(0, 2).toUpperCase()}</strong>
                    <span className={styles.artCategory}>{product.category ?? "Other"} · Category visual</span>
                  </div>
                  <div className={styles.productContent}>
                    <div className={styles.productMeta}><span>{product.brand}</span><span>{product.category}</span></div>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className={styles.productTags}>
                      {(product.features ?? []).slice(0, 2).map((feature) => <span key={feature}>{feature}</span>)}
                    </div>
                  </div>
                  <div className={styles.cardFooter}>
                    <div className={styles.priceWrap}><strong>₹{product.price.toLocaleString("en-IN")}</strong><small>Sample price</small></div>
                    <div>
                      <button
                        type="button"
                        className={styles.saveButton}
                        aria-label={shortlist.includes(product.id) ? "Remove from shortlist" : "Save product"}
                        onClick={() => {
                          if (!shortlist.includes(product.id)) {
                            recordMemoryEvent({ type: "save", productId: product.id, category: product.category });
                          }
                          onToggleShortlist(product.id);
                        }}
                      >
                        <Heart size={14} fill={shortlist.includes(product.id) ? "currentColor" : "none"} />
                      </button>
                      <button
                        type="button"
                        className={styles.viewButton}
                        onClick={() => {
                          recordMemoryEvent({ type: "product_view", productId: product.id, category: product.category });
                          onOpenProduct(product.id);
                        }}
                      >
                        Details <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className={styles.privacyNote}><ShieldCheck size={13} /> Your memory stays in this browser. You can erase its saved activity anytime. Recommendations currently use illustrative demo listings and sample prices.</p>
          </>
        ) : (
          <div className={styles.learningState}>
            <div className={styles.learningIcon}><Sparkles size={22} /></div>
            <div>
              <strong>Your personalised feed is getting started.</strong>
              <p>Explore products, open details, search, save or compare a few items. ShopIntel will use those signals to find related products here.</p>
            </div>
            <button type="button" className={styles.clearButton} onClick={clearMemory}>Clear memory</button>
          </div>
        )}
      </div>
    </section>
  );
}
