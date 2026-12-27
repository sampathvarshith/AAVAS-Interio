import { getHomepageData } from "@/lib/db";
import { HomeInteractive } from "@/components/home/HomeInteractive";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <HomeInteractive
      content={data.content}
      categories={data.categories}
      projects={data.featuredProjects}
      services={data.services}
      blogPosts={data.blogPosts}
      faqs={data.faqs}
      estimatorConfig={data.estimatorConfig}
    />
  );
}
