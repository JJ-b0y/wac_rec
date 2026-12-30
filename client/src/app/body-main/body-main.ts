import { Component } from '@angular/core';
import {MatTabsModule} from '@angular/material/tabs';
import { PriceList } from '../price-list/price-list';

@Component({
  selector: 'app-body-main',
  imports: [MatTabsModule, PriceList],
  templateUrl: './body-main.html',
  styleUrl: './body-main.css',
})
export class BodyMain {}
