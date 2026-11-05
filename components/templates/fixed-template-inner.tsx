import {JsonLd} from "@/components/site/json-ld";
import {Faq} from "@/components/site/faq";
import {PageSections} from "@/components/site/page-sections";
import {Breadcrumbs} from "@/components/site/breadcrumbs";
import {RelatedPages} from "@/components/site/related-pages";
import {siteConfig} from "@/config/site";
import {siteSkin} from "@/config/skin";
import type {SeoPageDefinition} from "@/config/types";
import {enabledLegalPages,getRelatedPages,visibleCorePages} from "@/content/registry";
import {esc,renderFixedDocument} from "@/lib/fixed-template/render";
import {pageSchemas} from "@/lib/schema";
import {assetPath,routePath} from "@/lib/urls";
function arcadeArticle(page:SeoPageDefinition):string{
  return "<p>"+esc(page.hero.lead)+"</p>"+page.sections.filter(s=>s.heading.trim()).map(s=>
    '<section id="'+esc(s.id)+'"><h2>'+esc(s.heading)+"</h2>"+
    (s.intro?"<p>"+esc(s.intro)+"</p>":"")+
    (s.paragraphs??[]).map(p=>"<p>"+esc(p)+"</p>").join("")+"</section>"
  ).join("");
}
export function FixedTemplateInner({page}:{page:SeoPageDefinition}){
  const skin=siteSkin(),related=getRelatedPages(page);
  // Fixed specimen's demo article/empty headings are never included in real pages.
  return <><JsonLd data={pageSchemas(page)}/>
    <main className="site-container mx-auto space-y-12 py-12 sm:py-16">
      <section>
        <Breadcrumbs slug={page.slug} current={page.hero.heading}/>
        {page.hero.eyebrow?<p className="eyebrow">{page.hero.eyebrow}</p>:null}
        <h1>{page.hero.heading}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8">{page.hero.lead}</p>
        {page.hero.officialGameLinkLabel && siteConfig.game.officialUrl ? (
          <a className="button-secondary mt-4" href={siteConfig.game.officialUrl}>
            {page.hero.officialGameLinkLabel}
          </a>
        ) : null}
      </section>
      
      <PageSections sections={page.sections.filter(s=>Boolean(s.heading?.trim()))}/>
      {page.slug === "trucks" && page.screenshots?.length ? (
        <section className="lowrange-truck-gallery" aria-labelledby="truck-gallery-title">
          <div className="lowrange-gallery-heading">
            <span className="lowrange-gallery-kicker">LOW RANGE · OFFROAD · WINTER</span>
            <h2 id="truck-gallery-title">Real Gameplay Gallery</h2>
            <p>Explore vehicles, muddy trails, rocky climbs and snowy adventures.</p>
          </div>
          <div className="lowrange-gallery-grid">
            {page.screenshots.map((shot, index) => (
              <figure className="lowrange-gallery-card" key={shot.src}>
                <a href={assetPath(shot.src)} target="_blank" rel="noreferrer">
                  <img
                    src={assetPath(shot.src)}
                    alt={shot.alt}
                    loading="lazy"
                    decoding="async"
                    width="768"
                    height="432"
                  />
                  <span className="lowrange-gallery-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
                <figcaption>{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="lowrange-gallery-credit">
            Gameplay images credited to New Game Scout.
          </p>
        </section>
      ) : null}
      {page.faq?.length?<Faq items={page.faq}/>:null}
      <RelatedPages pages={related}/>
    </main></>;
}
