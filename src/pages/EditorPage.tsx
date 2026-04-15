import { useCallback, useState } from 'react';
import {
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  ReactFlowProvider,
} from '@xyflow/react';
import { EditorLayout } from '../templates/EditorLayout';
import { TopBar } from '../organisms/TopBar';
import { NodePalette } from '../organisms/NodePalette';
import { EditorCanvas } from '../organisms/EditorCanvas';
import { PropertiesPanel } from '../organisms/PropertiesPanel';
import { defaultNodes, defaultEdges } from '../data/defaultFlow';
import type { WorkflowNodeData, NodeTypeDefinition, ExportedWorkflow } from '../types';

function EditorPageInner() {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node<WorkflowNodeData>>(defaultNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(defaultEdges);
  const [selectedNodes, setSelectedNodes] = useState<Node<WorkflowNodeData>[]>([]);

  const selectedNode = selectedNodes.length === 1 ? selectedNodes[0] : null;

  const handleFieldChange = useCallback(
    (nodeId: string, key: string, value: string | number | boolean) => {
      setNodes((nds) =>
        nds.map((n) => {
          if (n.id !== nodeId) return n;
          return {
            ...n,
            data: {
              ...n.data,
              fields: n.data.fields.map((f) =>
                f.key === key ? { ...f, value } : f,
              ),
            },
          };
        }),
      );
    },
    [setNodes],
  );

  const handleExport = useCallback(() => {
    const workflow: ExportedWorkflow = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      nodes: nodes.map((n) => ({
        id: n.id,
        type: n.type ?? 'action',
        position: n.position,
        data: n.data,
      })),
      edges: edges.map((e) => ({
        id: e.id,
        source: e.source,
        target: e.target,
        sourceHandle: e.sourceHandle,
        targetHandle: e.targetHandle,
      })),
    };

    const blob = new Blob([JSON.stringify(workflow, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'workflow.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [nodes, edges]);

  const handleClear = useCallback(() => {
    if (window.confirm('Clear all nodes and edges? This cannot be undone.')) {
      setNodes([]);
      setEdges([]);
      setSelectedNodes([]);
    }
  }, [setNodes, setEdges]);

  const handleDragStart = useCallback(
    (event: React.DragEvent, definition: NodeTypeDefinition) => {
      event.dataTransfer.setData('application/reactflow', JSON.stringify(definition));
      event.dataTransfer.effectAllowed = 'move';
    },
    [],
  );

  const handleNodesUpdate = useCallback(
    (updated: Node<WorkflowNodeData>[]) => setNodes(updated),
    [setNodes],
  );

  const handleEdgesUpdate = useCallback(
    (updated: Edge[]) => setEdges(updated),
    [setEdges],
  );

  return (
    <EditorLayout
      topBar={
        <TopBar
          nodeCount={nodes.length}
          edgeCount={edges.length}
          onExport={handleExport}
          onClear={handleClear}
        />
      }
      palette={<NodePalette onDragStart={handleDragStart} />}
      canvas={
        <EditorCanvas
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodesUpdate={handleNodesUpdate}
          onEdgesUpdate={handleEdgesUpdate}
          onSelectionChange={setSelectedNodes}
        />
      }
      properties={
        <PropertiesPanel
          selectedNode={selectedNode}
          onFieldChange={handleFieldChange}
        />
      }
    />
  );
}

export function EditorPage() {
  return (
    <ReactFlowProvider>
      <EditorPageInner />
    </ReactFlowProvider>
  );
}
