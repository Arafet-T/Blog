import { Component } from '@angular/core';
import { AdmService } from '../services/adm.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.css'
})
export class AdminComponent {

  users: any[] = [];

constructor(private admService: AdmService) {}

ngOnInit() {
  this.getUsers();
}

getUsers() {
  this.admService.getAllUsers().subscribe(
    res => this.users = res,
    err => console.error(err)
  );
}

promote(userId: string) {
  this.admService.makeAuthor(userId).subscribe(
    res => {
      console.log(res);
      this.getUsers(); // rafraîchir la liste
    },
    err => console.error(err)
  );
}

}
