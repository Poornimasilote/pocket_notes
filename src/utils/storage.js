const GROUPS_KEY = "pocket_notes_groups";

export const saveGroups = (groups) => {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
};

export const loadGroups = () => {
  const data = localStorage.getItem(GROUPS_KEY);
  return data ? JSON.parse(data) : [];
};
