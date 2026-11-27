-- Safely annotate referral URLs already present in published article content.
-- This migration intentionally does NOT append CTAs, change article copy, or mark links as verified.
-- Referral tracking links are marked sponsored in rendered output; final partner/account validation remains pending.

begin;

with affiliate_records(id, urls, programs) as (
  values
    (
      'e0c4f34d-0dfe-49c5-afc5-74420922033a'::uuid,
      jsonb_build_array(
        'https://try.getresponsetoday.com/2px2rphprzsk',
        'https://systeme.io/?sa=sa02853719907c167a513892b02b245fb69c51ae77'
      ),
      jsonb_build_array('GetResponse', 'Systeme.io')
    ),
    (
      'd510e5c1-0752-4d0c-96a2-cb917437c0ed'::uuid,
      jsonb_build_array(
        'https://try.getresponsetoday.com/2px2rphprzsk',
        'https://try.activecampaign.com/gapqf4o50ecc',
        'https://systeme.io/?sa=sa02853719907c167a513892b02b245fb69c51ae77'
      ),
      jsonb_build_array('GetResponse', 'ActiveCampaign', 'Systeme.io')
    ),
    (
      '0164f2db-460f-4da2-9586-4739f5e7a55c'::uuid,
      jsonb_build_array(
        'https://try.activecampaign.com/gapqf4o50ecc',
        'https://systeme.io/?sa=sa02853719907c167a513892b02b245fb69c51ae77'
      ),
      jsonb_build_array('ActiveCampaign', 'Systeme.io')
    ),
    (
      'b7143e66-ce7e-411e-9256-b9f25dfb9beb'::uuid,
      jsonb_build_array(
        'https://try.activecampaign.com/gapqf4o50ecc',
        'https://systeme.io/?sa=sa02853719907c167a513892b02b245fb69c51ae77'
      ),
      jsonb_build_array('ActiveCampaign', 'Systeme.io')
    ),
    (
      '8dc3a1e9-b811-45e4-bcfb-8386d6ea44aa'::uuid,
      jsonb_build_array(
        'https://try.activecampaign.com/gapqf4o50ecc',
        'https://systeme.io/?sa=sa02853719907c167a513892b02b245fb69c51ae77'
      ),
      jsonb_build_array('ActiveCampaign', 'Systeme.io')
    )
)
update public.articles a
set metadata = coalesce(a.metadata, '{}'::jsonb) || jsonb_build_object(
      'affiliate_links', r.urls,
      'affiliate_programs', r.programs,
      'affiliate_review_status', 'PENDING_FINAL_AFFILIATE_QA',
      'affiliate_links_verified', false,
      'affiliate_link_audit_date', '2026-11-27'
    ),
    affiliate_disclosure = true,
    updated_at = now()
from affiliate_records r
where a.id = r.id
  and a.status = 'published'
  and (
    select bool_and(position(link.value #>> '{}' in a.content) > 0)
    from jsonb_array_elements(r.urls) as link(value)
  )
  and coalesce(a.metadata->'affiliate_links', '[]'::jsonb) = '[]'::jsonb;

commit;
