begin;
with cta(id, body, urls, programs) as (
 values
 ('e0c4f34d-0dfe-49c5-afc5-74420922033a'::uuid,
 $cta$## Explore GetResponse

If you decide GetResponse is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore GetResponse](https://try.getresponsetoday.com/2px2rphprzsk).$cta$,
 jsonb_build_array('https://try.getresponsetoday.com/2px2rphprzsk'),
 jsonb_build_array('GetResponse via PartnerStack')),
 ('d510e5c1-0752-4d0c-96a2-cb917437c0ed'::uuid,
 $cta$## Explore the platforms

If you decide GetResponse is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore GetResponse](https://try.getresponsetoday.com/2px2rphprzsk).

If you decide ActiveCampaign is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore ActiveCampaign](https://try.activecampaign.com/gapqf4o50ecc).$cta$,
 jsonb_build_array('https://try.getresponsetoday.com/2px2rphprzsk','https://try.activecampaign.com/gapqf4o50ecc'),
 jsonb_build_array('GetResponse via PartnerStack','ActiveCampaign via PartnerStack')),
 ('0164f2db-460f-4da2-9586-4739f5e7a55c'::uuid,
 $cta$## Explore ActiveCampaign

If you decide ActiveCampaign is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore ActiveCampaign](https://try.activecampaign.com/gapqf4o50ecc).$cta$,
 jsonb_build_array('https://try.activecampaign.com/gapqf4o50ecc'),
 jsonb_build_array('ActiveCampaign via PartnerStack')),
 ('b7143e66-ce7e-411e-9256-b9f25dfb9beb'::uuid,
 $cta$## Explore ActiveCampaign

If you decide ActiveCampaign is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore ActiveCampaign](https://try.activecampaign.com/gapqf4o50ecc).$cta$,
 jsonb_build_array('https://try.activecampaign.com/gapqf4o50ecc'),
 jsonb_build_array('ActiveCampaign via PartnerStack')),
 ('8dc3a1e9-b811-45e4-bcfb-8386d6ea44aa'::uuid,
 $cta$## Explore ActiveCampaign

If you decide ActiveCampaign is right for your needs, Zevara may earn a commission if you sign up through this partner link, at no additional cost to you: [Explore ActiveCampaign](https://try.activecampaign.com/gapqf4o50ecc).$cta$,
 jsonb_build_array('https://try.activecampaign.com/gapqf4o50ecc'),
 jsonb_build_array('ActiveCampaign via PartnerStack'))
)
update public.articles a
set content = concat(rtrim(coalesce(a.content,'')), E'\n\n', c.body),
    metadata = coalesce(a.metadata,'{}'::jsonb) || jsonb_build_object(
      'affiliate_links', c.urls,
      'affiliate_programs', c.programs,
      'affiliate_links_last_verified_at', '2026-11-27',
      'affiliate_compliance_status', 'APPROVED_PROGRAM_LINK; ORGANIC_CONTENT_ONLY; DISCLOSURE_BEFORE_CONTENT; REL_SPONSORED'
    ),
    affiliate_disclosure = true,
    updated_at = now()
from cta c
where a.id = c.id
  and a.status = 'published'
  and coalesce(a.metadata->'affiliate_links','[]'::jsonb) = '[]'::jsonb
  and a.content not ilike '%try.getresponsetoday.com%'
  and a.content not ilike '%try.activecampaign.com%';
commit;