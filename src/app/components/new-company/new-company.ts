import { Component, OnInit } from '@angular/core';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-new-company',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './new-company.html',
  styleUrls: ['./new-company.css']
})
export class NewCompany implements OnInit {
  company: any = { empInfo: [] };
  designations = ['Developer', 'Manager', 'System Admin', 'Team Lead', 'PM'];
  skillsList = [
    'Java','Angular','CSS','HTML','JavaScript','UI','SQL','React','PHP','GIT','AWS',
    'Python','Django','C','C++','C#','Unity','R','AI','NLP','Photoshop','Node.js'
  ];
  editIndex: number | null = null;

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    if (typeof window !== 'undefined') {
      this.route.queryParams.subscribe(params => {
        const savedCompanies = JSON.parse(localStorage.getItem('companies') || '[]');

        if (params['editIndex'] != null) {
          this.editIndex = +params['editIndex'];
          this.company = JSON.parse(JSON.stringify(savedCompanies[this.editIndex]));
        } else {
          this.company = { empInfo: [], createdAt: new Date().toLocaleString() };
        }
      });
    }
  }

  addEmployee() {
    this.company.empInfo.push({
      empName: '', designation: '', joinDate: '', email: '', phoneNumber: '', skillInfo: [], educationInfo: []
    });
  }

  addSkill(emp: any) {
    emp.skillInfo.push({ skillName: '', skillRating: 1 });
  }

  addEducation(emp: any) {
    emp.educationInfo.push({ instituteName: '', courseName: '', completedYear: '' });
  }

  saveCompany() {
    if (typeof window !== 'undefined') {
      const companies = JSON.parse(localStorage.getItem('companies') || '[]');
      if (this.editIndex != null) {
        companies[this.editIndex] = this.company;
      } else {
        companies.push(this.company);
      }
      localStorage.setItem('companies', JSON.stringify(companies));
      alert('Company details saved successfully.');
      this.router.navigate(['/company-list']);
    }
  }

  today() {
    return new Date().toISOString().split('T')[0]; 
  }
}
