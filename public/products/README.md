# Product photography slot

Real product photography isn't available yet, so product visuals throughout the
site are elegant CSS-gradient / procedural placeholders. To drop in real photos:

```
public/products/slim-ritual/hero.jpg
public/products/shakti-bloom/hero.jpg
public/products/daily-reset/hero.jpg
```

Then swap the placeholder blocks in `src/components/product/ProductGallery.tsx`
and `src/components/product/ProductCard.tsx` for `next/image` using these paths.
