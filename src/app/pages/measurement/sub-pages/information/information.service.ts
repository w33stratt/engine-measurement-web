import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, lastValueFrom } from 'rxjs';
import { HttpResult } from 'src/app/core/dto/http-result.dto';
import { LoggerService } from 'src/app/core/services/logger.service';
import { HttpService } from 'src/app/providers/http/http.service';
import { environment } from 'src/environments/environment';
import { MeasurementFormDTO } from '../../dto/measurement.dto';
import { MeasurementFilterDTO } from './dto/measurement-filter.dto';
import { EngineInformationDto } from './dto/engine-information-dto';

@Injectable()
export class InformationService extends HttpService<
  MeasurementFormDTO | MeasurementFormDTO[]
> {
  logger: LoggerService;
  private readonly HOST: string = environment.apiUrl + '/' + 'measurementform';

  constructor(httpClient: HttpClient) {
    super(httpClient);
    this.logger = new LoggerService(InformationService.name);
  }

  async getMeasurementForm(
    id: string
  ): Promise<HttpResult<MeasurementFormDTO> | null> {
    const request = this.getWithoutParam(this.HOST + `/${id}`);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }

    const results = response as HttpResult<MeasurementFormDTO>;

    return results;
  }

  getMeasurementByEngineType(
    engineType: string
  ): Observable<HttpResult<MeasurementFormDTO>> {
    const request: Observable<HttpResult<MeasurementFormDTO>> =
      this.getWithoutParam(this.HOST + `/${engineType}`);

    console.log('Requesat => ', request);

    return request;
  }

  getMeasurementFormByFilter(
    filter: EngineInformationDto
  ): Observable<HttpResult<MeasurementFormDTO>> {
    const request = this.get(this.HOST + '/find/data', filter);

    return request;
  }

  async updateValueMeasurementForm(
    measurementForm: MeasurementFormDTO,
    measurementUniqueId: string
  ): Promise<void> {
    const request = this.put(this.HOST, measurementUniqueId, measurementForm);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }
  }

  async storeNewMeasurementForm(
    measurementForm: MeasurementFormDTO,
  ): Promise<void> {
    const request = this.post(this.HOST, measurementForm);

    const response = await lastValueFrom(request);

    if (!response) {
      return null;
    }
  }
}
