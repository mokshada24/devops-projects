import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Component({
  selector: 'xyz',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './xyz.component.html',
  styleUrl: './xyz.component.css'
})
export class XyzComponent {
  form: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required]
    });
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const apiUrl = environment.apiUrl;

    this.http.post(apiUrl, this.form.value).subscribe({
      next: (res: any) => {
        this.message = res.message || 'Submitted successfully.';
      },
      error: (err) => {
        const apiMessage = err?.error?.message;
        const statusText = err?.status ? ` (HTTP ${err.status})` : '';
        this.message = apiMessage
          ? `Submission failed${statusText}: ${apiMessage}`
          : `Submission failed${statusText}. Please try again.`;
      }
    });
  }
}
