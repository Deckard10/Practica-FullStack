
import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePolizaDto } from './dto/create-poliza.dto';
import { UpdatePolizaDto } from './dto/update-poliza.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Poliza } from './entities/poliza.entity';
import { DeepPartial, Repository } from 'typeorm';
import * as XLSX from 'xlsx';
import { FilterPolizaDto } from './dto/filter-poliza.dto';
import { Banco } from 'src/banco/entities/banco.interface';

@Injectable()
export class PolizasService {

  constructor(
    @InjectRepository(Poliza) 
    private readonly polizaRepository: Repository<Poliza>,
    
    @InjectRepository(Banco)
    private readonly bancoRepository: Repository<Banco>,
  ) { }


  async create(createPolizaDto: CreatePolizaDto) {
    const TIPO_CAMBIO = 3.78

    const nuevaPoliza = this.polizaRepository.create(createPolizaDto);

    if (nuevaPoliza.moneda === 'DOLARES') {
      nuevaPoliza.equivalenteSoles = nuevaPoliza.importe * TIPO_CAMBIO;
      nuevaPoliza.tipoCambio = TIPO_CAMBIO;
    } else {
      nuevaPoliza.equivalenteSoles = nuevaPoliza.importe;
      nuevaPoliza.tipoCambio = 1;
    }
    return await this.polizaRepository.save(nuevaPoliza);
  }

  async findAll(filters: FilterPolizaDto) {
    const { banco, empresa, moneda, fechaInicio, fechaFin } = filters;

    // Creamos la base de la consulta
    const query = this.polizaRepository.createQueryBuilder('poliza')
      .leftJoinAndSelect('poliza.banco', 'banco');

    if (empresa) {
      query.andWhere('poliza.empresaPaga = :empresa', { empresa });
    }

    if (banco) {
      query.andWhere('banco.nombre = :nombreBanco', { nombreBanco: banco });
    }

    if (moneda) {
      query.andWhere('poliza.moneda = :moneda', { moneda });
    }

    // Filro de rango de fecha
    if (fechaInicio && fechaFin) {
      query.andWhere('poliza.fecha BETWEEN :fechaInicio AND :fechaFin', {
        fechaInicio, fechaFin
      });
    } else if (fechaInicio) {
      query.andWhere('poliza.fecha >= :fechaInicio', { fechaInicio });
    } else if (fechaFin) {
      query.andWhere('poliza.fecha <= :fechaFin', { fechaFin });
    }

    // Ordenar por fecha descendente (lo más reciente primero)
    // query.orderBy('poliza.fecha', 'DESC');
    query.orderBy('poliza.id', 'ASC');

    return await query.getMany();

  }

  async findOne(id: number) {
    const poliza = await this.polizaRepository.findOneBy({ id });

    if (!poliza) {
      throw new NotFoundException(`Poliza con ID ${id} no encontrada`);
    }

    return poliza;
  }

  async update(id: number, updatePolizaDto: UpdatePolizaDto) {

    const poliza = this.findOne(id);

    await this.polizaRepository.update(id, updatePolizaDto);

    return this.polizaRepository.findOneBy({ id });
  }

  async remove(id: number) {
    const poliza = await this.findOne(id);
    return await this.polizaRepository.remove(poliza);
  }

  // Lógica de IMPORTACIÓN
  async importarExcel(file: Express.Multer.File): Promise<Poliza[]> {
    // 1️⃣ Leer el archivo Excel
    const workbook = XLSX.read(file.buffer, { type: 'buffer' });
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data: any[][] = XLSX.utils.sheet_to_json(sheet, { header: 1 });

    // 2️⃣ Filtrar filas válidas (omitimos encabezados)
    const filas = data.slice(3).filter(row => row[1] && String(row[1]).trim() !== '');

    if (filas.length === 0) {
      throw new Error('No se encontraron datos válidos para importar');
    }

    const polizasParaGuardar: DeepPartial<Poliza>[] = [];

    // 3️⃣ Procesar cada fila
    for (const row of filas) {
      const rawBanco = row[6];
      let bancoEntidad: Banco | null = null;

      if (rawBanco !== undefined && rawBanco !== null && String(rawBanco).trim() !== '' && String(rawBanco) !== 'undefined') {
    const nombreBanco = String(rawBanco).trim();

    bancoEntidad = await this.bancoRepository.findOne({ where: { nombre: nombreBanco } });
    
    if (!bancoEntidad) {
      bancoEntidad = this.bancoRepository.create({ nombre: nombreBanco });
      bancoEntidad = await this.bancoRepository.save(bancoEntidad);
    }
  }

      // Crear objeto Poliza
      const nuevaPoliza: DeepPartial<Poliza> = {
        numeroDocumento: String(row[1]),
        cuota:  String(row[2]),
        empresaPaga: String(row[3]),
        referencia: row[4] != null && row[4] !== '' ? String(row[4]).trim() : '',
        medio: String(row[5]),
        banco: bancoEntidad,
        numeroOperacion: row[7] != null && row[7] !== '' ? String(row[7]).trim() : '',
        fecha: this.parseFecha(row[8]),
        moneda: String(row[9]) ,
        importe: Number(row[10] || 0),
        tipoCambio: Number(row[11] || 0),
        equivalenteSoles: Number(row[12] || 0),
      };

      polizasParaGuardar.push(nuevaPoliza);
    }

    return await this.polizaRepository.save(polizasParaGuardar);
  }

  private parseFecha(value: any): Date {
    // Si es el número serial de Excel (ej: 45468)
    if (typeof value === 'number') {
      return new Date((value - 25569) * 86400 * 1000);
    }

    // Si ya es un objeto Date
    if (value instanceof Date && !isNaN(value.getTime())) {
      return value;
    }

    // Si es un string o cualquier otra cosa, intentar convertir
    const parsed = new Date(value);
    return !isNaN(parsed.getTime()) ? parsed : new Date(); // Si falla, devuelve fecha actual
  }

}
