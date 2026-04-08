import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(value: string, ...args: unknown[]): string {
    // const array = value.split('');
    // array.reverse();
    // return array.join('');

    return value.split('').reverse().join('');
  }
}
