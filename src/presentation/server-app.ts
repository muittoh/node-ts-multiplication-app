import { CreateTable } from "../domain/use-cases/create-table.use-case.js";
import { SaveFile } from "../domain/use-cases/save-file.use-case.js";

interface RunOptions {
  base: number;
  limit: number;
  showTable: boolean;
  fileDestination: string;
  fileName: string;
}

export class ServerApp {

  static run({ base, limit, showTable, fileDestination, fileName }: RunOptions) {
    console.log('servidor corriendo');

    const table = new CreateTable().execute({ base, limit });
    const wasCreated = new SaveFile()
      .execute({
        fileContent: table,
        fileDestination: fileDestination,
        fileName: fileName
      })
    if (showTable) console.log(table);
    (wasCreated)
      ? console.log('archivo creado')
      : console.log('no se creó el archivo')
  }
}