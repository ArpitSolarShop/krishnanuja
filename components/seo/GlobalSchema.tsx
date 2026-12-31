// components/seo/GlobalSchema.tsx

import JsonLd from "./JsonLd";
import { generateGlobalGraphSchema } from "@/lib/seo/schema";

export default function GlobalSchema() {
  const globalGraphSchema = generateGlobalGraphSchema();

  return <JsonLd id="global-entity-graph" data={globalGraphSchema} />;
}
