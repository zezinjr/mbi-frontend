import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {firstValueFrom} from 'rxjs';

interface IConfig {
  apiBaseUrl: string;
}
@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private readonly httpClient = inject(HttpClient);
  config?: IConfig;

  constructor() { }

  async loadConfig(): Promise<void> {
    return firstValueFrom(this.httpClient.get<IConfig>('assets/config/config.json'))
      .then(config => {
        this.config = config;
        console.info('Config loaded', config);
      })
      .catch(err => {
        console.error('Cant load config:', err);
        return Promise.resolve();
      });
  }

  getApiBaseUrl() {
    return this.config?.apiBaseUrl;
  }
}
