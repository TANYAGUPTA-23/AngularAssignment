import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-company-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './company-list.html',
  styleUrls: ['./company-list.css']
})
export class CompanyList implements OnInit {
  companies: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      this.companies = JSON.parse(localStorage.getItem('companies') || '[]');
    }
  }

  editCompany(index: number) {
    this.router.navigate(['/new-company'], { queryParams: { editIndex: index } });
  }

  deleteCompany(index: number) {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companies.splice(index, 1);
      if (typeof window !== 'undefined') {
        localStorage.setItem('companies', JSON.stringify(this.companies));
      }
    }
  }
}
