CREATE TABLE rore_private.product_review (
  product_id text NOT NULL REFERENCES public."Product"(id) ON DELETE CASCADE,
  user_id text NOT NULL REFERENCES public."User"(id) ON DELETE CASCADE,
  rating smallint NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 1500),
  PRIMARY KEY (product_id, user_id),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX product_review_recent ON rore_private.product_review(product_id, updated_at DESC);
DO $$ BEGIN
  IF EXISTS (SELECT FROM pg_roles WHERE rolname = 'rore_store_app') THEN
    GRANT SELECT, INSERT, UPDATE ON rore_private.product_review TO rore_store_app;
  END IF;
END $$;
