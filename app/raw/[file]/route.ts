import files from "../../generated/skill-files.json";

export const dynamic = "force-static";
export const dynamicParams = false;

const byName = new Map(files.map((f) => [f.name.split("/").pop() as string, f.text]));

export function generateStaticParams() {
  return [...byName.keys()].map((file) => ({ file }));
}

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return new Response(byName.get(file) ?? "Not found", {
    status: byName.has(file) ? 200 : 404,
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
