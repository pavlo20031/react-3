const StatisticsItem = ({item}) => {
    return (
      <li key={item.id} className="item">
        <span className="label">{item.label} </span>
        <span className="percentage">{item.percentage}%</span>
      </li>
    );
}
export default StatisticsItem;