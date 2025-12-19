import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SearchComponent } from '../../search/search.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule, SearchComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(public auserv: AuthService, private router: Router) {  }

  logout() {
    localStorage.removeItem('token')
    this.router.navigate(['/login'])
  }
}
