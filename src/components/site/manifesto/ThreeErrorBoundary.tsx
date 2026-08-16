import { Component, type ReactNode } from "react";

/** Error boundary autour du Canvas 3D — fallback statique si WebGL/assets échouent. */
export class ThreeErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: unknown) {
    console.error("[3D] scene failed to load:", error);
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export const ManifestoStaticFallback = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="size-56 rounded-full bg-[radial-gradient(closest-side,hsl(38_60%_55%/0.55),transparent_70%)] blur-2xl" />
    <div className="absolute size-40 rounded-full border border-accent/40" />
    <div className="absolute size-28 rounded-full border border-white/20" />
  </div>
);
