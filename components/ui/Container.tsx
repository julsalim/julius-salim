import { ReactNode, ElementType } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function Container({ children, className = '', as: Tag = 'div' }: ContainerProps) {
  const Comp = Tag as ElementType;
  return (
    <Comp className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${className}`}>{children}</Comp>
  );
}
