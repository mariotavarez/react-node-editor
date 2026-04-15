import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  BackgroundVariant,
  Node,
  Edge,
  OnNodesChange,
  OnEdgesChange,
  NodeTypes,
  addEdge,
  Connection,
} from '@xyflow/react';
import { TriggerNode } from '../nodes/TriggerNode';
import { ActionNode } from '../nodes/ActionNode';
import { ConditionNode } from '../nodes/ConditionNode';
import { OutputNode } from '../nodes/OutputNode';
import type { WorkflowNodeData, NodeTypeDefinition } from '../types';

const nodeTypes: NodeTypes = {
  trigger: TriggerNode as unknown as NodeTypes[string],
  action: ActionNode as unknown as NodeTypes[string],
  condition: ConditionNode as unknown as NodeTypes[string],
  output: OutputNode as unknown as NodeTypes[string],
};

let nodeIdCounter = 100;
function generateId() {
  return `node-${++nodeIdCounter}`;
}

interface EditorCanvasProps {
  nodes: Node<WorkflowNodeData>[];
  edges: Edge[];
  onNodesChange: OnNodesChange<Node<WorkflowNodeData>>;
  onEdgesChange: OnEdgesChange;
  onNodesUpdate: (nodes: Node<WorkflowNodeData>[]) => void;
  onEdgesUpdate: (edges: Edge[]) => void;
  onSelectionChange: (nodes: Node<WorkflowNodeData>[]) => void;
}

export function EditorCanvas({
  nodes,
  edges,
  onNodesChange,
  onEdgesChange,
  onNodesUpdate,
  onEdgesUpdate,
  onSelectionChange,
}: EditorCanvasProps) {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);

  const handleConnect = useCallback(
    (connection: Connection) => {
      onEdgesUpdate(addEdge({ ...connection, animated: false }, edges));
    },
    [edges, onEdgesUpdate],
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const jsonData = event.dataTransfer.getData('application/reactflow');
      if (!jsonData) return;

      const definition: NodeTypeDefinition = JSON.parse(jsonData);

      // Get position relative to the react flow container
      const bounds = reactFlowWrapper.current?.getBoundingClientRect();
      if (!bounds) return;

      const position = {
        x: event.clientX - bounds.left - 112, // center the 224px node
        y: event.clientY - bounds.top - 40,
      };

      const newNode: Node<WorkflowNodeData> = {
        id: generateId(),
        type: definition.type,
        position,
        data: {
          label: definition.label,
          subtype: definition.subtype,
          category: definition.category,
          description: definition.description,
          fields: definition.fields.map((f) => ({ ...f })),
        },
      };

      onNodesUpdate([...nodes, newNode]);
    },
    [nodes, onNodesUpdate],
  );

  const handleDragStart = useCallback(
    (_event: React.DragEvent, definition: NodeTypeDefinition) => {
      _event.dataTransfer.setData('application/reactflow', JSON.stringify(definition));
      _event.dataTransfer.effectAllowed = 'move';
    },
    [],
  );

  // Make handleDragStart available to parent (unused here but exported via context if needed)
  void handleDragStart;

  return (
    <div ref={reactFlowWrapper} className="flex-1 relative bg-gray-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={handleConnect}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        nodeTypes={nodeTypes}
        onSelectionChange={({ nodes: selectedNodes }) =>
          onSelectionChange(selectedNodes as Node<WorkflowNodeData>[])
        }
        fitView
        fitViewOptions={{ padding: 0.2 }}
        deleteKeyCode="Backspace"
        multiSelectionKeyCode="Shift"
        selectionOnDrag
        panOnScroll
        zoomOnPinch
        minZoom={0.2}
        maxZoom={2}
        defaultEdgeOptions={{
          style: { stroke: '#6366f1', strokeWidth: 2 },
          type: 'smoothstep',
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="#1f2937"
        />
        <Controls
          position="bottom-left"
          showInteractive={false}
        />
        <MiniMap
          position="bottom-right"
          nodeColor={(n) => {
            const cat = (n.data as WorkflowNodeData)?.category;
            if (cat === 'trigger') return '#10b981';
            if (cat === 'action') return '#3b82f6';
            if (cat === 'condition') return '#f59e0b';
            if (cat === 'output') return '#8b5cf6';
            return '#374151';
          }}
          maskColor="rgba(3,7,18,0.75)"
          style={{ background: '#111827', border: '1px solid #1f2937' }}
        />
      </ReactFlow>
    </div>
  );
}
