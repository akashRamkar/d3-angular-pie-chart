import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit,
  Input,
  signal,
  computed,
  inject,
  AfterViewInit,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  PieChartData,
  PieChartDatum,
  PieChartSettings,
} from '../interfaces/chart-interfaces';
import * as d3 from 'd3';
import { Arc, PieArcDatum } from 'd3-shape';
import { PieChartProcess } from '../pie-chart-process';

@Component({
  selector: 'app-pie',
  imports: [CommonModule],
  templateUrl: './pie.html',
  styleUrl: './pie.scss',
})
export class Pie implements OnInit, AfterViewInit, OnChanges {
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['data']) {
      this._createPieSVG();
    }
  }
  ngAfterViewInit(): void {
    // throw new Error('Method not implemented.');
    // this._createPieSVG();
  }
  private _pieChartService = inject(PieChartProcess);
  ngOnInit(): void {
    console.log('pie chart initialized!');
    // this._createPieSVG();
  }
  public dataVal = signal<PieChartData | undefined>(undefined);
  // public svg = d3.select<SVGSVGElement, unknown>('svg');
  public settingsVal = signal<PieChartSettings>({
    width: 40,
    height: 40,
  });

  ////------------
  public width = computed(() => `${this.settingsVal()?.width}`);
  public height = computed(() => `${this.settingsVal()?.height}`);
  @Input() set data(chartData: PieChartData) {
    this.dataVal.set(chartData);
    //pie chart formation
    // this.getPieChart();
  }
  @Input() set settings(chartSettings: PieChartSettings) {
    this.settingsVal.set(chartSettings);
  }
  private _createPieSVG() {
    // this._pieChartService.removePieChart();
    this._pieChartService.getPieChart(
      Number(390),
      Number(390),
      // Number(this.width()) - 10,
      // Number(this.height()) - 10,
      this.dataVal()!
    );
  }

  private getPieChart() {
    const width = Number(this.width);
    const height = Number(this.height);
    const data_: PieChartDatum[] = this.dataVal()?.data!;
    const colors_: string[] = data_.map((d) => d.color!);
    const svg_ = d3.select<SVGSVGElement, unknown>('svg');
    const radius_ = Math.min(width, height) / 2;

    const g_ = svg_
      .append('g')
      .attr(`transform`, `translate(${width},${height})`);

    const pie_ = d3.pie<PieChartDatum>().value((d) => d.value);
    const pieArc_: Arc<unknown, PieArcDatum<PieChartDatum>> = d3
      .arc<PieArcDatum<PieChartDatum>>()
      .innerRadius(0)
      .outerRadius(radius_);

    // Label Arc generator (to position labels slightly outside)
    const labelArc = d3
      .arc<PieArcDatum<PieChartDatum>>()
      .innerRadius(radius_ + 20) // push labels outwards
      .outerRadius(radius_ + 20);
    // Draw labels
    svg_
      .selectAll('text.label')
      .data(pie_(data_))
      .enter()
      .append('text')
      .attr('class', 'label')
      .attr('transform', (d) => `translate(${labelArc.centroid(d)})`)
      .attr('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('font-weight', '600')
      .text((d) => {
        const percentage = (
          (d.data.value / d3.sum(data_, (d) => d.value)) *
          100
        ).toFixed(1);
        return `${percentage}% (${d.data.value})`;
      });

    const pieChartArcs_ = g_
      .selectAll<SVGGElement, PieArcDatum<PieChartDatum>>('g.arc')
      .data(pie_(data_))
      .enter()
      .append('g')
      .attr('class', 'arc');
    const piePath_ = pieChartArcs_.append('path');
    piePath_
      .attr('fill', (d, i) => {
        return colors_[i];
      })
      .attr('d', pieArc_);
  }
}
