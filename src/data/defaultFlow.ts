import type { Node, Edge } from '@xyflow/react';
import type { WorkflowNodeData } from '../types';

export const defaultNodes: Node<WorkflowNodeData>[] = [
  {
    id: 'trigger-1',
    type: 'trigger',
    position: { x: 60, y: 200 },
    data: {
      label: 'Incoming Webhook',
      subtype: 'Webhook',
      category: 'trigger',
      description: 'Listens for POST requests',
      fields: [
        { key: 'path', label: 'Path', type: 'text', value: '/api/events' },
        { key: 'method', label: 'Method', type: 'select', value: 'POST', options: ['GET', 'POST', 'PUT', 'PATCH'] },
      ],
    },
  },
  {
    id: 'action-1',
    type: 'action',
    position: { x: 320, y: 100 },
    data: {
      label: 'Fetch User Data',
      subtype: 'HTTP Request',
      category: 'action',
      description: 'GET request to users API',
      fields: [
        { key: 'url', label: 'URL', type: 'text', value: 'https://api.example.com/users' },
        { key: 'method', label: 'Method', type: 'select', value: 'GET', options: ['GET', 'POST', 'PUT', 'DELETE'] },
      ],
    },
  },
  {
    id: 'action-2',
    type: 'action',
    position: { x: 320, y: 300 },
    data: {
      label: 'Transform Payload',
      subtype: 'Transform Data',
      category: 'action',
      description: 'Map and reshape incoming data',
      fields: [
        { key: 'expression', label: 'Expression', type: 'textarea', value: '{ id: $.userId, name: $.fullName }' },
        { key: 'format', label: 'Output Format', type: 'select', value: 'JSON', options: ['JSON', 'XML', 'CSV'] },
      ],
    },
  },
  {
    id: 'condition-1',
    type: 'condition',
    position: { x: 580, y: 200 },
    data: {
      label: 'Check User Role',
      subtype: 'If/Else',
      category: 'condition',
      description: 'Branch based on user permissions',
      fields: [
        { key: 'field', label: 'Field', type: 'text', value: 'user.role' },
        { key: 'operator', label: 'Operator', type: 'select', value: 'equals', options: ['equals', 'not equals', 'contains', 'greater than', 'less than'] },
        { key: 'value', label: 'Value', type: 'text', value: 'admin' },
      ],
    },
  },
  {
    id: 'output-1',
    type: 'output',
    position: { x: 840, y: 120 },
    data: {
      label: 'Notify Admin',
      subtype: 'Notify',
      category: 'output',
      description: 'Send Slack notification',
      fields: [
        { key: 'channel', label: 'Channel', type: 'text', value: '#alerts' },
        { key: 'message', label: 'Message', type: 'textarea', value: 'New admin action: {{event.type}}' },
      ],
    },
  },
  {
    id: 'output-2',
    type: 'output',
    position: { x: 840, y: 320 },
    data: {
      label: 'Log Event',
      subtype: 'Log',
      category: 'output',
      description: 'Write to audit log',
      fields: [
        { key: 'level', label: 'Log Level', type: 'select', value: 'info', options: ['debug', 'info', 'warn', 'error'] },
        { key: 'message', label: 'Message', type: 'textarea', value: 'User {{user.id}} triggered {{event.type}}' },
      ],
    },
  },
];

export const defaultEdges: Edge[] = [
  {
    id: 'e-trigger1-action1',
    source: 'trigger-1',
    target: 'action-1',
    animated: true,
  },
  {
    id: 'e-trigger1-action2',
    source: 'trigger-1',
    target: 'action-2',
    animated: true,
  },
  {
    id: 'e-action1-condition1',
    source: 'action-1',
    target: 'condition-1',
  },
  {
    id: 'e-action2-condition1',
    source: 'action-2',
    target: 'condition-1',
  },
  {
    id: 'e-condition1-output1',
    source: 'condition-1',
    sourceHandle: 'true',
    target: 'output-1',
    animated: true,
  },
  {
    id: 'e-condition1-output2',
    source: 'condition-1',
    sourceHandle: 'false',
    target: 'output-2',
  },
];
