import "server-only";
import { leadSources, parseLeadSource } from "./acquisition";
import { getIntakeSql } from "./intakes";

export async function getAcquisitionReport() {
  const sql = await getIntakeSql();
  const rows = await sql`
    WITH cohort AS (
      SELECT coalesce(i.reported_source, i.first_visit->>'source',
        CASE WHEN i.source_email IS NOT NULL OR i.source_page = 'Business inbox' THEN 'inbox'
             WHEN i.source_page = 'Phone inquiry' THEN 'phone'
             ELSE 'unknown' END) AS source,
        nullif(i.first_visit->>'landingPage', '') AS landing_page,
        i.qualified OR i.status IN ('quoted', 'won') OR i.quoted_at IS NOT NULL OR quote.sent AS qualified,
        i.status = 'quoted' OR i.quoted_at IS NOT NULL OR quote.sent AS quoted,
        i.status = 'won' AS booked,
        j.collected_cents,
        j.collected_cents::bigint - j.crew_cents - j.materials_cents - j.other_cents AS contribution
      FROM estimate_intakes i
      LEFT JOIN estimate_job_tracking j ON j.intake_id = i.id
      CROSS JOIN LATERAL (
        SELECT EXISTS (SELECT 1 FROM estimate_sales_mail m WHERE m.intake_id = i.id
          AND m.kind = 'quote' AND m.state = 'accepted') AS sent
      ) AS quote
      WHERE i.created_at >= now() - interval '90 days' AND i.status <> 'archived'
    )
    SELECT source, landing_page AS "landingPage", grouping(source)::int AS by_page,
      count(*)::int AS leads, count(*) FILTER (WHERE qualified)::int AS qualified,
      count(*) FILTER (WHERE quoted)::int AS quoted, count(*) FILTER (WHERE booked)::int AS booked,
      coalesce(sum(collected_cents), 0)::text AS collected, count(contribution)::int AS costed,
      coalesce(sum(contribution), 0)::text AS contribution
    FROM cohort GROUP BY GROUPING SETS ((source), (landing_page))
    HAVING grouping(source) = 0 OR landing_page IS NOT NULL
    ORDER BY count(*) DESC, source, landing_page
  ` as Array<{
    source: string | null; landingPage: string | null; by_page: number;
    leads: number; qualified: number; quoted: number; booked: number;
    collected: string; contribution: string; costed: number;
  }>;
  const sources = rows.filter((row) => !row.by_page).map((row) => {
    const source = parseLeadSource(row.source);
    return { ...row, label: source ? leadSources[source] : row.source === "inbox" ? "Email · source unknown"
      : row.source === "phone" ? "Phone · source unknown" : "Unknown" };
  });
  return { sources, pages: rows.filter((row) => row.by_page).slice(0, 15) };
}
