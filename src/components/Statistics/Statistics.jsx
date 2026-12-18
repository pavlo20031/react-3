import StatisticsList from "../StatisticsList/StatisticsList"
const Statistics = ({ stats }, title = "Upload stats") => {
  return (
    <section className="statistics">
      <h2 className="title">{title}</h2>
          <StatisticsList stats={stats} />
    </section>
  );
};
export default Statistics;
