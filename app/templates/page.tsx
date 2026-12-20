import TemplateBrowser from "@/components/TemplateBrowser";
export const metadata = { title: "Greeting Card Templates – GOOVI", description: "Browse 100 birthday, anniversary and festival greeting card templates in 10 styles." };
export default function Templates() {
  return <main className="mx-auto max-w-6xl px-5 pt-12"><h1 className="mb-6 font-serif text-4xl font-black text-purple">Templates</h1><TemplateBrowser /></main>;
}
