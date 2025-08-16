export const getFileIcon = (fileType) => {
  switch (fileType?.toLowerCase()) {
    // Code files
    case "js":
    case "ts":
      return "🟨";
    case "html":
      return "🌐";
    case "css":
      return "🎨";
    case "json":
      return "🧾";
    case "py":
      return "🐍";
    case "cpp":
    case "c":
    case "cs":
      return "💻";

    // Document files
    case "txt":
      return "📄";
    case "md":
      return "📘";
    case "pdf":
      return "📕";
    case "doc":
    case "docx":
      return "📝";

    // Spreadsheet
    case "xls":
    case "xlsx":
      return "📊";

    // Presentations
    case "ppt":
    case "pptx":
      return "📽️";

    // Media
    case "mp3":
    case "wav":
    case "flac":
      return "🎵";
    case "mp4":
    case "mkv":
    case "avi":
    case "mov":
      return "🎬";

    // Images
    case "jpg":
    case "jpeg":
    case "png":
    case "gif":
    case "svg":
      return "🖼️";

    // Archives
    case "zip":
    case "rar":
    case "7z":
      return "🗜️";

    default:
      return "📄"; // Default file icon
  }
};