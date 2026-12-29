-- Add Management KPI category and grant access to Admin role (safe to re-run)
INSERT INTO public."Category" (
  "id", "key", "name", "description", "iconName", "sortOrder", "isDefaultExpanded", "isEnabled", "createdAt", "updatedAt"
)
VALUES (
  'cat-management-kpi',
  'management-kpi',
  'Management KPI',
  'Executive dashboards, operational metrics, and management KPI reports.',
  'BarChart4',
  10,
  false,
  true,
  NOW(),
  NOW()
)
ON CONFLICT ("key") DO UPDATE SET
  "name" = EXCLUDED."name",
  "description" = EXCLUDED."description",
  "sortOrder" = EXCLUDED."sortOrder",
  "isEnabled" = true,
  "updatedAt" = NOW();

UPDATE public."RoleGroup"
SET "allowedCategoryKeys" = (
  SELECT ARRAY(
    SELECT DISTINCT unnest("allowedCategoryKeys" || ARRAY['management-kpi'])
  )
),
"updatedAt" = NOW()
WHERE "name" = 'Admin';
