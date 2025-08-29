import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-item-list',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-list.html',
  styleUrl: './item-list.scss'
})
export class ItemList {

  q = '';

  @Input() items: { _id?: string, title: string; description: string, photoUrl?: any }[] = [];

  remove(id?: string) {
    if (!id) return;
    if (!confirm('Confirma exclusão?')) return;
    //this.svc.delete(id).subscribe(()=> this.load());
  }

  edit(id?: string) {
    if (!id) return;
    //this.router.navigate(['/edit', id]);
  }

}
