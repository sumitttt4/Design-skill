import { DocsFrame } from "../components/docs-frame";
import "./docs.css";
export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DocsFrame>{children}</DocsFrame>;
}
