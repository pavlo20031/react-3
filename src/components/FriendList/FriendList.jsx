import FriendListItem from "../FriendListItem/FriendListItem";

const FriendList = ({ friends }) => {
  return (
    <ul className="friend-list">
      {friends.map((item) => {
        return <FriendListItem key={item.id} item={item} />;
      })}
    </ul>
  );
};

export default FriendList;
