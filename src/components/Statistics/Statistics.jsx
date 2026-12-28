import StatisticsList from "../StatisticsList/StatisticsList";
import style from "./Statistics.module.css"
const Statistics = ({ stats }, title = "Upload stats") => {
  return (
    <section className={style.statistics}>
      <h2 className={style.title}>{title.toUpperCase()}</h2>
          <StatisticsList stats={stats} />
    </section>
  );
};
export default Statistics;
