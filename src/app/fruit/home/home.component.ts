import { Component, OnInit } from '@angular/core';
import { FruitService } from '../fruit.service';
import { Fruit } from '../fruit';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

   constructor(private fruitService:FruitService){}
   
   allFruitData:Fruit[]=[];

  ngOnInit(): void {
   
    this.fruitService.get().subscribe((data)=>{

      this.allFruitData=data;
      console.log(this.allFruitData,"From Home");
    });
  }

  deleteItem(id:any){

      this.fruitService.delete(id).subscribe({
      
        next:(data)=>{

          this.allFruitData=this.allFruitData.filter(data=>data.id!=id)
        }
      
      })
  }

}
