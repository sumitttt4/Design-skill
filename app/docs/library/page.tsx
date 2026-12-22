import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LayerKey } from "../../components/layer-key";
import { groupId, layerOf, libraryGroups, libraryIndex, libraryPages } from "../navigation";

export const metadata: Metadata = {
  title: libraryIndex.title,
  description: libraryIndex.description,
  alternates: { canonical: "/docs/library" },
};

export default function Library() {
  return (
    <>
      <section className="doc-section">
        <p>
          {libraryPages.length} files in five layers. An assistant starts at SKILL.md,
          reads the few guides that fit the task, and ends every visual task with
          the reject gate and verification. These pages are generated from the
          installed files.
        </p>
      </section>
      {libraryGroups.map((group) => (
        <section id={groupId(group)} className="doc-section doc-layer" data-layer={layerOf(group)} key={group}>
          <h2>
            <a href={"#" + groupId(group)}>
              <LayerKey />
              {group}
              <span aria-hidden="true">#</span>
            </a>
          </h2>
          <div className="doc-rows">
            {libraryPages
              .filter((x) => x.group === group)
              .map((x) => (
                <Link href={"/docs/" + x.slug} key={x.slug}>
                  <strong>{x.title}</strong>
                  <span>{x.description}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
