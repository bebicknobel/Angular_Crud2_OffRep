import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Fruit } from '../fruit';
import { HttpClient } from '@angular/common/http';
import { FruitService } from '../fruit.service';

@Component({
  selector: 'app-create',
  imports: [FormsModule,CommonModule,RouterLink],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent {

  constructor(private fruitService:FruitService,private router:Router){}
  formData:Fruit={
    
    name:'',
    quantity:0,
    price:0
  }

  creataData(){
    this.fruitService.create(this.formData).subscribe({
     
      next:(data)=>{
        console.log(data,"From Create");
        this.router.navigate(['/fruit/home']);
      },
      error:(err)=>{

        console.log(err);
      }

    });
  }

 
}
