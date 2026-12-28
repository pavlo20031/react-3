import FriendListItem from "../FriendListItem/FriendListItem";
import style from "./FriendList.module.css"
const FriendList = ({ friends }) => {
  return (
    <ul className={style.friendlist}>
      {friends.map((item) => {
        return <FriendListItem key={item.id} item={item} />;
      })}
    </ul>
  );
};

export default FriendList;
