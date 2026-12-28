import style from "./FriendListItem.module.css";
const FriendListItem = ({ item }) => {
  return (
    <li className={style.item}>
      <span className={`${style.status} ${item.isOnline ? style.online : style.offline}`}></span>
      <img className={style.avatar} src={item.avatar} alt="User avatar" />
      <p className={style.name}>{item.name}</p>
    </li>
  );
};

export default FriendListItem;
