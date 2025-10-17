import { FormArray, FormGroup, ValidationErrors } from "@angular/forms";



export class FormUtils {


  static getTextError(errors: ValidationErrors) {
    console.log(errors);
    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';
        case 'minlength':
          return `Mínimo de ${errors[key].requiredLength} caracteres`;
        case 'min':
          return `Valor mínimo de ${errors[key].min}`;
      }
    }

    return null;
  }


  static isInvalidField(form: FormGroup, fieldName: string): boolean | null {
    return (form.controls[fieldName].errors && form.controls[fieldName].touched);// devuelve true si hay errores
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null {// a traves de los controls, se puede acceder a los "campos" del formulario form (un campo es un control (FormControl))
    console.log("ahelloooo")
    if (!form.controls[fieldName]) return null;


    const errors = form.controls[fieldName].errors ?? {};

    // for (const key of Object.keys(errors)) {
    //   switch (key) {
    //     case 'required':
    //       return 'Este campo es requerido';
    //     case 'minlength':
    //       return `Mínimo de ${errors[key].requiredLength} caracteres`;
    //     case 'min':
    //       return `Valor mínimo de ${errors[key].min}`;
    //   }
    // }

    return FormUtils.getTextError(errors);

  }

  static isInvalidFieldInArray(formArray: FormArray, index: number) {
    return formArray.controls[index].errors && formArray.controls[index].touched;
  }

  static getFieldErrorInArray(formArray: FormArray, index: number) {// formArray podria ser perfectamente un domicilio. A traves de los controls, se puede acceder a los "campos" de este formArray (un campo es un control (FormControl))
    if (!formArray.controls[index]) return null;

    const errors = formArray.controls[index].errors ?? {};

    // for (const key of Object.keys(errors)) {
    //   switch (key) {
    //     case 'required':
    //       return 'Este campo es requerido';
    //     // case 'minlength':
    //     //   return `Mínimo de ${errors[key].requiredLength} caracteres`;
    //     // case 'min':
    //     //   return `Valor mínimo de ${errors[key].min}`;
    //   }
    // }

    return FormUtils.getTextError(errors);


  }
}
