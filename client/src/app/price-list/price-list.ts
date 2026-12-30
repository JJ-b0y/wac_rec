import { Component, computed, signal, AfterViewInit } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatTableModule} from '@angular/material/table';
import {MatTableDataSource} from '@angular/material/table';
import { PriceListInterface } from '../PriceListServices/price-list-interface';
import { PriceListItemService } from '../PriceListServices/price-list-http-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-price-list',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    CommonModule,
    FormsModule,
    MatIconModule,
  ],
  templateUrl: './price-list.html',
  styleUrl: './price-list.css',
})
export class PriceList implements AfterViewInit {

  item: any = undefined;
  unitPrice: any = undefined;
  grade: any = undefined;

  priceListItems: PriceListInterface[] = [];

  newPriceListItem: PriceListInterface = {
    item: this.item,
    unit_price: this.unitPrice,
    grade: this.grade
  };

  constructor(private priceListService: PriceListItemService) {}

  ngAfterViewInit(): void {
    this.loadItems();
  }

  loadItems(): void {
    this.priceListService.getItems().subscribe((data) => {
      this.priceListItems = data;
      this.dataSource = new MatTableDataSource(data);
    });
  }

  onSubmit(newPriceListItem: PriceListInterface): void {
    const editedItem = newPriceListItem.item.trim().replace(/\b\w/g, char => char.toUpperCase());
    newPriceListItem.item = editedItem;
    if (newPriceListItem.id !== 0) {
      this.priceListService.updateItem(newPriceListItem).subscribe({
        next: (data) => {
          window.location.reload();
          this.priceListItems = [...this.priceListItems, data]; // update table without refetching
          alert("Item updated successfully!");
          this.newPriceListItem = { item: this.item, unit_price: this.unitPrice, grade: this.grade }; // reset form
        },
        error: (err) => console.error('Failed to add item', err)
      });
    } else {
      this.priceListService.addItem(newPriceListItem).subscribe({
        next: (data) => {
          window.location.reload();
          this.priceListItems = [...this.priceListItems, data]; // update table without refetching
          alert("Item added successfully!");
          this.newPriceListItem = { item: this.item, unit_price: this.unitPrice, grade: this.grade }; // reset form
        },
        error: (err) => console.error('Failed to add item', err)
      });
    }
    
  }

  editItem(newPriceListItem: PriceListInterface) {
    this.newPriceListItem.id = newPriceListItem.id,
    this.newPriceListItem.item = newPriceListItem.item,
    this.newPriceListItem.unit_price = newPriceListItem.unit_price,
    this.newPriceListItem.grade = newPriceListItem.grade
  }

  deleteItem(id: number) {
    const confirmed = window.confirm("Are you sure you want to delete this item?");
    if (confirmed) {
      this.priceListService.deleteItem(id).subscribe((data) => {
        this.priceListItems = this.priceListItems.filter((d) => d.id === id)
        window.location.reload();
      })
    }
  }

  displayedColumns: string[] = ['serialNumber', 'item', 'unit_price', 'grade', 'action'];
  dataSource = new MatTableDataSource(this.priceListItems);

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
