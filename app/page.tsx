import { HomePage } from "@/components/home/home-page";
import { getProjects } from "@/lib/repository";

export default async function Page() {
  const projects = await getProjects();

  return <HomePage projects={projects} />;
}
