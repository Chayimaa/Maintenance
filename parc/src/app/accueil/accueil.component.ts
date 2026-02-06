import { Component } from '@angular/core';
import { AttractionService } from '../Service/attraction.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { AttractionInterface } from '../Interface/attraction.interface';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { CritiqueDialogComponent } from '../critique-dialog/critique-dialog.component';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {

  constructor(
    public attractionService: AttractionService,
    private dialog: MatDialog
  ) {}
  
  public attractions: Observable<AttractionInterface[]> = this.attractionService.getAllAttraction()

  openCritiqueDialog(): void {
    this.dialog.open(CritiqueDialogComponent, {
      width: '500px'
    });
  }
}
