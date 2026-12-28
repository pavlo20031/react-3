import StatisticsItem from "../StatisticsItem/StatisticsItem";
import {statlist} from "./StatisticsList.module.css";
const StatisticsList = ({ stats }) => {
  return (
    <ul className={statlist}>
      {stats.map((item, index) => {
        return <StatisticsItem key={item.id} item={item} index={index} />;
      })}
    </ul>
  );
};
export default StatisticsList;