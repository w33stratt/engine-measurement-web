import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { LoggerService } from 'src/app/core/services/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import {
  EngineTypeDTO,
  InsertEngineTypeDTO,
  InsertEngineTypeExistingDTO,
} from './dto/engine-type.dto';
import { UpdateEngineTypeDTO } from './dto/update-engine-type.dto';

@Injectable()
export class EngineTypeService extends HttpService<
  EngineTypeDTO | EngineTypeDTO[]
> {
  logger: LoggerService;
  private readonly HOST: string =
    environment.apiUrl + '/measurementform/get-by/engine-type';

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(EngineTypeService.name);
  }

  async getEngineTypeAll(): Promise<HttpResult<EngineTypeDTO[]> | null> {
    const request = this.getWithoutParam(this.HOST);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<EngineTypeDTO[]>;

    return results;
  }

  async getEngineType(id: string): Promise<HttpResult<EngineTypeDTO> | null> {
    const request = this.getWithoutParam(this.HOST + `/${id}`);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<EngineTypeDTO>;

    return results;
  }

  async removeEngineType(
    engineTypeName: string
  ): Promise<HttpResult<EngineTypeDTO> | null> {
    const request = this.delete(this.HOST, engineTypeName);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<EngineTypeDTO>;

    return results;
  }

  updateEngineType(
    insertEngineType: UpdateEngineTypeDTO,
    engineTypeNameOrigin: string
  ): Observable<any> {
    const request = this.put(this.HOST, engineTypeNameOrigin, insertEngineType);

    return request;
  }

  inputEngineType(
    insertEngineType: InsertEngineTypeDTO | InsertEngineTypeExistingDTO
  ): Observable<any> {
    const request = this.post(this.HOST, insertEngineType);

    return request;
  }
}
