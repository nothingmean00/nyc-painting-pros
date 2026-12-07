# NYC repair and repaint rollout

The existing repair service overview helps visitors identify the material and choose a scope. The broad drywall estimate owns hole repair and small-patch pricing. Keep the existing plaster repair, skim coating, post-electrical, post-wallpaper, commercial ceiling and water-stain URLs. New pages target the distinct work order or planning decision recorded in the repair library. Geographic modifiers alone do not create a new scope.

## Release order

The default catalog serves the opening three guides and improved drywall estimate. Each subsequent batch uses the existing blog and painting routes, sitemap, service overview, project finder and estimate intake. The ten cluster files in `src/lib/repair-library` contain the actual copy, slugs, estimate destinations, source selection and example records. Examples illustrate a proposed scope; they are not completed client projects.

| Order | Cluster | Decision that separates it from the broad estimate |
| --- | --- | --- |
| Opening | Photo request, small-hole cost and batch repairs | Assemble an estimate request and go directly to the broad drywall page |
| 1 | Apartment drywall | Bracket footprint, board opening or two-sided corner repair |
| 2 | Prewar plaster | Overhead condition, window reveal or conservation of a molding edge |
| 3 | Failed seams and finishes | Joint length, fastener distribution or exposed paper |
| 4 | Residential ceilings | Released opening, inside angle or texture trial |
| 5 | Post-trade walls | Plumbing access, equipment service clearance or former built-in footprint |
| 6 | Visible patch correction | Coating appearance, texture transition or previously failed prep |
| 7 | Occupied apartments | Resident handback, stair access or move damage ownership |
| 8 | Managed buildings | Unit batch, common circulation route or vacant-unit punch list |
| 9 | Commercial interiors | Workplace access, retail fixture removal or restaurant service zones |
| 10 | Leak and riser handoffs | Unit releases, remediation handoff or approved riser closures |

Plan approximately two weeks per wave. Wave 1 adds seven URLs after the opening three; waves 2–10 add ten each. For full local QA, set `REPAIR_LIBRARY_PREVIEW=1` for both the build and the local server. Keep preview off in production. Before releasing each wave, confirm the actual scope and specialist capability, review query overlap against existing pages, and add the wave number and actual publication date to `releaseDates` in the catalog. Rebuild with the ordinary production configuration. No URLs appear merely because a calendar deadline passes.

## Baseline and measurement

The Dec 2, 2026 site Search Console export spans Sept 3–Dec 1 (90 days). Across the entire site it records 65 clicks and 8,836 impressions. These are historical search observations, not keyword-volume estimates. The archived top-page export covers only a subset of URLs; missing entries are unknown.

| Existing route | Clicks | Impressions | Average position |
| --- | ---: | ---: | ---: |
| /painting/drywall-repair-nyc | 0 | 66 | 14.21 |
| /services/drywall-plaster-repair | 0 | 41 | 14.02 |
| /blog/water-stain-returns-after-painting | 0 | 47 | 5.94 |

The drywall page appeared for “drywall repair after water damage nyc” (16 impressions, position 8.31), “drywall repair” (7, 16.86), and “patch and paint same day” (5, 14.60). The service overview appeared for “plaster repair near me” (12, 13.50). These observations informed the source-repair handoff, budgeting and return-visit content. Decorative Venetian plaster is measured separately. No baseline count for qualified or booked repair inquiries has been verified.

At release, record commit, wave, date and actual public URLs. Check the sitemap, canonical and a real internal entry link for each URL. At 30, 60 and 90 days after the release, group Search Console pages and queries by those URLs; compare like-duration periods and annotate low-volume results. In the private admin report, match the first landing path and submission source to the same clusters. Where a contact-page submission follows a project CTA, use the project recorded in the inquiry details. Deduplicate by intake ID, record qualified/booked outcomes only where the operator's status supports them, and report phone-link clicks separately. Record missing attribution as unknown. Use the existing private admin workflow for customer information; publish only aggregate outcomes.

## Content checks

Confirm that each money page asks for a materially different scope, the estimate selection is valid, and the project detail carries through both the inline form and contact link. Test photo handling against a mock endpoint. Confirm the service overview and project finder surface the released projects and every guide has a two-way link to an estimate page. Capture mobile layout and walk at least one residential and one managed-building path before release. Preserve old canonical URLs when expanding their copy.

Technical source context includes the National Park Service brief on historic flat plaster, CGC's Sheetrock installation and finishing guide, the Gypsum Association's guidance on rated assemblies, Benjamin Moore's touch-up guidance, NYC HPD safe work practices, NYC DEP mold documentation and EPA moisture guidance. The relevant primary links are present on the pages. Price allowances come from the site's own budgeting model. Building-specific approvals, inspection status and capability require confirmation for the actual job.

## Fifty additional long-tail guides

Waves 11–15 add ten guides apiece. Each answers one job-specific question, compares two concrete conditions and points to an existing estimate scope. The full local preview contains 120 expansion guides and 30 expansion estimate pages. The new articles follow the same release-date controls.

| Wave | Search intent | Why the visitor needs a separate answer |
| --- | --- | --- |
| 11 | Small drywall repairs and scheduling | A curtain rod needs support, a shared wall needs an assembly detail, and same-day paint depends on drying conditions. |
| 12 | Prewar plaster and retained details | Thin finish loss, exposed lath, molding, arches and medallions imply different repair boundaries. |
| 13 | Repainting after water damage | A stain near a sprinkler, swollen trim or a newly installed board each has a different prerequisite and paint limit. |
| 14 | Surface defects and finish selection | The visitor needs to distinguish sheen, surface profile, texture and critical lighting before choosing a coat or skim. |
| 15 | Apartment and commercial handover | Board approvals, move-in dates, freight access and landlord handback conditions change the work order. |

For early evaluation, start with same-day patching, board replacement after water damage and finish-coat loss on plaster. The first two extend observed Search Console query themes; the third is an editorial extension of plaster-repair interest. The individual long-tail titles do not have measured keyword volumes. Review actual page/query pairs after launch. Look for article-to-estimate journeys and qualified requests; if two URLs serve the same decision, consolidate before adding another variant.
