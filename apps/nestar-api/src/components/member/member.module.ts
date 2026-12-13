import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MemberService } from './member.service';
import { MemberResolver } from './member.resolver';
import { AuthService } from '../auth/auth.service';
import MemberSchema from '../../schemas/Member.model';

@Module({
  imports: [MongooseModule.forFeature([{ name: 'Member', schema: MemberSchema }])],
  providers: [MemberResolver, MemberService, AuthService],
})
export class MemberModule { }