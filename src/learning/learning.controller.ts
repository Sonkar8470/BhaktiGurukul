import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseEnumPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { ContentAdmin } from '../common/decorators/admin-only.decorator';
import { Language } from '../common/enums/language.enum';
import {
  CreateLessonItemDto,
  CreateNodeDto,
  CreateStandardDto,
  OrderDto,
  UpdateLessonItemDto,
  UpdateNodeDto,
  UpdateStandardDto,
} from './dto/learning.dto';
import { LearningService } from './learning.service';
import { NodeKind } from './node-kind';
import { OutlineService } from './outline.service';

@Controller('learning')
export class LearningController {
  constructor(private readonly outline: OutlineService) {}

  @Get('standards')
  standards() {
    return this.outline.publicStandards();
  }

  @Get('standards/:number')
  standard(@Param('number', ParseIntPipe) number: number) {
    return this.outline.publicOutline(number);
  }

  @Get('lessons/:id')
  lesson(@Param('id', ParseUUIDPipe) id: string) {
    return this.outline.publicLesson(id);
  }
}

@ContentAdmin()
@Controller('admin/learning')
export class AdminLearningController {
  constructor(
    private readonly service: LearningService,
    private readonly outline: OutlineService,
  ) {}

  @Get('standards')
  standards() {
    return this.outline.adminStandards();
  }

  @Post('standards')
  createStandard(
    @Body() body: CreateStandardDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.createStandard(body, user.sub);
  }

  @Put('standards/:id')
  updateStandard(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateStandardDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.updateStandard(id, body, user.sub);
  }

  @Get('standards/:id/outline')
  standardOutline(@Param('id', ParseUUIDPipe) id: string) {
    return this.outline.adminOutline(id);
  }

  @Get('lessons/:id')
  lesson(@Param('id', ParseUUIDPipe) id: string) {
    return this.outline.adminLesson(id);
  }

  @Post('lessons/:id/items')
  createItem(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: CreateLessonItemDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.createItem(id, body, user.sub);
  }

  @Put('lessons/:id/items/:language/order')
  orderItems(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('language', new ParseEnumPipe(Language)) language: Language,
    @Body() { ids }: OrderDto,
  ) {
    return this.service.orderItems(id, language, ids);
  }

  @Put('items/:id')
  updateItem(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateLessonItemDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.updateItem(id, body, user.sub);
  }

  @Delete('items/:id')
  removeItem(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.removeItem(id, user.sub);
  }

  @Post('nodes/:kind')
  createNode(
    @Param('kind', new ParseEnumPipe(NodeKind)) kind: NodeKind,
    @Body() body: CreateNodeDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.createNode(kind, body, user.sub);
  }

  @Put('nodes/:kind/:id')
  updateNode(
    @Param('kind', new ParseEnumPipe(NodeKind)) kind: NodeKind,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateNodeDto,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.updateNode(kind, id, body, user.sub);
  }

  @Delete('nodes/:kind/:id')
  removeNode(
    @Param('kind', new ParseEnumPipe(NodeKind)) kind: NodeKind,
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: { sub: string },
  ) {
    return this.service.removeNode(kind, id, user.sub);
  }

  /** `parentId` is the standard, subject or chapter whose list is reordered. */
  @Put('nodes/:kind/:parentId/order')
  orderNodes(
    @Param('kind', new ParseEnumPipe(NodeKind)) kind: NodeKind,
    @Param('parentId', ParseUUIDPipe) parentId: string,
    @Body() { ids }: OrderDto,
  ) {
    return this.service.orderNodes(kind, parentId, ids);
  }
}
