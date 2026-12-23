import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { projects } from "@/lib/projects";
import { getRepoStats, type RepoStats } from "@/lib/github";

/**
 * Combina os stats de vários repos de um projeto: soma os commits, usa o
 * primeiro commit mais antigo e a versão do primeiro repo que tiver uma.
 */
function combineStats(all: (RepoStats | null)[]): RepoStats | null {
  const ok = all.filter((s): s is RepoStats => s !== null);
  if (ok.length === 0) return null;
  const starts = ok.map((s) => s.startedAt).filter(Boolean).sort();
  return {
    commits: ok.reduce((sum, s) => sum + s.commits, 0),
    startedAt: starts[0] ?? "",
    version: ok.find((s) => s.version)?.version ?? "",
  };
}

export default async function Home() {
  // Stats do GitHub (commits + data de início + versão) por projeto, somando
  // os repos quando há mais de um. Repos privados exigem GITHUB_TOKEN.
  // Buscado no servidor com cache (ISR 1h); falhas degradam graciosamente.
  const statsResults = await Promise.all(
    projects.map(async (p) => {
      const repos = (p.repos ?? []).filter((r) => r.url.includes("github.com"));
      const all = await Promise.all(
        repos.map((r) => getRepoStats(r.url, r.ref)),
      );
      return [p.slug, combineStats(all)] as const;
    }),
  );
  const repoStats: Record<string, RepoStats> = {};
  for (const [slug, stats] of statsResults) {
    if (stats) repoStats[slug] = stats;
  }

  // Repos privados nunca vão para o cliente (nem no bundle, nem no payload).
  const publicProjects = projects.map((p) =>
    p.private ? { ...p, repos: undefined } : p,
  );

  return (
    <>
      <Hero projects={publicProjects} repoStats={repoStats} />
      <Projects projects={publicProjects} />
      <Experience />
      <About />
      <Skills />
      <Contact />
    </>
  );
}
