import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'realtivetime'
})
export class RealtivetimePipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return '';
    const creatTime = new Date(value).getTime();
    const now = new Date().getTime();
    const difrentScond = Math.floor((now - creatTime) / 1000)
    if (difrentScond < 60) return `${difrentScond}s`
    if (difrentScond < 3600) return `${Math.floor(difrentScond / 60)}m`
    if (difrentScond < 85400) return `${Math.floor(difrentScond / 3600)}h`

    return `${Math.floor(difrentScond / 85400)}d`;
  }

}
