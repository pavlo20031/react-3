import StatisticsItem from "../StatisticsItem/StatisticsItem";
const StatisticsList = ({ stats }) => {
  return (
    <ul className="stat-list">
      {stats.map((item) => {
        return <StatisticsItem key={item.id} item={item} />;
      })}
    </ul>
  );
};
export default StatisticsList;