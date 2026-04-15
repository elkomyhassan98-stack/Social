import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { AuthServices } from '../../core/services/auth/auth.services';
import { LoginResponse, LoginSuccess } from '../../core/models/login/login.interface';
import { ToastrService } from 'ngx-toastr';



@Component({
  selector: 'app-login',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authServices = inject(AuthServices);
  private readonly router = inject(Router);
  private readonly toastrService = inject(ToastrService);

  isLoading: boolean = false;
  registerSubscribe: Subscription = new Subscription();

  loginForm: FormGroup = new FormGroup({
    login: new FormControl('', [Validators.required, Validators.minLength(3)]),
    password: new FormControl('', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/)]),
  }, { updateOn: 'submit' })

  submitForm(): void {
    if (this.loginForm.valid) {
      this.isLoading = true;
      this.registerSubscribe.unsubscribe();

      this.registerSubscribe = this.authServices.sigIn(this.loginForm.value).subscribe({
        next: (res) => {
          if (res.success) {
            let response = res as LoginSuccess;
            // Save Token
            localStorage.setItem('userToken', response.data.token);
            localStorage.setItem("userInfo", JSON.stringify(response.data.user))
            this.toastrService.success(res.message, 'socialApp', { closeButton: true, timeOut: 1500, progressBar: true })
            // Loginnavigate
            this.router.navigate(['/feed'])

          }
        },
        error: (err: HttpErrorResponse) => {
          this.isLoading = false;
        },
        complete: () => {
          this.isLoading = false;
        }
      })
    } else {
      this.loginForm.markAllAsTouched()
    }
  }


  showPassword(element: HTMLInputElement): void {
    if (element.type === "password") {
      element.type = "text"
    }
    else {
      element.type = "password"
    }
  }

}
