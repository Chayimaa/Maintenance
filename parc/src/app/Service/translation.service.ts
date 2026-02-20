import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private currentLanguage = new BehaviorSubject<string>('fr');
  private translations: any = {};
  private translationsLoaded = false;

  constructor(private http: HttpClient) {
    this.loadTranslations('fr');
  }

  private loadTranslations(lang: string): void {
    this.http.get(`assets/i18n/${lang}.json`).subscribe(
      (data: any) => {
        this.translations = data;
        this.currentLanguage.next(lang);
        this.translationsLoaded = true;
      },
      (error) => {
        console.error('Error loading translations:', error);
        // Fallback to French if English fails
        if (lang !== 'fr') {
          this.loadTranslations('fr');
        }
      }
    );
  }

  setLanguage(lang: string): void {
    if (lang !== this.currentLanguage.value) {
      this.loadTranslations(lang);
    }
  }

  getCurrentLanguage(): string {
    return this.currentLanguage.value;
  }

  translate(key: string): string {
    const keys = key.split('.');
    let value = this.translations;
    
    for (const k of keys) {
      if (value && typeof value === 'object') {
        value = value[k];
      } else {
        return key; // Return key if translation not found
      }
    }
    
    return value || key;
  }

  getTranslation(key: string): Observable<string> {
    return this.currentLanguage.pipe(
      map(() => this.translate(key))
    );
  }

  isLoaded(): boolean {
    return this.translationsLoaded;
  }
}
