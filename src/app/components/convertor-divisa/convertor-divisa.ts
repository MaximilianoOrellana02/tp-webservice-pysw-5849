import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CurrencyService } from '../../services/currency.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-convertor-divisa',
  imports: [FormsModule, CommonModule],
  templateUrl: './convertor-divisa.html',
  styleUrl: './convertor-divisa.css',
})
export class ConvertorDivisa {
  private convertorService = inject(CurrencyService);
  private cd = inject(ChangeDetectorRef);

  cantidad: number = 1;
  monedaOrigen: string = 'USD';
  monedaDestino: string = 'ARS';

  resultado: number | null = null;

  realizarConversion() {
    this.convertorService
      .convertirDivisa(this.monedaOrigen, this.monedaDestino, this.cantidad)
      .subscribe({
        next: (data: any) => {
          this.resultado = data.result;
          this.cd.detectChanges();
        },
        error: (err) => {
          console.log('Error al convertir', err);
        },
      });
  }
}
