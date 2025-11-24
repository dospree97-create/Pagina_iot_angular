import { ApplicationConfig } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';



// Importación de componentes standalone
import { App } from './app';
import { Investigacion } from './investigacion/investigacion';
import { SobreNosotros } from './sobre-nosotros/sobre-nosotros';
import { Contactenos } from './contactenos/contactenos';
import { Ejercicios } from './ejercicios/ejercicios';


// Definición de rutas
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'investigacion', component: Investigacion },
  { path: 'sobre-nosotros', component: SobreNosotros },
  { path: 'contactenos', component: Contactenos },
  { path: 'ejercicios', component: Ejercicios },
  { path: '**', redirectTo: '' }
];


export const appConfig: ApplicationConfig = {
providers: [provideRouter(routes)]
};