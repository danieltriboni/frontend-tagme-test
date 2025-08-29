import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { Item } from '../core/models/item.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-add',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './item-add.html',
  styleUrl: './item-add.scss'
})

export class ItemAdd {

  id?: string|null;
  file?: File|null = null;
  preview?: string|null = null;
  form: FormGroup;
  saving = false;

  constructor(private fb: FormBuilder, private svc: ApiService, private route: ActivatedRoute, private router: Router) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(120)]],
      description: ['', [Validators.required, Validators.maxLength(2000)]]
    });
  }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      this.svc.get(this.id).subscribe((it: Item) => {
        this.form.patchValue({ title: it.title, description: it.description });
        this.preview = it.photoUrl ?? null;
      });
    }
  }

  onFile(e: Event) {
    const input = e.target as HTMLInputElement;
    const f = input.files?.[0] ?? null;
    if (f) {
      this.file = f;
      const reader = new FileReader();
      reader.onload = () => this.preview = String(reader.result);
      reader.readAsDataURL(f);
    }
  }

  save() {
    if (this.form.invalid) return;
    this.saving = true;
    const value = this.form.value;
    const req = this.id ? this.svc.update(this.id, value, this.file ?? undefined) : this.svc.create(value, this.file ?? undefined);
    req.subscribe({
      next: () => { this.saving = false; this.router.navigateByUrl('/'); },
      error: () => { this.saving = false; alert('Erro ao salvar'); }
    });
  }
}
