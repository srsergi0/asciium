import React, { memo } from "react";

interface ASCIIRevealSectionProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export const ASCIIRevealSection = memo(function ASCIIRevealSection({
  children,
  className = "",
  as: Tag = "section",
}: ASCIIRevealSectionProps) {
  const Component = Tag as any;
  return <Component className={className}>{children}</Component>;
});
