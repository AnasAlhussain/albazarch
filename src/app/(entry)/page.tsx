import HomePage from "../[lang]/page";
import { SiteShell } from "@/components/SiteShell";
import { pageMetadata, structuredData } from "@/lib/seo";
export const metadata = pageMetadata("ar", "home");
export default async function RootPage() {
  return (
    <SiteShell lang="ar">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData("ar")).replace(/</g, "\\u003c"),
        }}
      />
      <HomePage params={Promise.resolve({ lang: "ar" })} />
    </SiteShell>
  );
}
