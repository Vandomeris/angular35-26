import { Routes } from '@angular/router';
import { IndexPage } from './pages/index-page/index-page';
import { UsersPage } from './pages/users-page/users-page';
import { SingleUserPage } from './pages/single-user-page/single-user-page';
import { ExchangePage } from './pages/exchange-page/exchange-page';

export const routes: Routes = [
  { path: '', component: IndexPage },
  { path: 'users', component: UsersPage },
  { path: 'users/:id', component: SingleUserPage },
  { path: 'exchange', component: ExchangePage },
];
