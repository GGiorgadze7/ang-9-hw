import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Products } from './components/products/products';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
  { path: '', component: Home, title: 'მთავარი გვერდი' },
  { path: 'products', component: Products, title: 'პროდუქცია' },
  { path: 'about', component: About, title: 'ჩვენს შესახებ' },
  { path: 'contact', component: Contact, title: 'კონტაქტი' },
];
