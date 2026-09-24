import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IndirectCostsService } from './indirect-costs.service';
import { CommonModule, DatePipe } from '@angular/common';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatAutocompleteModule } from '@angular/material/autocomplete'; // <--- 1. IMPORTAR AUTCOMPLETE
import { Observable, map, startWith } from 'rxjs';

@Component({
  selector: 'app-indirect-costs-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSnackBarModule,
    MatSelectModule,
    MatDialogModule,
    MatAutocompleteModule // <--- 2. AÑADIR A IMPORTS
  ],
  templateUrl: './indirect-costs-form.component.html',
  providers: [DatePipe]
})
export class IndirectCostsFormComponent implements OnInit {
  form!: FormGroup;
  etiquetasList: any[] = [];
  filteredEtiquetas!: Observable<any[]>; // <--- 3. VARIABLE PARA LA LISTA FILTRADA
  isSaving = false;

  constructor(
    private fb: FormBuilder,
    private service: IndirectCostsService,
    private datePipe: DatePipe,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<IndirectCostsFormComponent>
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      etiqueta: [null, Validators.required],
      fecha: [null, Validators.required],
      costo: [null, [Validators.required, Validators.min(0.01)]]
    });

    this.cargarEtiquetas();
  }

  cargarEtiquetas(): void {
    this.service.getLabels().subscribe({
      next: (data) => {
        this.etiquetasList = data;
        
        // 4. CONFIGURAR EL FILTRO AUTOMÁTICO CUANDO EL USUARIO ESCRIBE
        this.filteredEtiquetas = this.form.get('etiqueta')!.valueChanges.pipe(
          startWith(''),
          map(value => typeof value === 'string' ? value : value?.codigo || ''),
          map(name => name ? this._filterEtiquetas(name) : this.etiquetasList.slice())
        );
      },
      error: () => console.error('Error al cargar etiquetas')
    });
  }

  private _filterEtiquetas(name: string): any[] {
    const filterValue = name.toLowerCase();
    return this.etiquetasList.filter(option => 
      option.codigo.toLowerCase().includes(filterValue) || 
      (option.nombre && option.nombre.toLowerCase().includes(filterValue))
    );
  }

  // Muestra el texto correcto en el input cuando se selecciona una opción
  displayFn(etiqueta: any): string {
    return etiqueta ? etiqueta : '';
  }

  guardar(): void {
    if (this.form.invalid) return;

    this.isSaving = true;
    const formData = this.form.value;

    const payload = {
      etiqueta: formData.etiqueta,
      fecha: this.datePipe.transform(formData.fecha, 'yyyy-MM-dd'),
      costos: Number(formData.costo),
      fechatext:  this.datePipe.transform(formData.fecha, 'yyyy-MM-dd'), // this.datePipe.transform(formData.fechaPeriodo, 'MMMM yyyy')
    };

    this.service.create(payload).subscribe({
      next: () => {
        this.snackBar.open('Costo guardado exitosamente', 'Cerrar', { duration: 3000 });
        this.dialogRef.close(true);
      },
      error: () => this.isSaving = false
    });
  }
}