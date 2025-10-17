import { JsonPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';

@Component({
  selector: 'app-basic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './basic-page.component.html'
})

export class BasicPageComponent{

  private fb = inject(FormBuilder);
  formUtils = FormUtils;

  myForm: FormGroup = this.fb.group({// myForm es generico porque es de tipo FormGroup, que requiere que cada uno de sus campos ahora se accceda mediante propiedad computada (es decir, usando ["nombreCampo"], como controls["price"])
    name: ['', [Validators.required, Validators.minLength(3)]],// [valorDelCampoOInput, [/** Validadores sincronos */], [/** Validadores asincronos */]]
    price: [0, [Validators.required, Validators.min(10)]],
    inStorage: [0, [Validators.required, Validators.min(0)]],
  })

  // myForm = new FormGroup({
  //   name: new FormControl('', [], []),
  //   price: new FormControl(0),
  //   inStorage: new FormControl(0),
  // });

  // isInvalidField(fieldName: string): boolean | null {
  //   return (this.myForm.controls[fieldName].errors && this.myForm.controls[fieldName].touched);// devuelve true si hay errores
  // }

  // getFieldError(fieldName: string): string | null {
  //   if (!this.myForm.controls[fieldName]) return null;

  //   const errors = this.myForm.controls[fieldName].errors ?? {};

  //   for (const key of Object.keys(errors)) {
  //     switch (key) {
  //       case 'required':
  //         return 'Este campo es requerido';
  //       case 'minlength':
  //         return `Mínimo de ${errors[key].requiredLength} caracteres`;
  //       case 'min':
  //         return `Valor mínimo de ${errors[key].min}`;
  //     }
  //   }

  //   return null;

  // }

  onSave() {// onSubmit del formulario
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    console.log(this.myForm.value);// Objeto listo para postearlo en algun lugar.

    // Despues de guardarlo o hacer el post...
    this.myForm.reset({
      price: 0,
      inStorage: 0,
    })
  }
}
