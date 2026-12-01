import { type JSX, ObservableMaybe } from "woby";
import type { bb, Chart, ChartOptions } from "billboard.js";
export { ChartOptions as IChartOptions };
export interface IProp extends Pick<JSX.VoidHTMLAttributes<HTMLDivElement>, "class" | "style"> {
    bb: typeof bb;
    options: ObservableMaybe<ChartOptions>;
    chartRef: JSX.Ref;
}
export interface IChart {
    instance: Chart;
}
export declare const BBChart: (props: IProp) => JSX.Child;
//# sourceMappingURL=BBChart.d.ts.map