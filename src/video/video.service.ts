import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Video } from './entities/video.entity';
import { CreateVideoDto } from './dto/create-video.dto';

@Injectable()
export class VideoService {
  constructor(
    @InjectRepository(Video)
    private readonly videoRepo: Repository<Video>,
  ) { }

  async createVideo(dto: CreateVideoDto, filename: string) {
    const video = this.videoRepo.create({ ...dto, filename });
    return this.videoRepo.save(video);
  }

  async findAll() {
    return this.videoRepo.find();
  }

  async findById(id: number) {
    return this.videoRepo.findOneBy({ id });
  }
}
