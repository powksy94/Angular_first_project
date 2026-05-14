import { Component } from '@angular/core';
import { WeatherCardComponent } from './components/weather-card/weather-card';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WeatherCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
