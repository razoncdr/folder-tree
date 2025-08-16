import React, { useState, useEffect, useRef } from "react";
import './Folder.css';
import { getFileIcon } from "../utils/getFileIcon"

const Folder = ({
  toggleFolderExpansion,
  folderId,
  folderMap,
  selectedId,
  setSelectedId,
  renameText,
  setRenameText,
  confirmRename,
  isRenaming,
  setIsRenaming
}) => {
  const ref = useRef();

  useEffect(() => {
    if (isRenaming && selectedId === folderId && ref.current) {
      setTimeout(() => {
        ref.current.focus();
        ref.current.setSelectionRange(renameText.length, renameText.length);
      }, 0);
    }
  }, [isRenaming, selectedId]);





  const node = folderMap[folderId];
  if (!node) return null;

  const isFolder = node.type === "folder";

  return (
    
    <div style={{ marginLeft: "20px", borderLeft: "1px solid #ccc", paddingLeft: 10}}>
      <div
        className="folder-row"
        onClick={() => {
          setSelectedId(node.id);
          }}
        onDoubleClick={()=>{
          if (isFolder && node.children.length > 0) {
            toggleFolderExpansion(node.id);
          }
        }}
        style={{
          cursor: isFolder && node.children.length > 0 ? "pointer" : "default",
          userSelect: "none",
          backgroundColor: selectedId === node.id ? "#d0ebff" : "transparent",
          borderRadius: "4px",
          padding: "2px 4px"
        }}
      >
        {/* Icon and Name */}
        {isFolder ? (
  node.children.length > 0 ? (node.isExpanded ? "📂 " : "📁 ") : "📁 "
) : (
  getFileIcon(node.fileType) + " "
)}
        {isRenaming && selectedId === node.id ? (
          <input
            ref={ref}
            value={renameText}
            onChange={(e) => setRenameText(e.target.value)}
            onBlur={confirmRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") confirmRename();
              else if (e.key === "Escape") setIsRenaming(false);
            }}
          />
        ) : (
          <>
            {node.name}
            {node.type === "file" ? <span>.{node.fileType}</span> : ""}
          </>
        )}
      </div>

      {/* Render children if folder is expanded */}
      {isFolder && node.isExpanded && (
        <div>
          {node.children.map((childId) => (
            <Folder
              key={childId}
              toggleFolderExpansion={toggleFolderExpansion}
              folderId={childId}
              folderMap={folderMap}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
              renameText={renameText}
              setRenameText={setRenameText}
              confirmRename={confirmRename}
              isRenaming={isRenaming}
              setIsRenaming={setIsRenaming}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Folder;
