/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { SpotlightCard } from "@/components/spotlight-card";
import { projectArt, projectHref, type Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
  const href = projectHref(project.slug);
  return (
    <SpotlightCard className="h-full">
      <Link href={href} className="flex h-full flex-col focus-visible:outline-offset-[-3px]">
        <div className="relative h-44 shrink-0 overflow-hidden bg-muted/60">
          {project.video ? (
            <video
              src={`/assets/video/${project.video}.preview.mp4`}
              poster={`/assets/video/${project.video}.poster-sm.jpg`}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              aria-hidden
              className="size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
            />
          ) : (
            <img
              src={projectArt(project)}
              alt=""
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-105"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          <Badge variant="secondary" className="absolute left-3 top-3 border border-border/60 bg-background/70 text-[11px] backdrop-blur">
            {project.cat}
          </Badge>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold leading-tight">{project.title}</h3>
              <span className="text-xs text-muted-foreground">{project.status}</span>
            </div>
            <ArrowUpRight
              className="size-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-brand"
              aria-hidden
            />
          </div>
          <p className="flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <div className="mt-auto flex flex-wrap gap-1">
            {project.tech.slice(0, 4).map((t) => (
              <Badge key={t} variant="outline" className="h-6 px-2 text-[11px] font-medium">
                {t}
              </Badge>
            ))}
          </div>
        </div>
      </Link>
    </SpotlightCard>
  );
}
