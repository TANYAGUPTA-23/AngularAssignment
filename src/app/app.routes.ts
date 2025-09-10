import { Routes } from '@angular/router';
import { CompanyList } from './components/company-list/company-list';
import { NewCompany } from './components/new-company/new-company';

export const routes: Routes = [
  { path: '', redirectTo: 'company-list', pathMatch: 'full' },
  { path: 'company-list', component: CompanyList },
  { path: 'new-company', component: NewCompany }
];
