import { Component } from '@angular/core';
import { PageHeader } from './headings/page-header/page-header';

@Component({
  selector: 'app-root',
  imports: [PageHeader],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
