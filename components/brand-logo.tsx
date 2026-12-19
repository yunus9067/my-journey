import { NotebookPen } from "lucide-react";
import { APP_NAME } from "@/config/constants";

export function BrandLogo() {
  return (
    <div className="brand-logo">
      <span className="brand-mark" aria-hidden="true"><NotebookPen size={25} strokeWidth={1.8} /></span>
      <span>{APP_NAME}</span>
    </div>
  );
}
