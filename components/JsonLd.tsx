import { ldHtml } from "@/lib/schema";

/** Structured data for search engines. Renders in the server HTML. */
export default function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldHtml(data) }} />;
}
