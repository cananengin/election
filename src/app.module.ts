import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { ElectionsModule } from './modules/elections/elections.module';
import { BallotsModule } from './modules/ballots/ballots.module';
import { VotesModule } from './modules/votes/votes.module';
import { StorageModule } from './modules/storage/storage.module';
import { PrismaModule } from './providers/prisma/prisma.module';

@Module({
  imports: [
    AuthModule,
    ElectionsModule,
    BallotsModule,
    VotesModule,
    StorageModule,
    PrismaModule],
  controllers: [],
  providers: [],
})
export class AppModule { }
