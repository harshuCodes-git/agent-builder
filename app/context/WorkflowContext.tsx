"use client"
import { createContext, useState } from "react";

export const WorkflowContext = createContext<any>(null);

export function WorkflowProvider({ children }: { children: React.ReactNode }) {
  const [addedNode, setAddedNode] = useState<any[]>([
    {
      id: "start",
      position: { x: 0, y: 0 },
      data: { label: "Start" },
      type: "StartNode",
    },
  ]);

  const [edges, setEdges] = useState<any[]>([]);

  return (
    <WorkflowContext.Provider
      value={{ addedNode, setAddedNode, edges, setEdges }}
    >
      {children}
    </WorkflowContext.Provider>
  );
}
