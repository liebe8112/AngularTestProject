import { HttpClient } from '@angular/common/http';
import { Component, Injectable, OnInit } from '@angular/core';
import { error } from 'jquery';
import { Observable } from 'rxjs';
import {map, catchError} from 'rxjs/operators'

const myObservable = new Observable(observer => {
  observer.next('First value');
  observer.next('Second value');
  observer.complete();
})

myObservable.subscribe({
  next(value){console.log(value);},
  error(err){console.log(err);},
  complete(){console.log('Observable complete!');}
});

@Component({
  selector: 'app-observable',
  templateUrl: './observable.component.html',
  styleUrls: ['./observable.component.css']
})
export class ObservableComponent implements OnInit {

  data:any;
  constructor(private dataservice: DataService){ };

  ngOnInit(){
    let resultDaten  = this.dataservice.getData();

    resultDaten.subscribe(result => {
      this.data = JSON.stringify(result);
    });

    /*
    resultDaten.subscribe({
      next(value){this.data = value},
        error(err){ console.error('Error feteching data', err);},
        complete(){console.log( "observable complete");}
        });
        */
 
  
  }
}


@Injectable({providedIn:'root'})
export class DataService {
  constructor(private http: HttpClient){}

  getData():Observable<any> {
    let test =  this.http.get('../assets/testDaten.json').pipe(
      map(data => { return data +"  Test!";}),
      catchError(error => {
        console.log('Error occured: ' , error);
        throw error;
      })

    );

    return test;
  }
}
