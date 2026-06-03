function StatCard({
label,
value,
icon,
iconBg = "#dbeafe",
iconColor = "#2563eb",
interactive = true,
}) {
const isLocationCard = label === "Top Location";
const isRevenueCard =
label === "Total Revenue" ||
label === "Today's Revenue";

return (
<div
className={`ps-stat-card${
        interactive ? " ps-stat-card--interactive" : ""
      }`}
> <div
     className="d-flex justify-content-between align-items-center gap-3 w-100"
   >
<div
style={{
flex: 1,
minWidth: 0,
}}
> <div className="ps-stat-card__label">
{label} </div>


      <p
        className="ps-stat-card__value"
        style={{
          fontSize: isLocationCard
            ? "1.5rem"
            : isRevenueCard
            ? "2rem"
            : "2.4rem",

          whiteSpace: isLocationCard
            ? "normal"
            : "nowrap",

          overflow: "hidden",
          textOverflow: "ellipsis",
          marginBottom: 0,
          lineHeight: 1.15,
        }}
      >
        {value}
      </p>
    </div>

    {icon && (
      <div
        className="ps-stat-card__icon"
        style={{
          background: iconBg,
          color: iconColor,
          width: "56px",
          height: "56px",
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          fontSize: "22px",
        }}
      >
        {icon}
      </div>
    )}
  </div>
</div>

);
}

export default StatCard;
