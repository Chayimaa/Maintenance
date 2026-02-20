import { Component } from '@angular/core';
import { AttractionService } from '../Service/attraction.service';
import { CritiqueService } from '../Service/critique.service';
import { TranslationService } from '../Service/translation.service';
import { CommonModule, DatePipe } from '@angular/common';
import { Observable, forkJoin, map, switchMap } from 'rxjs';
import { AttractionInterface } from '../Interface/attraction.interface';
import { CritiqueInterface } from '../Interface/critique.interface';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { CritiqueDialogComponent } from './critique-dialog/critique-dialog.component';

interface AttractionWithCritiques extends AttractionInterface {
  critiques: CritiqueInterface[];
  averageNote: number;
}

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatDialogModule, MatIconModule, DatePipe],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {

  public attractionsWithCritiques: Observable<AttractionWithCritiques[]> = this.attractionService.getAllAttraction().pipe(
    switchMap(attractions => {
      const critiquesObservables = attractions.map(attraction => 
        this.critiqueService.getAllCritique(attraction.attraction_id!).pipe(
          map(critiques => ({
            ...attraction,
            critiques,
            averageNote: this.getAverageNote(critiques)
          }))
        )
      );
      return forkJoin(critiquesObservables);
    })
  );

  constructor(
    public attractionService: AttractionService,
    public critiqueService: CritiqueService,
    public dialog: MatDialog,
    public translationService: TranslationService
  ) {}

  translate(key: string): string {
    return this.translationService.translate(key);
  }

  openCritiqueDialog(attraction: AttractionInterface): void {
    const dialogRef = this.dialog.open(CritiqueDialogComponent, {
      width: '500px',
      data: { attraction }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Recharger les attractions pour mettre à jour les critiques
        this.attractionsWithCritiques = this.attractionService.getAllAttraction().pipe(
          switchMap(attractions => {
            const critiquesObservables = attractions.map(attraction => 
              this.critiqueService.getAllCritique(attraction.attraction_id!).pipe(
                map(critiques => ({
                  ...attraction,
                  critiques,
                  averageNote: this.getAverageNote(critiques)
                }))
              )
            );
            return forkJoin(critiquesObservables);
          })
        );
      }
    });
  }

  getAverageNote(critiques: CritiqueInterface[]): number {
    if (!critiques || critiques.length === 0) return 0;
    const sum = critiques.reduce((acc, c) => acc + c.note, 0);
    return Math.round((sum / critiques.length) * 10) / 10;
  }
}
