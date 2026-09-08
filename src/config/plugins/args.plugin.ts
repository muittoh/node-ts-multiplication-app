import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

export const yarg = yargs(hideBin(process.argv))
  .option('b', {
    alias: 'base',
    type: 'number',
    demandOption: true,
    describe: 'base tabla de multiplicar'
  })
  .option('l', {
    alias: 'limit',
    type: 'number',
    default: 10,
    describe: 'limite'
  })
  .option('s', {
    alias: 'show',
    type: 'boolean',
    default: false,
    describe: 'mostrar tabla'
  })
  .option('n', {
    alias: 'name',
    type: 'string',
    default: 'tabla-mult',
    describe: 'nombre archivo'
  })
  .option('d', {
    alias: 'destination',
    type: 'string',
    default: 'outputs',
    describe: 'destino archivo'
  })
  .check((argv, options) => {
    if (argv.b < 1) throw 'Error: base debe ser mayor que cero';

    return true;
  })
  .parseSync()