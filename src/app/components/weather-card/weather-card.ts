import { Component } from '@angular/core';
import { WeatherService } from '../../services/weather';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './weather-card.html',
  styleUrl: './weather-card.css'
})
export class WeatherCardComponent {
  city = '';
  weather: any = null;
  error = '';

  constructor(private weatherService: WeatherService) {}

  search() {
    this.error = '';
    this.weatherService.getWeather(this.city).subscribe({
      next: (data) => this.weather = data,
      error: () => this.error = 'Ville introuvable.'
    });
  }
}
