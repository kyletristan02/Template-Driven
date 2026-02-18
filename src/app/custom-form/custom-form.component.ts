import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgIf, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-custom-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf, JsonPipe],
  templateUrl: './custom-form.component.html',
  styleUrl: './custom-form.component.css',
})
export class CustomFormComponent {
  gradForm: FormGroup;
  courses = ['BSIT', 'BSCS', 'BSEd', 'BSBA', 'BSAIS', 'BSN'];
  submitted = false;
  fileError = '';
  imagePreview: string | ArrayBuffer | null = null;

  constructor(private fb: FormBuilder) {
    this.gradForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contact: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
      course: ['', Validators.required],
      picture: [null, Validators.required],
      message: ['']
    });
  }

  isInvalid(name: string) {
    const control = this.gradForm.get(name);
    return control?.touched && control?.invalid;
  }

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      const file = input.files[0];
      if (!file.type.startsWith('image/')) {
        this.fileError = 'Only image files are allowed.';
        this.gradForm.patchValue({ picture: null });
        this.imagePreview = null;
        return;
      }
      this.fileError = '';
      this.gradForm.patchValue({ picture: file });
      const reader = new FileReader();
      reader.onload = () => this.imagePreview = reader.result;
      reader.readAsDataURL(file);
    }
  }

  onSubmit() {
    this.submitted = true;
  }
}
