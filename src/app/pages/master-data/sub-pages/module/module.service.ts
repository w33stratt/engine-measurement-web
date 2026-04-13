import { Injectable } from "@angular/core";
import { HttpService } from "src/app/providers/http/http.service";
import { InsertModuleDTO, ModuleDTO, UpdateModuleDTO } from "./dto/module.dto";
import { LoggerService } from "src/app/core/services/logger.service";
import { environment } from "src/environments/environment";
import { HttpClient } from "@angular/common/http";
import { HttpResult } from "src/app/core/dto/http-result.dto";
import { Observable, lastValueFrom } from "rxjs";

@Injectable()
export class ModuleService extends HttpService<
  ModuleDTO | ModuleDTO[]
> {
  logger: LoggerService;
  private readonly HOST: string =
    environment.apiUrl + '/measurementform/get-by/module';

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(ModuleService.name);
  }

  async getModules(): Promise<HttpResult<ModuleDTO[]> | null> {
    const request = this.getWithoutParam(this.HOST);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<ModuleDTO[]>;

    return results;
  }

  async getModule(id: string): Promise<HttpResult<ModuleDTO> | null> {
    const request = this.getWithoutParam(this.HOST + `/${id}`);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<ModuleDTO>;

    return results;
  }

  async removeModule(
    featureName: string
  ): Promise<HttpResult<ModuleDTO> | null> {
    const request = this.delete(this.HOST, featureName);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<ModuleDTO>;

    return results;
  }

  updateModule(
    insertModule: UpdateModuleDTO,
    featureNameOrigin: string
  ): Observable<any> {
    const request = this.put(this.HOST, featureNameOrigin, insertModule);

    return request;
  }

  //TODO: apply from existing if nescessary   
  inputModule(
    insertModule: InsertModuleDTO
  ): Observable<any> {
    const request = this.post(this.HOST, insertModule);

    return request;
  }

}