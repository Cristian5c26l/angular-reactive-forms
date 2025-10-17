import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-dynamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dynamic-page.component.html'
})

export class DynamicPageComponent{
  private fb = inject(FormBuilder);// fb = FormBuilder
  formUtils = FormUtils;

  myForm: FormGroup = this.fb.group({// Que myForm sea tipado explicitamente con FormGroup, ayuda a que el inellisense sepa que propiedades tiene myForm
    name: ['', [Validators.required, Validators.minLength(3)]],
    favoriteGames: this.fb.array([
      ['Metal Gear', Validators.required],
      ['Death Stranding', Validators.required],
    ], Validators.minLength(2))// campo favoriteGames es un arreglo de valores o multiples valores que tendra ese campo. En este caso, minimo debe ser un array de 3 valores

  });

  newFavoriteControl = new FormControl('', Validators.required);// a = this.fb.control([]);

  get favoriteGames() {
    // return this.myForm.get('favoriteGames')// obtener el control favoriteGames
    return this.myForm.get('favoriteGames') as FormArray;// Tratar de entender esta parte.
  }

  onAddToFavorites() {

    if (this.newFavoriteControl.invalid) {
      return;
    }

    const newGame = this.newFavoriteControl.value;

    this.favoriteGames.push(this.fb.control(newGame, Validators.required));

    this.newFavoriteControl.reset();
  }

  onDeleteFavorite(index: number) {
    this.favoriteGames.removeAt(index);
  }

  onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
    }
  }

}
