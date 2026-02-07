import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Query } from '@nestjs/common';
import { PolizasService } from './polizas.service';
import { CreatePolizaDto } from './dto/create-poliza.dto';
import { UpdatePolizaDto } from './dto/update-poliza.dto';
import {FileInterceptor } from '@nestjs/platform-express';
import { FilterPolizaDto } from './dto/filter-poliza.dto';

@Controller('polizas')
export class PolizasController {
  constructor(private readonly polizasService: PolizasService) {}

  @Post()
  create(@Body() createPolizaDto: CreatePolizaDto) {
    return this.polizasService.create(createPolizaDto);
  }

  @Get()
  findAll(
    @Query() query: FilterPolizaDto
  ) {
    return this.polizasService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.polizasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePolizaDto: UpdatePolizaDto) {
    return this.polizasService.update(+id, updatePolizaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.polizasService.remove(+id);
  }

  @Post('importar-excel')
  @UseInterceptors(FileInterceptor('file'))
  importExcel(@UploadedFile() file: Express.Multer.File) {
    return this.polizasService.importarExcel(file);
  }
}
