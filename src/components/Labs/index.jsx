import AutomationLab from "./AutomationLab";
import ApiStation from "./ApiStation";
import DatabaseLab from "./DatabaseLab";
import "./styles.css";

export default function Labs() {
  return (
    <div className="rooms">
      {/* The rooms are sticky, so the link target sits outside them. */}
      <span id="automation" className="rooms-top" />
      <AutomationLab />
      <ApiStation />
      <DatabaseLab />
    </div>
  );
}
