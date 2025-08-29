import { Component, signal } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { FormGroup, FormsModule } from '@angular/forms';
import { ItemAdd } from './item-add/item-add';
import { ItemList } from './item-list/item-list';
import { ApiService } from './core/services/api.service';
import { Item } from './core/models/item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ItemList, ItemAdd, FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {

  protected readonly title = signal('tagme-test-front');

  items: Item[] = [];
  q = '';
  public loading = false;

  constructor(private svc: ApiService, private router: Router) {}

  ngOnInit() { this.load(); }

  load() 
  {
    this.loading = true;
    this.svc.list().subscribe({
      next: (d: any) => { this.loading = false; this.items = d.items;  },
      error: (_e: any) => { this.loading = false; }
    });
  }

  remove(id?: string) {
    if (!id) return;
    if (!confirm(`Confirma exclusão de ${id}?`)) return;
    this.svc.delete(id).subscribe(()=> this.load());
  }

  edit(id?: string) {
    if (!id) return;
    this.router.navigate(['/edit', id]);
  }

  /* items = [
    { title: 'Item 1', description: 'Descrição do item 1' },
    { title: 'Item 2', description: 'Descrição do item 2' },
  ]; */

}
