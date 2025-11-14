import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  Router,
  RouterStateSnapshot
} from '@angular/router';
import { AuthStateService } from './auth-state.service';
import { Role } from './types';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate, CanActivateChild {
  constructor(private readonly authState: AuthStateService, private readonly router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.verifyAccess(route) || this.redirect(state);
  }

  canActivateChild(childRoute: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.verifyAccess(childRoute) || this.redirect(state);
  }

  private verifyAccess(route: ActivatedRouteSnapshot): boolean {
    const allowedRoles = route.data?.['roles'] as Role[] | undefined;
    if (!allowedRoles || allowedRoles.includes(this.authState.currentRole)) {
      return true;
    }
    return false;
  }

  private redirect(state: RouterStateSnapshot): false {
    this.router.navigate(['/error', '403'], { queryParams: { redirect: state.url } });
    return false;
  }
}
