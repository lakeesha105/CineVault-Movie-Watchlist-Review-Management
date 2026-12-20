import { Compass } from "lucide-react";
import EmptyState from "../components/common/EmptyState";
import useDocumentTitle from "../hooks/useDocumentTitle";

export default function NotFound() {
  useDocumentTitle("Page Not Found");
  return <EmptyState icon={Compass} title="Page not found" text="The page you're looking for doesn't exist." actionLabel="Back to Dashboard" to="/" />;
}
