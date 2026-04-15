import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { groupBy } from 'rxjs';

@Component({
  selector: 'app-changepassword',
  imports: [ReactiveFormsModule],
  templateUrl: './changepassword.component.html',
  styleUrl: './changepassword.component.css',
})
export class ChangepasswordComponent {
  private readonly authServices: AuthServices = inject(AuthServices)
  private readonly fb: FormBuilder = inject(FormBuilder);

  changePassForm: FormGroup = this.fb.group({

    password: new FormControl('', [Validators.required,]),
    newPassword: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
    rePassword: new FormControl('', [Validators.required])
  }, { validators: [this.confirmPassword] })


  confirmPassword(group: AbstractControl) {
    const newPassword = group.get('password')?.valid
    const rePassword = group.get('rePassword')?.valid
    if (typeof rePassword === 'string') {
      if (rePassword !== newPassword && rePassword !== "") {
        group.get('rePassword')?.setErrors({ mismatch: true })
        return { mismatch: true };
      }
    } return null;
  }

  showPassword(element: HTMLInputElement): void {
    if (element.type === "password") {
      element.type = "text"
    }
    else {
      element.type = "password"
    }
  }

  showRepassword(e: HTMLInputElement): void {
    if (e.type === "password") {
      e.type = "text"
    }
    else {
      e.type = "password"
    }
  }

}



