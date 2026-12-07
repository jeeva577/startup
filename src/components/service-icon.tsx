import { Box, Code2, Palette, Share2, Sparkles } from "lucide-react";
import type { ServiceIconName } from "@/lib/types";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "Palette":
      return <Palette className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Share2":
      return <Share2 className={className} />;
    case "Box":
      return <Box className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}
