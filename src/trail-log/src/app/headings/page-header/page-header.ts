import { Component, signal } from '@angular/core';
import { TreeIcon } from '../../widgets/icons/tree-icon';
import { ExternalLink } from '../../widgets/icons/external-link';

@Component({
  selector: 'app-page-header',
  imports: [TreeIcon, ExternalLink],
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
})
export class PageHeader {
  protected readonly links = signal([
    {
      href: 'https://angular.dev',
      linkText: 'Angular Docs',
    },
    {
      href: 'https://class.hypertheory-labs.com',
      linkText: 'Hypertheory Labs',
    },
  ]);
}
