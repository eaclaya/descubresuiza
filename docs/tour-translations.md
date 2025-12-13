# Tour Data Translations (ES default)

Guide to add bilingual (Spanish default, English optional) content to the tours data in the Laravel API + PostgreSQL stack.

## Scope
- Entities: `tours`, `tour_pricing`, `tour_itineraries` (and optionally `tour_images.alt_text` and testimonial titles).
- Fields to translate: titles, descriptions, short descriptions, meta fields, features/activities/faq/stops/included/not_included arrays, pricing descriptions, itinerary activities.
- Spanish stays as canonical; English is added without breaking existing consumers.

## Data Model
Use translation tables keyed by locale to avoid nested JSON merges in PHP and to let PostgreSQL index per-language slugs.

```
tours
  id, slug (canonical ES), ...non-translatable fields...
tour_translations
  id, tour_id (FK), locale (es|en), slug (nullable, unique per locale),
  title, short_description, description, features jsonb, activities jsonb,
  faq jsonb, stops jsonb, included_services jsonb, not_included_services jsonb,
  meta_title, meta_description, seo_keywords jsonb, created_at, updated_at

tour_pricing
  id, tour_id, ...existing pricing fields...
tour_pricing_translations
  id, tour_pricing_id (FK), locale, title (optional label), description,
  features jsonb, created_at, updated_at

tour_itineraries
  id, tour_id, day_number, ...existing fields...
tour_itinerary_translations
  id, tour_itinerary_id (FK), locale, title, description, activities jsonb,
  created_at, updated_at
```

Recommendations:
- `locale` indexed and constrained to `es`/`en`; add unique indexes `(tour_id, locale)`, `(tour_pricing_id, locale)`, `(tour_itinerary_id, locale)`.
- Keep `tours.slug` as ES canonical for routing; allow `tour_translations.slug` for future localized slugs.
- Store array fields as `jsonb` per locale to preserve ordering (e.g., `features` is an array of strings; `faq` is an array of `{question, answer}` objects).

## Migrations (high level)
1. Create the three translation tables above with proper FKs and unique indexes.
2. Backfill Spanish rows using current columns:
   - Insert `tour_translations` (`locale = 'es'`) from `tours` selecting every translatable column.
   - Insert `tour_pricing_translations` (`locale = 'es'`) from `tour_pricing`.
   - Insert `tour_itinerary_translations` (`locale = 'es'`) from `tour_itineraries`.
3. (Optional) Make the ES translation the source of truth by reading from translations in code; keep legacy columns for compatibility until the frontend is updated, then deprecate.

## Application Changes
1. **Models & relations**
   - `Tour` → `hasMany TourTranslation` with helper `translation($locale = null)` returning requested locale or ES fallback.
   - Same for `TourPricing` and `TourItinerary`.
2. **Resources**
   - In `TourResource`, read translated fields first: `$t = $this->translation($lang); 'title' => $t?->title ?? $this->title`.
   - Do the same for nested pricing/itinerary resources.
3. **Language resolution**
   - Accept `lang` query param and/or `Accept-Language` header; normalize to `es`/`en`; default to `es`.
   - Pass `$lang` from `TourController` into `TourService` queries and resources (e.g., `$request->get('lang', 'es')`).
4. **Search/filter**
   - When `lang=en`, search translated columns (e.g., `tour_translations.title`/`description`) with a join; otherwise use base ES columns.
5. **Caching**
   - If responses are cached, include `lang` in cache keys.
6. **Admin (Filament)**
   - Add language tabs/sections to `TourResource` form for ES/EN translations, writing to translation tables.
   - Keep existing fields visible as ES defaults until the migration is fully adopted.

## Data Entry & Seeding
- Extend the seeder to create ES translations from existing data and (optionally) stub EN rows (`title` copied, `description` empty) so the admin UI shows placeholders to fill.
- For imports, require `locale` in payload; reject unsupported locales.

## API Contract (proposed)
- `GET /api/v1/tours?lang=en` → returns translated `title`, `description`, arrays, meta, pricing, itinerary fields; falls back to ES per field if EN missing.
- `GET /api/v1/tours/{slug}?lang=en` → same fallback behavior.
- If `lang` absent or unsupported → serve ES.

## Testing Checklist
- Migrations run cleanly on existing data; ES backfill succeeds.
- `GET /tours` without `lang` matches current output.
- `GET /tours?lang=en` returns EN for fields that exist; falls back to ES when not translated.
- Search returns English matches when `lang=en` and Spanish matches otherwise.
- Filament form can create/edit both locales; deleting a tour cascades translations.

## Rollout Notes
- Deploy migrations first, then code that reads translations with fallback, then enable EN content entry. Remove/deprecate legacy text columns only after the frontend exclusively uses translations.
