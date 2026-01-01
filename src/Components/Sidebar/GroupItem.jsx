const GroupItem = ({ group, isActive, onClick }) => {
  return (
    <div
      className="group-item"
      onClick={onClick}
      style={{
        backgroundColor: isActive ? "#f2f2f2" : "transparent",
      }}
    >
      <div
        className="group-avatar"
        style={{ backgroundColor: group.color }}
      >
        {group.initials}
      </div>
      <span>{group.name}</span>
    </div>
  );
};

export default GroupItem;
