import { TitleCasePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, max, min, minLength, required } from '@angular/forms/signals';
import { difficultyLevels, TrailCreate } from './types';
import { Router, RouterLink } from '@angular/router';
import { trailsStore } from './services/trails-store';

@Component({
  selector: 'app-trails-add',
  imports: [FormRoot, FormField, TitleCasePipe, RouterLink],
  templateUrl: './add-trail.html',
  styles: ``,
})
export class AddTrail {
  store = inject(trailsStore);
  router = inject(Router);
  levels = difficultyLevels;
  // create a signal that holds the default values
  // for your form.
  model = signal<TrailCreate>({
    name: '',
    miles: NaN,
    difficulty: 'easy',
  });

  form = form(
    this.model,
    (schema) => {
      required(schema.name, { message: 'We need the name of the trail!' });
      minLength(schema.name, 2, { message: 'Not long enough - need a longer name' });
      required(schema.miles, { message: 'Tell us how long the trail is' });
      min(schema.miles, 0.1, { message: 'barely a trail' });
      max(schema.miles, 900, { message: "Don't be silly." });
      required(schema.difficulty, { message: 'You need to assign a difficulty' });
    },
    {
      submission: {
        action: async () => {
          console.log(this.model());
          // add the method to the store.
          await this.store.addTrail(this.model());
          this.router.navigateByUrl('');
        },
      },
    },
  );
}
