import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { ConsultaComponent } from './features/consulta/consulta';
import { AcercaComponent } from './features/acerca/acerca';
import { MascotasComponent } from './models/mascotas/mascotas';

// 1. IMPORTAMOS EL COMPONENTE CORRECTO
import { RegistrosComponent } from './features/registros/registros';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'consulta', component: ConsultaComponent },
    { path: 'mascotas', component: MascotasComponent },
    { path: 'acerca', component: AcercaComponent },
    
    // 2. CORREGIMOS LA RUTA AQUÍ
    { path: 'registros', component: RegistrosComponent }, 

    { path: '**', redirectTo: 'home' }
];