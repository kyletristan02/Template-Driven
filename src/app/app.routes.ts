import { Routes } from '@angular/router';
import { TemplateDemoComponent } from './template-demo/template-demo.component';
import { ReactiveDemo } from './reactive-demo/reactive-demo.component';
import { CustomFormComponent } from './custom-form/custom-form.component';

export const routes: Routes = [
  { path: '', component: TemplateDemoComponent },
  { path: 'reactive', component: ReactiveDemo },
  { path: 'graduation', component: CustomFormComponent },
];
