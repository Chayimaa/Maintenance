import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CritiqueService } from '../Service/critique.service';
import { CritiqueInterface } from '../Interface/critique.interface';

@Component({
  selector: 'app-critique-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './critique-dialog.component.html',
  styleUrl: './critique-dialog.component.scss'
})
export class CritiqueDialogComponent {
  critiqueForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private critiqueService: CritiqueService,
    public dialogRef: MatDialogRef<CritiqueDialogComponent>
  ) {
    this.critiqueForm = this.fb.group({
      texte: ['', Validators.required],
      note: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      nom: [''],
      prenom: ['']
    });
  }

  onSubmit(): void {
    if (this.critiqueForm.valid) {
      const formValue = this.critiqueForm.value;
      const critique: CritiqueInterface = {
        texte: formValue.texte,
        note: formValue.note,
        nom: formValue.nom || null,
        prenom: formValue.prenom || null
      };

      this.critiqueService.postCritique(critique).subscribe({
        next: () => {
          this.dialogRef.close(true);
        },
        error: (error) => {
          console.error('Erreur:', error);
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}
