import { usePlayground } from "../../context/playground";
import "./styles.css";

export default function Toast() {
  const { toast } = usePlayground();
  return (
    <div className={`toast${toast.visible ? " on" : ""}`} role="status">
      {toast.text}
    </div>
  );
}
