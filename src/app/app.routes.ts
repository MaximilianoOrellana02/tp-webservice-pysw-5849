import { Routes } from '@angular/router';
import { PortalPeliculas } from './components/portal-peliculas/portal-peliculas';
import { MarcasAutos } from './components/marcas-autos/marcas-autos';
import { TtsComponent } from './components/tts/tts';
import { ConvertorDivisa } from './components/convertor-divisa/convertor-divisa';
import { Qr } from './components/qr/qr';

export const routes: Routes = [
    { path: 'portal-peliculas', component: PortalPeliculas },
    { path: 'autos', component: MarcasAutos },
    { path: 'tts', component: TtsComponent },
    { path: 'convertor', component: ConvertorDivisa},
    { path: 'qr', component: Qr}
];
