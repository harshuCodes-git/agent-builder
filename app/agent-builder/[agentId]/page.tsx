"use client";

import React, { useCallback, useEffect, useState, useContext } from "react";
import Header from "../_components/Header";
import {
  ReactFlow,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  Background,
  MiniMap,
  Controls,
  Panel,
  useOnSelectionChange,
  OnSelectionChangeParams,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import StartNode from "../_customNodes/StartNode";
import AgentNode from "../_customNodes/AgentNode";
import AgentToolsPanel from "../_components/AgentToolsPanel";

import { useConvex, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { WorkflowContext } from "@/app/context/WorkflowContext";
import { useParams } from "next/navigation";
import { Agent } from "@/types/AgentType";
import { Button } from "@/components/ui/button";
import { Save } from "lucide-react";
import { toast } from "sonner";
import EndNode from "../_customNodes/EndNode";
import IfElseNode from "../_customNodes/IfElseNode"
import WhileNode from "../_customNodes/WhileNode";
import UserApprovalNode from "../_customNodes/UserApprovalNode";
import ApiNode from "../_customNodes/ApiNode";
import SettingPanel from "../_components/SettingPanel";
import AgentSetting from "../_components/AgentSetting";

/* ---------------- NODE TYPES ---------------- */
const nodeTypes = {
  StartNode,
  AgentNode,
  EndNode,
  IfElseNode,
  WhileNode,
  UserApprovalNode,
  ApiNode
};

/* ---------------- DEFAULT START NODE ---------------- */
const DEFAULT_START_NODE = {
  id: "start-1",
  type: "StartNode",
  position: { x: 250, y: 100 },
  data: { label: "Start" },
};

function AgentBuilder() {
  const { agentId } = useParams();
  const convex = useConvex();
  const updateAgent = useMutation(api.agent.UpdateAgentDetail);

  const {
    addedNode,
    nodeEdges,
    setAddedNodes,
    setNodeEdges,
    setSelectedNode
  } = useContext(WorkflowContext);

  const [nodes, setNodes] = useState<any[]>([]);
  const [edges, setEdges] = useState<any[]>([]);
  const [agentDetail, setAgentDetail] = useState<Agent >();

  /* ---------------- FETCH AGENT ---------------- */
  useEffect(() => {
    const fetchAgent = async () => {
      const result = await convex.query(api.agent.GetAgentById, {
        agentId: agentId as string,
      });
      setAgentDetail(result as any);
    };
    fetchAgent();
  }, [agentId, convex]);

  /* ---------------- LOAD FROM DB ---------------- */
  useEffect(() => {
    if (!agentDetail) return;

    if (Array.isArray(agentDetail.nodes) && agentDetail.nodes.length > 0) {
      setNodes(agentDetail.nodes);
      setEdges(Array.isArray(agentDetail.edges) ? agentDetail.edges : []);
    } else {
      setNodes([DEFAULT_START_NODE]); // ✅ default start node
      setEdges([]);
    }
  }, [agentDetail]);

  /* ---------------- HANDLE PANEL NODE ADD ---------------- */
  useEffect(() => {
    if (!addedNode || addedNode.length === 0) return;

    setNodes((prev) => {
      const nonStartNodes = prev.filter(
        (n) => n.type !== "StartNode"
      );

      const existingIds = new Set(nonStartNodes.map((n) => n.id));

      const newNodes = addedNode.filter(
        (n: any) => !existingIds.has(n.id)
      );

      // ✅ Once agent node added → remove StartNode
      return [...nonStartNodes, ...newNodes];
    });
  }, [addedNode]);

  /* ---------------- HANDLE PANEL EDGES ---------------- */
  useEffect(() => {
    if (!nodeEdges || nodeEdges.length === 0) return;

    setEdges((prev) => {
      const existingIds = new Set(prev.map((e) => e.id));
      const newEdges = nodeEdges.filter(
        (e: any) => !existingIds.has(e.id)
      );
      return [...prev, ...newEdges];
    });
  }, [nodeEdges]);

  /* ---------------- NODE HANDLERS ---------------- */
  const onNodesChange = useCallback(
    (changes: any) =>
      setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  /* ---------------- EDGE HANDLERS ---------------- */
  const onEdgesChange = useCallback(
    (changes: any) =>
      setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (params: any) =>
      setEdges((eds) =>
        addEdge({ ...params, type: "smoothstep" }, eds)
      ),
    []
  );
  const onNodeSelect=useCallback(({nodes,edges}:OnSelectionChangeParams)=>{
   setSelectedNode(nodes[0])
  },[])
  useOnSelectionChange({
    onChange:onNodeSelect
  })

  /* ---------------- SAVE ---------------- */
  const handleSave = async () => {
    if (!agentDetail?._id) return;

    setAddedNodes(nodes);
    setNodeEdges(edges);

    await updateAgent({
      id: agentDetail._id,
      nodes,
      edges,
    } as any);

    toast.success("Workflow saved successfully");
  };

  /* ---------------- RENDER ---------------- */
  return (
    <div>
      <Header agentDetail={agentDetail} />

      <div style={{ width: "100vw", height: "90vh" }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          fitView
        >
          <MiniMap />
          <Controls />
          {/* @ts-ignore */}
          <Background variant="dots" gap={12} size={1} />

          <Panel position="top-left">
            <AgentToolsPanel />
          </Panel>

          <Panel position="top-right">
            <SettingPanel/>
          </Panel>

          <Panel position="bottom-center">
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
          </Panel>
        </ReactFlow>
      </div>
    </div>
  );
}

export default AgentBuilder;
