import { ReactElement } from "react";

type MainLayoutProps = {
  children: ReactElement | null;
};

export const MainLayout = ({ children }: MainLayoutProps) => {
  return <main className="w-full h-screen">{children}</main>;
};
