import { Component, OnInit, Optional } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import * as $ from "jquery";


@Component({
  selector: 'app-http-client-demo',
  templateUrl: './http-client-demo.component.html',
  styleUrls: ['./http-client-demo.component.css']
})
export class HttpClientDemoComponent implements OnInit  {
  public list: any[] = [];
  public errorMessage: string = "Error!";

  constructor( private http: HttpClient) {}
  ngOnInit() {}

  getData() {
    //let apiUrl = " https://api.predic8.de/shop/products_ddddddddd/";
    let apiUrl = " https://api.predic8.de/shop/products/";
    if (this.http) {
      this.http.get(apiUrl).subscribe(
        (response: any) => {
          console.log(response.products);
          this.list = response.products;
        },
        (response: any) => {
          console.log(response);
          this.errorMessage =
            response.error.statusCode + "---" + response.message;

          $("#showErrorDiv").html(this.errorMessage);
        }
      );
    } else {
      $("#showErrorDiv").html("httpclient service is not available!");
    }
  }

  
  ngAfterViewInit() {
    $("#showErrorDiv").html(this.errorMessage);
    console.dir($("#showErrorDiv"));
  }

  getDataByObserable(): Observable<any> {
    let oReturnResult = this.http.get("https://api.predic8.de/shop/products/");
    console.log(oReturnResult);
    return oReturnResult;
  }

}

