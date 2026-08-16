import { useState, type ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Priority = "high" | "low" | "auto";

interface SmartImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  "loading" | "decoding"
> {
  /**
   * "eager" + fetchPriority="high" pour le LCP (hero).
   * "lazy" par défaut pour tout le reste.
   */
  priority?: boolean;
  fadeIn?: boolean;
  fetchPriority?: Priority;
}

/**
 * Image optimisée — KISS:
 * - lazy + async decoding par défaut
 * - fade-in une fois chargée (évite le FLOI)
 * - support fetchPriority pour le LCP
 * - pas de surprise: hérite de toutes les props natives <img>
 */
export const SmartImage = ({
  className,
  priority = false,
  fadeIn = true,
  fetchPriority,
  onLoad,
  alt = "",
  ...rest
}: SmartImageProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...rest}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      // @ts-expect-error - fetchpriority is valid HTML5 (lowercase) and supported in browsers
      fetchpriority={fetchPriority ?? (priority ? "high" : "auto")}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      className={cn(
        fadeIn && "transition-opacity duration-700 ease-out",
        fadeIn && !loaded && !priority && "opacity-0",
        className,
      )}
    />
  );
};
