import GroupItem from "./GroupItem";

const GroupList = ({
  groups,
  activeGroupId,
  setActiveGroupId,
}) => {
  return (
    <div className="group-list">
      {groups.map((group) => (
        <GroupItem
          key={group.id}
          group={group}
          isActive={activeGroupId === group.id}
          onClick={() => setActiveGroupId(group.id)}
        />
      ))}
    </div>
  );
};

export default GroupList;
