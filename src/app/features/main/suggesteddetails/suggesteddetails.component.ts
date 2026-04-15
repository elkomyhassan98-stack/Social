import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { Suggestion } from '../../../core/models/suugest/suggesteduser.interface';
import { AuthServices } from '../../../core/services/auth/auth.services';
import { FormsModule, NgModel } from "@angular/forms";


@Component({
  selector: 'app-suggesteddetails',
  imports: [RouterLink, FormsModule],
  templateUrl: './suggesteddetails.component.html',
  styleUrl: './suggesteddetails.component.css',
})
export class SuggesteddetailsComponent implements OnInit {
  private readonly authServices: AuthServices = inject(AuthServices)


  isLoading: boolean = true;
  suggestion = signal<Suggestion[]>([])
  limit: number = 20;
  currentPage = signal<number>(1)
  totalPage = signal<number>(1)

  searchTerm = signal<string>("");
  // filterSeggestion: string = "";

  private loadedPage = new Set<number>()

  ngOnInit(): void {
    this.getSuggestion(1);
  }

  getSuggestion(page: number): void {
    if (this.loadedPage.has(page)) return;

    this.isLoading = true;
    this.authServices.getFollowSuggestions(page, this.limit).subscribe({
      next: (res) => {

        const newUsers = res.data.suggestions;
        this.suggestion.set(res.data.suggestions)
        this.isLoading = false;
        this.suggestion.update(prev => {
          const map = new Map<string, Suggestion>();
          [...prev, ...newUsers].forEach((user) => {
            map.set(user._id, user)
          })
          return Array.from(map.values())
        })
        this.currentPage.set(res.meta.pagination.currentPage)
        this.totalPage.set(res.meta.pagination.numberOfPages)
        this.loadedPage.add(page)

      }
    })
  }


  loadSeggtion(): void {
    if (this.currentPage() >= this.totalPage()) return;

    const nextPage = this.currentPage() + 1;
    this.getSuggestion(nextPage);
  }

  filterSeggestion = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return this.suggestion();

    return this.suggestion().filter((user) =>
      user.name.toLowerCase().includes(term) || (user.username && user.username.toLowerCase().includes(term))
    )
  })

  followUser(userId: string): void {
    this.authServices.followUnfollowUser(userId).subscribe({
      next: (res) => {
        this.getSuggestion(1)
      }
    })
  }

}
