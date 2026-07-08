import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { injectQuery } from '@tanstack/angular-query-experimental';
import { firstValueFrom } from 'rxjs';
import { BookApiClient } from './book-api-client.service';

@Component({
  selector: 'app-book-detail',
  imports: [MatCardModule, NgOptimizedImage],
  templateUrl: './book-detail.component.html',
  styleUrl: './book-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BookDetailComponent {
  private readonly bookApiClient = inject(BookApiClient);

  id = input.required<string>();

  bookQuery = injectQuery(() => ({
    queryKey: ['book', this.id()],
    queryFn: () => firstValueFrom(this.bookApiClient.getBookById(this.id()))
  }));

  book = computed(() => this.bookQuery.data());
  hasCover = computed(() => !!this.book()?.cover);
}
