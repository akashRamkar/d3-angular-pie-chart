import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pie } from './pie/pie';
import { PieChartData, PieChartSettings } from './interfaces/chart-interfaces';

@Component({
  selector: 'app-root',
  imports: [Pie],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('charts');
  public pieChartData: PieChartData = {
    lables: ['act-1', 'act-2', 'act-3', 'act-4', 'act-5'],
    data: [
      {
        color: '#66d9ff',
        tooltipText: 'abc- 1',
        value: 20,
        label: 'act-1',
      },
      {
        color: '#2eb82e',
        tooltipText: 'value- 2',
        value: 43,
        label: 'act-2',
      },
      {
        color: '#cce757ff',
        tooltipText: 'value- 3',
        value: 12,
        label: 'act-3',
      },
      {
        color: '#e925c5ff',
        tooltipText: 'value- 4',
        value: 55,
        label: 'act-4',
      },
      {
        color: '#4747d1',
        tooltipText: 'value- 5',
        value: 15,
        label: 'act-5',
      },
    ],
  };
  public pieChartSettings: PieChartSettings = {
    width: 25,
    height: 25,
  };
}
