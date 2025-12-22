import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { MedicalFacilitiesService } from './medical-facilities.service';
import {
  CreateMedicalFacilityDto,
  UpdateMedicalFacilityDto,
  MedicalFacilityResponseDto,
} from './dto/medical-facility.dto';
import { MedicalFacility } from './entities/medical-facility.entity';

@ApiTags('Medical Facilities')
@Controller('medical-facilities')
export class MedicalFacilitiesController {
  constructor(
    private readonly medicalFacilitiesService: MedicalFacilitiesService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new medical facility' })
  @ApiResponse({
    status: 201,
    description: 'Medical facility created successfully',
    type: MedicalFacility,
  })
  create(
    @Body() createMedicalFacilityDto: CreateMedicalFacilityDto,
  ): Promise<MedicalFacility> {
    return this.medicalFacilitiesService.create(createMedicalFacilityDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all medical facilities with pagination' })
  @ApiQuery({
    name: 'skip',
    required: false,
    type: Number,
    description: 'Number of records to skip',
  })
  @ApiQuery({
    name: 'take',
    required: false,
    type: Number,
    description: 'Number of records to take',
  })
  @ApiResponse({
    status: 200,
    description: 'List of medical facilities',
  })
  findAll(
    @Query('skip') skip: string = '0',
    @Query('take') take: string = '10',
  ) {
    return this.medicalFacilitiesService.findAll(
      parseInt(skip),
      parseInt(take),
    );
  }

  @Get('search')
  @ApiOperation({ summary: 'Search medical facilities by keyword' })
  @ApiQuery({
    name: 'keyword',
    required: true,
    type: String,
    description: 'Keyword to search',
  })
  search(@Query('keyword') keyword: string): Promise<MedicalFacility[]> {
    return this.medicalFacilitiesService.search(keyword);
  }

  @Get('statistics')
  @ApiOperation({ summary: 'Get medical facilities statistics' })
  getStatistics() {
    return this.medicalFacilitiesService.getStatistics();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get medical facility by ID' })
  @ApiParam({
    name: 'id',
    description: 'Medical facility ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Medical facility details',
    type: MedicalFacility,
  })
  findOne(@Param('id') id: string): Promise<MedicalFacility> {
    return this.medicalFacilitiesService.findOne(id);
  }

  @Get('code/:maCsyt')
  @ApiOperation({ summary: 'Get medical facility by code' })
  @ApiParam({
    name: 'maCsyt',
    description: 'Medical facility code',
  })
  findByCode(@Param('maCsyt') maCsyt: string): Promise<MedicalFacility> {
    return this.medicalFacilitiesService.findByCode(maCsyt);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update medical facility' })
  @ApiParam({
    name: 'id',
    description: 'Medical facility ID',
  })
  @ApiResponse({
    status: 200,
    description: 'Medical facility updated successfully',
    type: MedicalFacility,
  })
  update(
    @Param('id') id: string,
    @Body() updateMedicalFacilityDto: UpdateMedicalFacilityDto,
  ): Promise<MedicalFacility> {
    return this.medicalFacilitiesService.update(id, updateMedicalFacilityDto);
  }

  @Put(':id/status')
  @ApiOperation({ summary: 'Update medical facility status' })
  @ApiParam({
    name: 'id',
    description: 'Medical facility ID',
  })
  updateStatus(
    @Param('id') id: string,
    @Body() body: { isActive: boolean },
  ): Promise<MedicalFacility> {
    return this.medicalFacilitiesService.updateStatus(id, body.isActive);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Delete medical facility' })
  @ApiParam({
    name: 'id',
    description: 'Medical facility ID',
  })
  remove(@Param('id') id: string): Promise<void> {
    return this.medicalFacilitiesService.remove(id);
  }
}
