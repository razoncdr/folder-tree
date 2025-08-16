import React, { useState, useEffect } from "react";
import Folder from "./Folder";
import initialFolderMap from "../data/initialFolderMap";
import { recursiveDelete } from "../utils/folderHelpers";
import './FolderTree.css';

const FolderTree = () => {
  // Load from localStorage or initial data
  const getInitialFolderMap = () => {
    const saved = localStorage.getItem("folderMap");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Invalid JSON from localStorage");
      }
    }

    // Ensure root is expanded by default
    return {
      ...initialFolderMap,
      1: {
        ...initialFolderMap[1],
        isExpanded: true,
      },
    };
  };

  const [folderMap, setFolderMap] = useState(getInitialFolderMap);
  const [selectedId, setSelectedId] = useState(null);
  const [isRenaming, setIsRenaming] = useState(false);
  const [renameText, setRenameText] = useState("");

  const selectedNode = folderMap[selectedId];

  // Save to localStorage on any change
  useEffect(() => {
    localStorage.setItem("folderMap", JSON.stringify(folderMap));
  }, [folderMap]);


  const toggleFolderExpansion = (id) => {
  setFolderMap((prev) => ({
    ...prev,
    [id]: {
      ...prev[id],
      isExpanded: !prev[id].isExpanded,
    },
  }));
};




  // Confirm renaming
  const confirmRename = () => {
    if (!selectedNode) return;
    if (renameText.trim() && renameText !== selectedNode.name) {
      onRename(selectedNode.id, renameText.trim());
    }
    setIsRenaming(false);
  };

  // Rename logic
  const onRename = (id, newName) => {
    const prev = folderMap[id];
    const isFile = !prev.children;
    const newFileType = isFile ? getFileExtension(newName) : undefined;
    let onlyName = newName.split(".");
    if (onlyName.length > 1) onlyName.pop();
    const nameWithoutExt = onlyName.join(".");

    setFolderMap((prevMap) => ({
      ...prevMap,
      [id]: {
        ...prev,
        name: nameWithoutExt,
        ...(isFile ? { fileType: newFileType } : {}),
      },
    }));
  };

  const getFileExtension = (name) => {
    const parts = name.split(".");
    return parts.length > 1 ? parts.pop().toLowerCase() : "txt";
  };

  // Start renaming selected item
  const handleRename = () => {
    if (!selectedNode) return;

    let nameToEdit = selectedNode.name;
    if (selectedNode.type === "file") {
      nameToEdit += "." + selectedNode.fileType;
    }

    setRenameText(nameToEdit);
    setIsRenaming(true);
  };

  // Add a folder to the selected item
  const handleAddFolder = () => {
    if (!selectedNode || selectedNode.type === "file") return;

    const newName = prompt("Enter new folder name:");
    if (!newName?.trim()) return;

    const newId = Date.now();
    const newItem = {
      id: newId,
      name: newName,
      parent: selectedId,
      type: 'folder',
      children: [],
      isExpanded: true
    };

    setFolderMap((prev) => ({
      ...prev,
      [newId]: newItem,
      [selectedId]: {
        ...prev[selectedId],
        children: [...prev[selectedId].children, newId],
        isExpanded: true, // Expand parent
      },
    }));
    setSelectedId(newId);
  };

  // Add a folder to the selected item
  const handleAddFile = () => {
    if (!selectedNode || selectedNode.type === "file") return;

    const newName = prompt("Enter new file name:");
    if (!newName?.trim()) return;

    const newId = Date.now();
    let newType = 'txt';
    const parts = newName.split(".");
    if(parts.length>1) newType = parts.pop().toLowerCase();
    let onlyName = parts.join(".");
    const newItem = {
      id: newId,
      name: onlyName,
      parent: selectedId,
      type: 'file',
      fileType: newType,
    };

    setFolderMap((prev) => ({
      ...prev,
      [newId]: newItem,
      [selectedId]: {
        ...prev[selectedId],
        children: [...prev[selectedId].children, newId],
        isExpanded: true, // Expand parent
      },
    }));
    setSelectedId(newId);
  };

  // Delete the selected item
  const handleDelete = () => {
    if (!selectedNode || selectedId === 1) return;

    const confirmed = confirm(`Are you sure you want to delete "${selectedNode.name}"?`);
    if (!confirmed) return;

    setFolderMap((prev) => recursiveDelete(prev, selectedId));
    setSelectedId(null); // Deselect after delete
  };

  return (
    <>
      <div className="container">
        <div className="title">📁 Folder Tree</div>
        <div className="button-group">
          <button className="action-button" onClick={handleRename} title="Rename">📝</button>
          {folderMap[selectedId]?.type==="folder" && (<><button className="action-button green" onClick={handleAddFolder} title="New Folder">🗐</button>
          <button className="action-button green" onClick={handleAddFile} title="New File">🗎</button></>)}
          <button className="action-button red" onClick={handleDelete} title="Delete">🗑</button>
        </div>
      </div>


      <Folder
        folderId={1}
        folderMap={folderMap}
        toggleFolderExpansion={toggleFolderExpansion}
        selectedId={selectedId}
        setSelectedId={setSelectedId}
        renameText={renameText}
        setRenameText={setRenameText}
        confirmRename={confirmRename}
        isRenaming={isRenaming}
        setIsRenaming={setIsRenaming}
      />
    </>
  );
};

export default FolderTree;
