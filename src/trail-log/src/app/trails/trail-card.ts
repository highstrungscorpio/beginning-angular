import { TitleCasePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Trail } from './types';

@Component({
  selector: 'app-trails-trail-card',
  imports: [TitleCasePipe],
  templateUrl: './trail-card.html',
  styleUrl: `./trail-card.css`,
  host: {
    '[class.ring-4]': 'trail().favorite',
    '[class.ring-success]': 'trail().favorite',
  },
})
export class TrailCard {
  readonly trail = input.required<Trail>();

  protected toggleFavorite() {
    //this.favorite.set(!this.favorite());
  }
}
