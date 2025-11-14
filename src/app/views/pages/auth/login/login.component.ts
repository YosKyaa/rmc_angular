import { CommonModule, NgStyle } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthStateService } from '../../../../rmc/core/auth-state.service';
import { Role } from '../../../../rmc/core/types';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    NgStyle,
    RouterLink,
    FormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  returnUrl: any;
  readonly roleOptions: Array<{ value: Role; label: string }>;
  selectedRole: Role;

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly authState: AuthStateService
  ) {
    this.roleOptions = this.authState.availableRoles.map((role) => ({
      value: role,
      label: this.authState.getRoleDisplay(role)
    }));
    this.selectedRole = this.roleOptions[0]?.value ?? 'ADMIN';
  }

  ngOnInit(): void {
    // Get the return URL from the route parameters, or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
    const storedRole = localStorage.getItem('rmcRole') as Role | null;
    if (storedRole && this.roleOptions.some((opt) => opt.value === storedRole)) {
      this.selectedRole = storedRole;
    }
  }

  onLoggedin(e: Event) {
    e.preventDefault();
    this.authState.login(this.selectedRole);
    this.router.navigate([this.returnUrl || '/rmc']);
  }

}
