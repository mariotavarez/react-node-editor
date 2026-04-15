export type NodeCategory = 'trigger' | 'action' | 'condition' | 'output';

export interface NodeField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'number' | 'boolean' | 'textarea';
  value: string | number | boolean;
  options?: string[];
}

export interface WorkflowNodeData {
  label: string;
  subtype: string;
  category: NodeCategory;
  description?: string;
  fields: NodeField[];
  [key: string]: unknown;
}

export interface NodeTypeDefinition {
  type: string;
  label: string;
  subtype: string;
  category: NodeCategory;
  description: string;
  fields: NodeField[];
}

export interface ExportedWorkflow {
  version: string;
  exportedAt: string;
  nodes: ExportedNode[];
  edges: ExportedEdge[];
}

export interface ExportedNode {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: WorkflowNodeData;
}

export interface ExportedEdge {
  id: string;
  source: string;
  target: string;
  sourceHandle?: string | null;
  targetHandle?: string | null;
}

export type ButtonVariant = 'primary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info';
