import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Suggestion } from '../../core/models/suugest/suggesteduser.interface';
import { AuthServices } from '../../core/services/auth/auth.services';

@Component({
  selector: 'app-leftside',
  imports: [RouterLink],
  templateUrl: './leftside.component.html',
  styleUrl: './leftside.component.css',
})
export class LeftsideComponent implements OnInit {
  private readonly authServices: AuthServices = inject(AuthServices)

  isLoading: boolean = true;
  suggestion = signal<Suggestion[]>([])
  limit: number = 4;



  ngOnInit(): void {
    this.getSuggestion();
  }

  getSuggestion(): void {
    this.isLoading = true;
    this.authServices.getFollowSuggestions(1, this.limit).subscribe({
      next: (res) => {
        this.suggestion.set(res.data.suggestions)
        this.isLoading = false;
      }
    })
  }

  followUser(userId: string): void {
    this.authServices.followUnfollowUser(userId).subscribe({
      next: (res) => {
        this.getSuggestion()
      }
    })
  }
}
