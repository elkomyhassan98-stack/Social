import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { AuthServices } from '../../core/services/auth/auth.services';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-register',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  private readonly authServices: AuthServices = inject(AuthServices);
  private readonly toastrService = inject(ToastrService);
  private readonly router = inject(Router);
  msgError: string = "";
  isLoading: boolean = false;
  registerSubscribe: Subscription = new Subscription();

  registerForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(4)]),
    username: new FormControl('', [Validators.required, Validators.pattern(/^[a-z0-9_]{3,30}$/)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    dateOfBirth: new FormControl('', [Validators.required]),
    gender: new FormControl('', [Validators.required]),
    password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
    rePassword: new FormControl('', [Validators.required])
  }, {
    validators: [this.confirmPassword],
    updateOn: 'submit'
  })

  submitForm(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      this.registerSubscribe.unsubscribe();
      this.registerSubscribe = this.authServices.sigUp(this.registerForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            // Loginnavigate
            this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
            this.router.navigate(['/login'])
          }
        },
        complete: () => {
          this.isLoading = false;
        }
      })
      this.registerForm.reset();
    } else {
      this.registerForm.markAllAsTouched()
    }
  }

  // Costum Validation

  confirmPassword(group: AbstractControl) {
    const password = group.get('password')?.valid
    const rePassword = group.get('rePassword')?.valid


    if (typeof rePassword === 'string') {
      if (rePassword !== password && rePassword !== "") {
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
