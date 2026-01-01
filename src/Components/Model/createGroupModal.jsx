import { useState, useRef, useEffect } from "react";

const COLORS = [
  "#B38BFA",
  "#FF79F2",
  "#43E6FC",
  "#F19576",
  "#0047FF",
  "#6691FF",
];

const CreateGroupModal = ({
  onClose,
  existingGroups,
  onCreate,
}) => {
  const [groupName, setGroupName] = useState("");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [error, setError] = useState("");

  const modalRef = useRef(null);

  // Close modal on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target)
      ) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
  }, [onClose]);

  const handleCreate = () => {
    const trimmedName = groupName.trim();

    // Validation: min length
    if (trimmedName.length < 2) {
      setError("Group name must be at least 2 characters");
      return;
    }

    // Validation: duplicate name (case-insensitive)
    const isDuplicate = existingGroups.some(
      (group) =>
        group.name.toLowerCase() ===
        trimmedName.toLowerCase()
    );

    if (isDuplicate) {
      setError("Group name already exists");
      return;
    }

    // Generate initials
    const initials = trimmedName
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    onCreate({
      id: Date.now(),
      name: trimmedName,
      initials,
      color: selectedColor,
      notes: [],
    });

    setError("");
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal" ref={modalRef}>
        <h3>Create New Group</h3>

        <div className="modal-field">
          <label>Group Name</label>
          <input
            type="text"
            placeholder="Enter group name"
            value={groupName}
            onChange={(e) => {
              setGroupName(e.target.value);
              setError(""); 
            }}
          />
          {error && (
            <p className="error-text">{error}</p>
          )}
        </div>

        <div className="modal-field">
          <label>Choose Colour</label>
          <div className="color-options">
            {COLORS.map((color) => (
              <span
                key={color}
                className={`color-circle ${
                  selectedColor === color ? "active" : ""
                }`}
                style={{ backgroundColor: color }}
                onClick={() => setSelectedColor(color)}
              />
            ))}
          </div>
        </div>

        <button
          className="create-btn"
          onClick={handleCreate}
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default CreateGroupModal;
