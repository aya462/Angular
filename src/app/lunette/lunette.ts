import { Component, OnInit } from '@angular/core';
import { Lunettes, SLunette } from '../slunette';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-lunette',
  standalone: true,
   imports: [CommonModule],
  templateUrl: './lunette.html',
  styleUrls: ['./lunette.css'],
})
export class Lunette implements OnInit {
   lun !:Lunettes[] ;

  constructor(private serviceSLunette: SLunette) {}

  ngOnInit(): void {
    this.serviceSLunette.getLunettes().subscribe((data) => {
      this.lun = data;
    });
  }

}

