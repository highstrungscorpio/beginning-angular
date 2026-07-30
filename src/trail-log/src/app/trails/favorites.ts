import { Service, signal, effect } from '@angular/core';

@Service()
export class Favorites {
  private _favorites = signal<string[]>([]);
  public favorites = this._favorites.asReadonly();

  constructor() {
    const storedFavorites = localStorage.getItem('favorites');
    if (storedFavorites) {
      this._favorites.set(JSON.parse(storedFavorites));
    }

    effect(() => {
      const favs = this._favorites();
      localStorage.setItem('favorites', JSON.stringify(favs));
    });
  }

  public toggleFavorite(trailId: string): void {
    const currentFavorites = this._favorites();

    const currentFavoritesSet = new Set(currentFavorites);
    if (currentFavoritesSet.has(trailId)) {
      currentFavoritesSet.delete(trailId);
    } else {
      currentFavoritesSet.add(trailId);
    }
    this._favorites.set(Array.from(currentFavoritesSet));
  }
}
