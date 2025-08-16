export function recursiveDelete(folderMap, folderId) {
  const mapCopy = { ...folderMap };

  function deleteRecursively(id) {
    const node = mapCopy[id];
    if (!node) return;

    // Recursively delete children only if it's a folder
    if (node.type === "folder" && node.children?.length > 0) {
      node.children.forEach(childId => deleteRecursively(childId));
    }

    // Delete the node itself
    delete mapCopy[id];
  }

  const parentId = folderMap[folderId]?.parent;

  // Start recursive delete
  deleteRecursively(folderId);

  // Remove the folderId from its parent's children array
  if (parentId !== null && mapCopy[parentId]?.type === "folder") {
    mapCopy[parentId] = {
      ...mapCopy[parentId],
      children: mapCopy[parentId].children.filter(id => id !== folderId)
    };
  }

  return mapCopy;
}
