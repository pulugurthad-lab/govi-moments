import Editor from "@/components/Editor";
import { templates } from "@/lib/templates";
export const metadata = { title: "Create a Card – GOOVI" };
export default async function Create({ searchParams: sp }: { searchParams: Promise<{ t?: string; m?: string; tpl?: string }> }) {
  const searchParams = await sp;
  const tp = templates.find((x) => x.id === searchParams.tpl);
  return (
    <main className="mx-auto max-w-6xl px-5 pt-12">
      <h1 className="mb-8 font-serif text-4xl font-black text-purple">Create your card</h1>
      <Editor template={searchParams.t ?? ""} message={searchParams.m} c1={tp?.c1} c2={tp?.c2} ink={tp?.ink} />
    </main>
  );
}
