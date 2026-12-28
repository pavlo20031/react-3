import style from "./StatisticsItem.module.css";
const StatisticsItem = ({ item, index }) => {
    const colors = ["blue", "purple", "red", "green"];
  return (
    <li style={{backgroundColor: colors[index]}} className={style.item}>
      <span className={style.label}>{item.label} </span>
      <span className={style.percentage}>{item.percentage}%</span>
    </li>
  );
};
export default StatisticsItem;
