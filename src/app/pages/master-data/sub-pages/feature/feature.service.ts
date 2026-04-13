import { Injectable } from "@angular/core";
import { FeatureDTO, InsertFeatureDTO, UpdateFeatureDTO } from "./dto/feature.dto";
import { LoggerService } from "src/app/core/services/logger.service";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { HttpService } from "src/app/providers/http/http.service";
import { EngineTypeDTO } from "../engine-type/dto/engine-type.dto";
import { Observable, lastValueFrom } from "rxjs";
import { HttpResult } from "src/app/core/dto/http-result.dto";

@Injectable()
export class FeatureService extends HttpService<
  FeatureDTO | FeatureDTO[]
> {
  logger: LoggerService;
  private readonly HOST: string =
    environment.apiUrl + '/measurementform/get-by/feature';

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(FeatureService.name);
  }

  async getFeatures(): Promise<HttpResult<FeatureDTO[]> | null> {
    const request = this.getWithoutParam(this.HOST);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<FeatureDTO[]>;

    return results;
  }

  async getFeature(id: string): Promise<HttpResult<FeatureDTO> | null> {
    const request = this.getWithoutParam(this.HOST + `/${id}`);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<FeatureDTO>;

    return results;
  }

  async removeFeature(
    featureName: string
  ): Promise<HttpResult<FeatureDTO> | null> {
    const request = this.delete(this.HOST, featureName);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<FeatureDTO>;

    return results;
  }

  updateFeature(
    insertFeature: UpdateFeatureDTO,
    featureNameOrigin: string
  ): Observable<any> {
    const request = this.put(this.HOST, featureNameOrigin, insertFeature);

    return request;
  }

  //TODO: apply from existing if nescessary   
  inputFeature(
    insertFeature: InsertFeatureDTO
  ): Observable<any> {
    const request = this.post(this.HOST, insertFeature);

    return request;
  }

}