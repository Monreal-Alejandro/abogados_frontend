import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { SobreNosotrosComponent } from './sobre-nosotros/sobre-nosotros';
import { ServiciosComponent } from './servicios/servicios';
import { ContactoComponent } from './contacto/contacto';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'sobre-nosotros', component: SobreNosotrosComponent },
    { path: 'servicios', component: ServiciosComponent },
    { path: 'contacto', component: ContactoComponent }
];
