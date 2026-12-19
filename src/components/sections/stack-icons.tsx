import icons from "@/data/stack-icons.json";

const SPRITE = "/assets/stack-icons.svg";
const MAP: Record<string, string> = icons;

/**
 * A brand mark for a stack item, drawn in the text colour from the shared sprite (public/assets/stack-icons.svg,
 * built by tools/make_stack_sprite.mjs). Items without a mark (LLMs, RAG, OCR, SQL…) return null and show text only.
 */
export function StackIcon({ name }: { name: string }) {
  const slug = MAP[name];
  if (!slug) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-3.5 flex-none fill-current text-muted-foreground">
      <use href={`${SPRITE}#${slug}`} />
    </svg>
  );
}
