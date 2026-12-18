const FriendListItem = ({ item }) => {
  return (
    <li className="item">
      <span className="status">
        {item.isOnline ? "В мережі" : "Не в мережі"}
      </span>
      <img className="avatar" src={item.avatar} alt="User avatar" width="48" />
      <p className="name">{item.name}</p>
    </li>
  );
};

export default FriendListItem;
