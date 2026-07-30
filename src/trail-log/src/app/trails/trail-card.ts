import { TitleCasePipe } from '@angular/common';
import { Component, input, inject } from '@angular/core';
import { TrailModel } from './types';
import { trailsStore } from './services/trails-store';
import { MilesToFeetPipe } from './pipes/miles-feet';

@Component({
  selector: 'app-trails-trail-card',
  imports: [TitleCasePipe, MilesToFeetPipe],
  templateUrl: './trail-card.html',
  styleUrl: `./trail-card.css`,
  host: {
    '[class.ring-4]': 'trail().favorite',
    '[class.ring-success]': 'trail().favorite',
  },
})
export class TrailCard {
  readonly trail = input.required<TrailModel>();
  readonly store = inject(trailsStore);

  protected toggleFavorite() {
    this.store.toggleFavorite(this.trail().id);
  }
}
