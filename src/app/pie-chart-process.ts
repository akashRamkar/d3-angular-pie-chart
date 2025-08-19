import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

import * as d3 from 'd3';
import { Arc, PieArcDatum } from 'd3-shape';
import { PieChartData, PieChartDatum } from './interfaces/chart-interfaces';

@Injectable({
  providedIn: 'root',
})
export class PieChartProcess {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}
  public selectSvg(svgref: string) {
    const svgRef = d3.select(svgref);
    svgRef.attr('width');
    svgRef.attr('height');
    return svgRef;
  }
  public getPieChart(
    width: number,
    height: number,
    pieChartData: PieChartData
  ) {
    if (!isPlatformBrowser(this.platformId)) {
      return; // Skip D3 when running on the server
    }

    const data_: PieChartDatum[] = pieChartData.data;
    const colors_: string[] = data_.map((d) => d.color!);
    const margin = 150;
    const svg_ = d3
      .select<SVGSVGElement, unknown>('#pieChart')
      .attr('width', width + margin * 2)
      .attr('height', height + margin * 2);
    const radius_ = Math.min(width, height) / 2;

    //stair case effect

    const g_ = svg_
      .append('g')
      .attr(
        `transform`,
        `translate(${(width + margin * 2) / 2},${(height + margin * 2) / 2})`
      );
    //by default d3.pie sort in ascending
    // if data ordering required same as input pass .sort(null)
    // (a,b)=>(b-a) sorts in descending order
    const pie_ = d3
      .pie<PieChartDatum>()
      .sort((a, b) => b.value - a.value)
      .value((d) => d.value);

    const pieArc_: Arc<unknown, PieArcDatum<PieChartDatum>> = d3
      .arc<PieArcDatum<PieChartDatum>>()
      .innerRadius(0)
      .outerRadius(radius_);

    // Arc generator for label positions (slightly above outer radius)
    const labelArc = d3
      .arc<any>()
      .innerRadius(radius_ + 20) // move labels outwards
      .outerRadius(radius_ + 20);

    const pieChartArcs_ = g_
      .selectAll<SVGGElement, PieArcDatum<PieChartDatum>>('g.arc')
      .data(pie_(data_))
      .enter()
      .append('g')
      .attr('class', 'arc');

    const piePath_ = pieChartArcs_.append('path');
    const pieText_ = pieChartArcs_.append('text');
    piePath_
      .attr('fill', (d, i) => colors_[i])
      .attr('d', pieArc_)
      // .attr('stroke', '#A8EADB') //arcs border stroke color
      .attr('stroke-width', '2px')
      .attr('d', pieArc_); //arcs border width;

    //adding text
    pieText_
      .text((d) => '' + d.data.label)
      .attr('text-anchor', 'middle')
      .style('text-anchor', (d) => {
        const midAngle = (d.startAngle + d.endAngle) / 2;
        return midAngle < Math.PI ? 'start' : 'end'; // left vs right side
      })
      .attr('alignment-baseline', 'middle')
      .style('font-size', '18px')
      .attr('transform', (d) => {
        const [x, y] = pieArc_.centroid(d);
        const offset = 2.3; // move text further out (1 = center, >1 = outward)
        return `translate(${x * offset}, ${y * offset})`;
      });

    // adding tooltip on mouse enter and exit events
    if (true) {
      const pieTooltip_ = this.getTooltip();
      pieChartArcs_
        .on('mouseover', (event, d) => {
          pieTooltip_.transition().duration(200).style('opacity', 1);
          pieTooltip_
            .html(`<strong>${d.data.tooltipText}</strong>: ${d.data.value}`) //html format to showcase tooltip text
            .style('left', event.pageX + 10 + 'px')
            .style('top', event.pageY - 20 + 'px');
        })
        .on('mousemove', (event) => {
          pieTooltip_
            .style('left', event.pageX + 10 + 'px')
            .style('top', event.pageY - 20 + 'px');
        })
        .on('mouseout', () =>
          pieTooltip_.transition().duration(200).style('opacity', 0)
        );
    }
    // const pieTooltip_ = this.getTooltip();
    // pieChartArcs_
    //   .append('path')
    //   .attr('d', pieArc_)
    //   .attr('fill', (d, i) => colors_[i]) //restoring the existing colors
    //   .on('mouseover', (event, d) => {
    //     pieTooltip_.transition().duration(200).style('opacity', 1);
    //     pieTooltip_
    //       .html(`<strong>${d.data.tooltipText}</strong>: ${d.data.value}`) //html format to showcase tooltip text
    //       .style('left', event.pageX + 10 + 'px')
    //       .style('top', event.pageY - 20 + 'px');
    //   })
    //   .on('mousemove', (event) => {
    //     pieTooltip_
    //       .style('left', event.pageX + 10 + 'px')
    //       .style('top', event.pageY - 20 + 'px');
    //   })
    //   .on('mouseout', () =>
    //     pieTooltip_.transition().duration(200).style('opacity', 0)
    //   );
  }
  public getTooltip() {
    const tooltip = d3
      .select('body')
      .append('div')
      .style('position', 'absolute')
      .style('background', '#333')
      .style('color', '#ffff00') //tooltip text color
      .style('padding', '6px 10px')
      .style('border-radius', '8px')
      .style('font-size', '12px')
      .style('pointer-events', 'none')
      .style('opacity', 0);

    return tooltip;
  }
  public removePieChart() {
    d3.select('#pieChart').selectAll('*').remove();
  }
}
