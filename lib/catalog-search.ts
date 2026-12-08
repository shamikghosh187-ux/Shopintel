/**
 * Catalogue-wide product search.
 *
 * This module deliberately knows nothing about demoProducts or any retailer.
 * Pass it any normalized product list (affiliate imports included) and it
 * searches across title, brand, category, attributes, tags and descriptions.
 */

export type SearchableProduct = {
  id: string;
  name: string;
  brand?: string;
  category?: string;
  categoryPath?: string[];
  description?: string;
  tags?: string[];
  searchKeywords?: string[];
  useCases?: string[];
  features?: string[];
  strengths?: string[];
  attributes?: Record<string, string | number | boolean | string[] | null | undefined>;
  [key: string]: unknown;
};

export type ProductSearchMatch<T extends SearchableProduct> = T & {
  finderScore: number;
  matchedSearchTermCount: number;
};

type SearchFamily = {
  aliases: string[];
  variants: string[];
};

/**
 * Product families are intentionally bidirectional: searching any alias
 * expands to the full family, so "salwar", "patiala" and "churidar" can all
 * discover the same related family of listings.
 *
 * As new affiliate products are imported, their title/category/attributes are
 * searched automatically. No per-product code or manual demo array is needed.
 */
const SEARCH_FAMILIES: SearchFamily[] = [
  {
    aliases: ["salwar", "salwars", "salwar kameez", "salwar suit", "salwar suits", "suit set", "suit sets", "punjabi suit"],
    variants: ["salwar", "salwar kameez", "salwar suit", "suit set", "punjabi suit", "patiala", "patiala salwar", "churidar", "churidar salwar", "palazzo salwar", "palazzo suit", "dhoti salwar", "afghani salwar", "straight salwar", "parallel pants", "ethnic bottom", "ethnic bottoms", "ethnic set"],
  },
  {
    aliases: ["kurti", "kurtis", "kurta", "kurtas", "kurta set", "kurta sets", "tunic"],
    variants: ["kurti", "kurtis", "kurta", "kurtas", "kurta set", "anarkali kurti", "anarkali", "a line kurti", "a-line kurti", "straight kurti", "short kurti", "long kurti", "flared kurti", "tunic", "ethnic top", "embroidered kurti", "cotton kurti", "rayon kurti", "printed kurti"],
  },
  {
    aliases: ["saree", "sarees", "sari", "saris"],
    variants: ["saree", "sarees", "sari", "silk saree", "cotton saree", "banarasi saree", "kanjeevaram saree", "georgette saree", "chiffon saree", "organza saree", "printed saree", "embroidered saree"],
  },
  {
    aliases: ["lehenga", "lehengas", "lehnga", "lehngas", "chaniya choli"],
    variants: ["lehenga", "lehenga choli", "bridal lehenga", "party wear lehenga", "wedding lehenga", "chaniya choli", "ghagra", "ghagra choli"],
  },
  {
    aliases: ["dupatta", "dupattas", "chunni", "chunnis"],
    variants: ["dupatta", "chunni", "scarf", "stole", "odhani", "phulkari dupatta", "embroidered dupatta"],
  },
  {
    aliases: ["jeans", "denim", "jean"],
    variants: ["jeans", "denim", "denim jeans", "straight fit jeans", "skinny jeans", "wide leg jeans", "bootcut jeans", "mom jeans", "cargo jeans"],
  },
  {
    aliases: ["t shirt", "t-shirts", "tee", "tees"],
    variants: ["t shirt", "t-shirt", "tee", "tees", "polo t shirt", "oversized t shirt", "crew neck tee"],
  },
  {
    aliases: ["sneaker", "sneakers", "trainers"],
    variants: ["sneaker", "sneakers", "trainers", "casual shoes", "lifestyle shoes", "sports shoes"],
  },
  {
    aliases: ["running shoe", "running shoes", "jogging shoes"],
    variants: ["running shoes", "jogging shoes", "run shoes", "athletic shoes", "sports shoes"],
  },
  {
    aliases: ["earphone", "earphones", "ear phone", "ear phones", "earbud", "earbuds", "ear bud", "ear buds", "headphone", "headphones", "head phone", "head phones", "headset", "headsets", "neckband", "neckbands", "tws", "airpod", "airpods", "handsfree"],
    variants: ["earphone", "earphones", "earbud", "earbuds", "in ear", "in-ear", "headphone", "headphones", "over ear", "on ear", "headset", "neckband", "tws", "airpod", "airpods", "handsfree", "wireless audio", "bluetooth audio"],
  },
  {
    aliases: ["mobile", "mobiles", "smartphone", "smartphones", "cell phone", "cellphone"],
    variants: ["mobile", "smartphone", "android phone", "iphone", "5g phone", "cell phone", "mobile phone"],
  },
  {
    aliases: ["laptop", "laptops", "notebook", "notebooks", "ultrabook"],
    variants: ["laptop", "notebook", "ultrabook", "gaming laptop", "business laptop", "student laptop"],
  },
  {
    aliases: ["watch", "watches", "smartwatch", "smartwatches"],
    variants: ["watch", "watches", "smartwatch", "fitness watch", "digital watch", "analog watch"],
  },
  {
    aliases: ["backpack", "backpacks", "rucksack", "rucksacks"],
    variants: ["backpack", "rucksack", "school bag", "college bag", "laptop bag", "travel backpack"],
  },
];

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "by", "for", "from", "in", "into",
  "is", "it", "of", "on", "or", "the", "to", "with", "all", "type", "types",
  "kind", "kinds", "show", "find", "search", "best", "please", "me", "my", "buy", "shop", "online", "under", "below", "less", "than", "rupees", "rs",
]);

function normalizeText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function flattenAttribute(value: unknown): string[] {
  if (value === null || value === undefined) return [];
  if (Array.isArray(value)) return value.flatMap(flattenAttribute);
  if (typeof value === "object") return Object.values(value as Record<string, unknown>).flatMap(flattenAttribute);
  if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") return [String(value)];
  return [];
}

export function getProductSearchText(product: SearchableProduct): string {
  const parts = [
    product.name,
    product.brand ?? "",
    product.category ?? "",
    ...(product.categoryPath ?? []),
    product.description ?? "",
    ...(product.tags ?? []),
    ...(product.searchKeywords ?? []),
    ...(product.useCases ?? []),
    ...(product.features ?? []),
    ...(product.strengths ?? []),
    ...flattenAttribute(product.attributes),
  ];
  return normalizeText(parts.filter(Boolean).join(" "));
}

function getMatchedFamilies(normalizedQuery: string): Array<{ family: SearchFamily; matchedAliases: string[] }> {
  return SEARCH_FAMILIES
    .map((family) => ({
      family,
      matchedAliases: family.aliases.filter((alias) => {
        const normalizedAlias = normalizeText(alias);
        return normalizedQuery === normalizedAlias ||
          normalizedQuery.startsWith(normalizedAlias + " ") ||
          normalizedQuery.includes(" " + normalizedAlias + " ") ||
          normalizedQuery.endsWith(" " + normalizedAlias);
      }),
    }))
    .filter((match) => match.matchedAliases.length > 0);
}

export function expandProductSearchQuery(query: string): string[] {
  const normalized = normalizeText(query);
  if (!normalized) return [];

  const expanded = new Set<string>();
  const queryWords = normalized.split(" ").filter((word) => word.length > 1 && !STOP_WORDS.has(word));
  queryWords.forEach((word) => expanded.add(word));

  for (const { family } of getMatchedFamilies(normalized)) {
    family.variants.forEach((variant) => expanded.add(normalizeText(variant)));
  }

  return [...expanded].filter(Boolean);
}

export function searchProductList<T extends SearchableProduct>(
  products: readonly T[],
  query: string,
): ProductSearchMatch<T>[] {
  const normalizedQuery = normalizeText(query);
  const expandedTerms = expandProductSearchQuery(query);
  if (expandedTerms.length === 0) return [];

  const queryWords = normalizedQuery.split(" ").filter((word) => word.length > 1 && !STOP_WORDS.has(word));
  const matchedFamilies = getMatchedFamilies(normalizedQuery);
  const familyWords = new Set(
    matchedFamilies.flatMap(({ matchedAliases }) =>
      matchedAliases.flatMap((alias) => normalizeText(alias).split(" "))
    ),
  );
  // Ordinary qualifiers (for example "red", "cotton", "wireless") must also
  // match. Synonym variants are alternatives within a family, not a reason
  // to return unrelated products just because one synonym happened to match.
  const requiredTerms = queryWords.filter((word) => !familyWords.has(word));

  return products
    .map((product) => {
      const text = getProductSearchText(product);
      const matchedTerms = expandedTerms.filter((term) => text.includes(term));
      const familyMatch = matchedFamilies.length > 0
        ? matchedFamilies.every(({ family }) =>
            family.variants.some((variant) => text.includes(normalizeText(variant)))
          )
        : queryWords.every((term) => text.includes(term));
      const requiredTermsMatch = requiredTerms.every((term) => text.includes(term));
      const exactTitleMatch = normalizeText(product.name).includes(normalizedQuery);
      const directPhraseMatch = text.includes(normalizedQuery);
      const score = matchedTerms.length * 4 + (directPhraseMatch ? 12 : 0) + (exactTitleMatch ? 18 : 0);

      return {
        ...product,
        finderScore: score,
        matchedSearchTermCount: matchedTerms.length,
        searchPass: familyMatch && requiredTermsMatch,
      };
    })
    .filter((product) => product.searchPass)
    .map(({ searchPass: _searchPass, ...product }) => product)
    .sort((a, b) => b.finderScore - a.finderScore);
}
