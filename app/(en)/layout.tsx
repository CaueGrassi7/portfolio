import { content } from "@/components/content";
import { buildMetadata, Document } from "@/components/document";

export { viewport } from "@/components/document";
export const metadata = buildMetadata(content.en, "/");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang={content.en.lang}>{children}</Document>;
}
