import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FixedLayoutComponent } from "../../shared/components/fixed-layout/fixed-layout.component";

@Component({
  selector: 'app-authlayout',
  imports: [RouterOutlet, FixedLayoutComponent],
  templateUrl: './authlayout.component.html',
  styleUrl: './authlayout.component.css',
})
export class AuthlayoutComponent { }
