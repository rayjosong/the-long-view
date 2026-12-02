import type {
  ConceptEdge,
  ConceptNode,
  ThreadCategoryId,
} from '../types/history.ts';

export const THREAD_META: ReadonlyArray<{
  id: ThreadCategoryId;
  label: string;
  description: string;
  color: string;
}> = [
  {
    id: 'writing-systems',
    label: 'Writing Systems',
    description:
      'From cave images, hieroglyphs, and clay wedges to the 26-letter alphabet and Chinese characters.',
    color: 'var(--color-ochre)',
  },
  {
    id: 'printing-books',
    label: 'Printing & Books',
    description:
      'From papyrus scrolls and burnt Chinese bamboo books to monasteries, Gutenberg’s metal type, and modern print.',
    color: 'var(--color-plum)',
  },
  {
    id: 'laws-governance',
    label: 'Laws & Governance',
    description:
      'From Hammurabi’s stone code and Solon’s Athens to Roman tablets, Magna Carta, and Enlightenment rights.',
    color: 'var(--color-accent)',
  },
  {
    id: 'roads-walls',
    label: 'Roads & Walls',
    description:
      'How royal roads, the Great Wall of China, the Roman Limes, and railways shaped empires and migrations.',
    color: 'var(--color-slate)',
  },
  {
    id: 'religion-reform',
    label: 'Religion & Reform',
    description:
      'From Egyptian gods and one God in Palestine to Buddha, Christianity, Islam, Luther, and Enlightenment tolerance.',
    color: 'var(--color-forest)',
  },
];

export function filterConceptGraph(
  nodes: ReadonlyArray<ConceptNode>,
  edges: ReadonlyArray<ConceptEdge>,
  activeThread: ThreadCategoryId | 'all'
): { nodes: ConceptNode[]; edges: ConceptEdge[] } {
  if (activeThread === 'all') {
    return {
      nodes: [...nodes],
      edges: [...edges],
    };
  }

  const filteredNodes = nodes.filter((n) => n.thread === activeThread);
  const allowedIds = new Set(filteredNodes.map((n) => n.id));
  const filteredEdges = edges.filter(
    (e) =>
      e.thread === activeThread ||
      (allowedIds.has(e.from) && allowedIds.has(e.to))
  );

  return {
    nodes: filteredNodes,
    edges: filteredEdges,
  };
}

export function traceNodeConnections(
  nodeId: string,
  nodes: ReadonlyArray<ConceptNode>,
  edges: ReadonlyArray<ConceptEdge>
): {
  upstream: Array<{ node: ConceptNode; edgeLabel: string }>;
  downstream: Array<{ node: ConceptNode; edgeLabel: string }>;
  connectedNodeIds: Set<string>;
} {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const upstream: Array<{ node: ConceptNode; edgeLabel: string }> = [];
  const downstream: Array<{ node: ConceptNode; edgeLabel: string }> = [];
  const connectedNodeIds = new Set<string>([nodeId]);

  for (const edge of edges) {
    if (edge.to === nodeId) {
      const source = byId.get(edge.from);
      if (source) {
        upstream.push({ node: source, edgeLabel: edge.label });
        connectedNodeIds.add(source.id);
      }
    }
    if (edge.from === nodeId) {
      const target = byId.get(edge.to);
      if (target) {
        downstream.push({ node: target, edgeLabel: edge.label });
        connectedNodeIds.add(target.id);
      }
    }
  }

  return { upstream, downstream, connectedNodeIds };
}
