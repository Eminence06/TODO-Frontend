import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register implements OnInit {

  ngOnInit(): void {
    this.getAllUser();
  }

  http = inject(HttpClient);

  userList: any[] = [];

  registerObject: any = {
    "username": "",
    "password": ""
  }


  getAllUser() {
    this.http.get("http://localhost:8080/api/auth/getAllUser").subscribe((result: any) => {
      this.userList = result;
    })

  }

  onsave(){
    this.http.post("http://localhost:8080/api/auth/register",this.registerObject).subscribe({
      next:(result)=>{
        alert("User created Successfully");
      },
      error: (error)=>{
        debugger;
        alert("Error - "+ error.error.error)
      }
    })
  }


}
