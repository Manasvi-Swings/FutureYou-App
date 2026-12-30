import {
  Cell,
  Label,
  Pie,
  PieChart,
  ResponsiveContainer,
  Sector,
  Tooltip
} from "recharts";
import { DonutTooltip } from "./DonutTooltip.jsx";

export function ActiveDonut({
  data,
  dataKey = "value",
  activeIndex,
  onActiveChange,
  centerLabel,
  centerValue,
  ariaLabel
}) {
  return (
    <div className="chart-wrap chart-wrap--donut" role="img" aria-label={ariaLabel}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            cursor={false}
            content={<DonutTooltip />}
            wrapperStyle={{ outline: "none", zIndex: 20 }}
          />
          <Pie
            data={data}
            dataKey={dataKey}
            nameKey="name"
            innerRadius="58%"
            outerRadius="82%"
            strokeWidth={4}
            stroke="var(--p-panel)"
            onMouseEnter={(_, index) => onActiveChange?.(index)}
            shape={(props) => {
              const { index, outerRadius = 0, ...rest } = props;
              const isActive = index === activeIndex;
              return (
                <Sector
                  {...rest}
                  outerRadius={isActive ? outerRadius + 10 : outerRadius}
                />
              );
            }}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
            <Label
              content={({ viewBox }) => {
                if (!viewBox || !("cx" in viewBox)) return null;
                const { cx, cy } = viewBox;
                return (
                  <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle">
                    <tspan
                      x={cx}
                      y={(cy || 0) - 8}
                      className="donut-center-value"
                    >
                      {centerValue}
                    </tspan>
                    <tspan
                      x={cx}
                      y={(cy || 0) + 14}
                      className="donut-center-label"
                    >
                      {centerLabel}
                    </tspan>
                  </text>
                );
              }}
            />
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
