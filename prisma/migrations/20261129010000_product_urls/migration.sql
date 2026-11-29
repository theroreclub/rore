-- Keep identifiers used by orders and Qikink intact. Only replace legacy URL slugs.
DO $$
DECLARE
  product RECORD;
  base TEXT;
  candidate TEXT;
  suffix TEXT;
  attempt INTEGER;
BEGIN
  LOCK TABLE "Product" IN SHARE ROW EXCLUSIVE MODE;
  FOR product IN SELECT id, name, "qikinkProductId" FROM "Product"
    WHERE slug = 'qikink-' || "qikinkProductId"
    ORDER BY "isActive" DESC, id
  LOOP
    base := trim(both '-' from left(regexp_replace(lower(product.name), '[^a-z0-9]+', '-', 'g'), 100));
    IF length(base) < 2 OR base ~ '^qikink(-[0-9]+)?$' THEN
      base := 'design-' || product."qikinkProductId";
    END IF;
    candidate := base;
    attempt := 0;
    WHILE EXISTS (SELECT FROM "Product" WHERE slug = candidate) LOOP
      suffix := '-' || product."qikinkProductId" || CASE WHEN attempt = 0 THEN '' ELSE '-' || attempt END;
      candidate := rtrim(left(base, 100 - length(suffix)), '-') || suffix;
      attempt := attempt + 1;
    END LOOP;
    UPDATE "Product" SET slug = candidate, "updatedAt" = CURRENT_TIMESTAMP WHERE id = product.id;
  END LOOP;
END $$;
