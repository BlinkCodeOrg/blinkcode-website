import { FileCode2, FileJson2, FileText, FolderOpen, Image } from 'lucide-react';

const icons = {
  code: FileCode2,
  image: Image,
  json: FileJson2,
  text: FileText,
};

interface TreeFile {
  kind: keyof typeof icons;
  name: string;
  note: string;
}

export default function DocsFileTree({ folder, files }: { folder: string; files: TreeFile[] }) {
  return (
    <div className="docs-file-tree">
      <div className="docs-file-root"><FolderOpen size={15} /> {folder}</div>
      {files.map((file, index) => {
        const Icon = icons[file.kind];
        return (
          <div className="docs-file-row" key={file.name}>
            <span className="docs-tree-branch">{index === files.length - 1 ? '└─' : '├─'}</span>
            <Icon size={14} />
            <strong>{file.name}</strong>
            <small>{file.note}</small>
          </div>
        );
      })}
    </div>
  );
}
