import { notFound } from "next/navigation";
import { Studio } from "./Studio";

/** Dev-only photo booth for the fallback stills. Run: npm run stills */
export default function StudioPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return <Studio />;
}
