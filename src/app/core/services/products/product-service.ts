import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { GlobalConstant } from '../../constants/global.constant';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  http=inject(HttpClient);
  
  getAllProduct(){
    return this.http.get(environment.API_URL+GlobalConstant.API_END_POINTS.PRODUCT.GET_ALL_PRODUCT)

   
  }



  //Every Environment has different api  url like
  //Prod-https://prod.freeprojectapi.com/api
  //qa-https://aq.freeprojectapi.com/api
  //sit-https://sit.freeprojectapi.com/api
  //dev-https://dev.freeprojectapi.com/api

  
}
