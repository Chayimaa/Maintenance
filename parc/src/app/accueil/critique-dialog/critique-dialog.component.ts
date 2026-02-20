import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CritiqueService } from '../../Service/critique.service';
import { TranslationService } from '../../Service/translation.service';
import { AttractionInterface } from '../../Interface/attraction.interface';

@Component({
  selector: 'app-critique-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatSnackBarModule,
    ReactiveFormsModule
  ],
  templateUrl: './critique-dialog.component.html',
  styleUrl: './critique-dialog.component.scss'
})
export class CritiqueDialogComponent {
  critiqueForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<CritiqueDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { attraction: AttractionInterface },
    private formBuilder: FormBuilder,
    private critiqueService: CritiqueService,
    private snackBar: MatSnackBar,
    public translationService: TranslationService
  ) {
    this.critiqueForm = this.formBuilder.group({
      texte: ['', [Validators.required, Validators.minLength(10)]],
      note: [3, [Validators.required, Validators.min(1), Validators.max(5)]],
      nom: [''],
      prenom: ['']
    });
  }

  onSubmit(): void {
    if (this.critiqueForm.valid) {
      const critiqueData = {
        ...this.critiqueForm.value,
        attraction_id: this.data.attraction.attraction_id
      };
      
      this.critiqueService.postCritique(critiqueData).subscribe({
        next: (result) => {
          this.snackBar.open(result.message || this.translationService.translate('critique.success'), this.translationService.translate('common.close'), {
            duration: 3000
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          this.snackBar.open(this.translationService.translate('critique.error'), this.translationService.translate('common.close'), {
            duration: 3000
          });
        }
      });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  translate(key: string): string {
    return this.translationService.translate(key);
  }
}
