import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/auth/components/login/login.component';
import { RegisterComponent } from './features/auth/auth/components/register/register.component';
import { AccountList } from './features/admin/components/account-list/account-list';
import { AdminAccountDetails } from './features/admin/components/admin-account-details/admin-account-details';
import { RoleGuard } from './core/guards/role.guard';
import { AuthGuard } from './core/guards/auth.guard';
import { AccessDenied } from './shared/access-denied/access-denied';
import { UserAccountDetails } from './features/user/components/user-account-details/user-account-details';
import { Landing } from './shared/landing/landing';
import { EditAccount } from './features/admin/components/edit-account/edit-account';
export const routes: Routes = [
{ path: '', component: Landing },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
   { path: 'unauthorized', component: AccessDenied },
  {
    path: 'admin/accounts',
    component: AccountList,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_ADMIN'] }
  },
  { path: 'accounts/edit/:id', component: EditAccount },

  {
    path: 'admin/account-details/:id',
    component: AdminAccountDetails,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ROLE_ADMIN'] }
  },
  {
    path: 'user/account-details/:id',
    component: UserAccountDetails,
    canActivate: [AuthGuard],
  },

];
