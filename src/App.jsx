import "./index.css";
import { useState, useEffect } from "react";
import Sidebar from "./Components/Sidebar/Sidebar";
import NotesPanel from "./Components/Notes/NotesPanel";
import { saveGroups, loadGroups } from "./utils/storage";

function App() {
  const [groups, setGroups] = useState(() => loadGroups());
  const [activeGroupId, setActiveGroupId] = useState(null);

  const activeGroup = groups.find(
    (group) => group.id === activeGroupId
  );

  useEffect(() => {
    saveGroups(groups);
  }, [groups]);

  const addNote = (groupId, text) => {
    setGroups((prev) =>
      prev.map((group) =>
        group.id === groupId
          ? {
              ...group,
              notes: [
                ...group.notes,
                {
                  id: Date.now(),
                  text,
                  createdAt: new Date().toLocaleString(),
                  updatedAt: new Date().toLocaleString(),
                },
              ],
            }
          : group
      )
    );
  };

  return (
    <div className={`app ${activeGroupId ?"mobile-notes-open" : ""}`}>
      <Sidebar
        groups={groups}
        activeGroupId={activeGroupId}
        setActiveGroupId={setActiveGroupId}
        setGroups={setGroups}
      />
      <NotesPanel
        activeGroup={activeGroup}
        addNote={addNote}
        setActiveGroupId={setActiveGroupId}
      />
    </div>
  );
}

export default App;
