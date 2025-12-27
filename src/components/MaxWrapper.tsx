import React from "react";

export default function MaxWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-lvh bg-primary/20 flex flex-col">{children}</div>
  );
}
