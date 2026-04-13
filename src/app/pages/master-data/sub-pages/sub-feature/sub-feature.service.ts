import { Injectable } from "@angular/core";
import { SubFeatureDTO, UpdateBooleanSubFeatureDTO, UpdateDropdownSubFeatureDTO, UpdateNumberSubFeatureDTO } from "./dto/sub-feature.dto";
import { HttpService } from "src/app/providers/http/http.service";
import { LoggerService } from "src/app/core/services/logger.service";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { HttpResult } from "src/app/core/dto/http-result.dto";
import { Observable, lastValueFrom } from "rxjs";

@Injectable()
export class SubFeatureService extends HttpService<
  SubFeatureDTO | SubFeatureDTO[]
> {
  logger: LoggerService;
  private readonly HOST: string =
    environment.apiUrl + '/measurementform/get-by/sub-feature';

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(SubFeatureService.name);
  }

  async getSubFeatures(): Promise<HttpResult<SubFeatureDTO[]> | null> {
    const request = this.getWithoutParam(this.HOST);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<SubFeatureDTO[]>;

    return results;
  }

  async getSubFeature(id: string): Promise<HttpResult<SubFeatureDTO> | null> {
    const request = this.getWithoutParam(this.HOST + `/${id}`);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<SubFeatureDTO>;

    return results;
  }

  async removeSubFeature(
    featureName: string
  ): Promise<HttpResult<SubFeatureDTO> | null> {
    const request = this.delete(this.HOST, featureName);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<SubFeatureDTO>;

    return results;
  }

  updateSubFeature(
    insertSubFeature: UpdateBooleanSubFeatureDTO | UpdateDropdownSubFeatureDTO |UpdateNumberSubFeatureDTO,
    subFeatureNameOrigin: string
  ): Observable<any> {
    const request = this.put(this.HOST, subFeatureNameOrigin, insertSubFeature);

    return request;
  }

  //TODO: apply from existing if nescessary   
  inputSubFeature(
    insertSubFeature: UpdateBooleanSubFeatureDTO | UpdateDropdownSubFeatureDTO |UpdateNumberSubFeatureDTO
  ): Observable<any> {
    const request = this.post(this.HOST, insertSubFeature);

    return request;
  }

}