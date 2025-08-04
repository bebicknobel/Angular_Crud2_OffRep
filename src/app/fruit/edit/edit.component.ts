import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Fruit } from '../fruit';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FruitService } from '../fruit.service';

@Component({
  selector: 'app-edit',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditComponent implements OnInit{
 

  constructor(private route:ActivatedRoute,private fruitService:FruitService,private routers:Router){}
  id:any;
  formData:Fruit={

    id:0,
    name:'',
    quantity:0,
    price:0

  }
 ngOnInit(): void {
   
   this.id=this.route.snapshot.paramMap.get('id');
   this.getById(this.id);
 }
  
  getById(id:number){
    
    this.fruitService.edit(id).subscribe((data)=>{
      
      this.formData=data;

    })
  }

  updateData(){
   
    this.fruitService.update(this.formData).subscribe({

      next:(data)=>{
         
        this.routers.navigate(['/fruit/home']);
        
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }
}
