// src/components/SubmoduleTree.tsx
import React, { useMemo, useState } from "react";
import { useModules } from "../context/ModuleContext";
import { buildTree, TreeNode } from "../utils/treeUtils";
import { db } from "../firebase/firebaseConfig";
import { addDoc, collection, updateDoc, deleteDoc, doc } from "firebase/firestore";

interface Props {
  moduleId: string | null;
}

const SubmoduleTree: React.FC<Props> = ({ moduleId }) => {
  const { submodules } = useModules();
  const [newTitle, setNewTitle] = useState("");

  const list = useMemo(
    () => submodules.filter((s) => s.moduleId === moduleId),
    [submodules, moduleId]
  );

  const roots: TreeNode[] = useMemo(() => buildTree(list), [list]);

  const addSubmodule = async (parentId: string | null = null) => {
    const title = newTitle.trim();
    if (!title || !moduleId) return;
    await addDoc(collection(db, "submodules"), {
      title,
      moduleId,
      parentId,
      uid: null, // if you're personal-only you may skip uid; otherwise set current user id
      createdAt: Date.now(),
    });
    setNewTitle("");
  };

  const onEdit = async (id: string, currentTitle: string) => {
    const v = prompt("Edit submodule title", currentTitle);
    if (!v || v.trim() === currentTitle) return;
    await updateDoc(doc(db, "submodules", id), { title: v.trim() });
  };

  const onDelete = async (id: string) => {
    if (!window.confirm("Delete this submodule?")) return;
    await deleteDoc(doc(db, "submodules", id));
  };

  const renderNode = (node: TreeNode, level = 0) => (
    <div key={node.id} className="pl-2 mt-2">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div style={{ marginLeft: level * 8 }} className="font-medium">
            {node.title}
          </div>
        </div>

        <div className="flex gap-2">
          <button className="text-sm text-blue-600 hover:underline" onClick={() => onEdit(node.id, node.title)}>
            Edit
          </button>
          <button className="text-sm text-red-600 hover:underline" onClick={() => onDelete(node.id)}>
            Delete
          </button>
        </div>
      </div>

      {node.children?.map((c) => renderNode(c, level + 1))}
    </div>
  );

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="font-semibold mb-3">Submodules</h3>
      {!moduleId ? (
        <div className="text-sm text-gray-500">Select a module to manage submodules</div>
      ) : (
        <>
          <div className="space-y-2">
            {roots.length === 0 && <div className="text-sm text-gray-500">No submodules yet</div>}
            {roots.map((r) => renderNode(r))}
          </div>

          <div className="mt-4 flex gap-2">
            <input
              className="border p-2 rounded flex-1"
              placeholder="New submodule title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <button className="bg-green-600 text-white px-3 rounded hover:bg-green-700" onClick={() => addSubmodule(null)}>
              Add
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SubmoduleTree;
