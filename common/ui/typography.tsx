import { createElement, memo, ReactNode } from "react";

const variants = {
  h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
  h2: "mt-10 scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight transition-colors first:mt-0",
  h3: "mt-8 scroll-m-20 text-2xl font-semibold tracking-tight",
  p: "leading-7 not-first:mt-6",
  a: "font-medium text-primary underline underline-offset-4",
  blockquote: "mt-6 border-l-2 pl-6 italic",
  ul: "my-6 ml-6 list-disc [&>li]:mt-2",
};

export type TypographyProps = {
  children: ReactNode;
  variant: keyof typeof variants;
};

export const Typography = memo(({ children, variant }: TypographyProps) =>
  createElement(variant, { className: variants[variant] }, children),
);

Typography.displayName = "Typography";
