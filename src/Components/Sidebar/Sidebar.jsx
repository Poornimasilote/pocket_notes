import { useState } from "react";
import GroupList from "./GroupList";
import CreateGroupModal from "../Model/createGroupModal";

const Sidebar = ({
  groups,
  activeGroupId,
  setActiveGroupId,
  setGroups,
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Pocket Notes</h2>

      <GroupList
        groups={groups}
        activeGroupId={activeGroupId}
        setActiveGroupId={setActiveGroupId}
      />

      <button
        className="add-btn"
        onClick={() => setShowModal(true)}
      >
        +
      </button>

      {showModal && (
        <CreateGroupModal
          onClose={() => setShowModal(false)}
          existingGroups={groups}
          onCreate={(newGroup) => {
            setGroups((prev) => [...prev, newGroup]);
            setActiveGroupId(newGroup.id);
          }}
        />
      )}
    </aside>
  );
};

export default Sidebar;
