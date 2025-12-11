// src/utils/treeUtils.ts

export interface TreeNode {
  id: string;
  title: string;
  moduleId: string;
  parentId: string | null;
  children: TreeNode[];
}

/**
 * Convert flat submodule list → nested tree
 */
export const buildTree = (submodules: any[]): TreeNode[] => {
  const map: Record<string, TreeNode> = {};
  const roots: TreeNode[] = [];

  // Initialize map
  submodules.forEach((sm) => {
    map[sm.id] = {
      ...sm,
      children: [],
    };
  });

  // Build the tree
  submodules.forEach((sm) => {
    if (sm.parentId) {
      map[sm.parentId]?.children.push(map[sm.id]);
    } else {
      roots.push(map[sm.id]);
    }
  });

  return roots;
};

/**
 * Find submodule by ID inside a tree
 */
export const findInTree = (nodes: TreeNode[], id: string): TreeNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;

    const found = findInTree(node.children, id);
    if (found) return found;
  }
  return null;
};

/**
 * Get all descendants (used for summaries, totals, etc.)
 */
export const getAllDescendantIds = (node: TreeNode): string[] => {
  let ids = [node.id];

  node.children.forEach((child) => {
    ids = ids.concat(getAllDescendantIds(child));
  });

  return ids;
};
