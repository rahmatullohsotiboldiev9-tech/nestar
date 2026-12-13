import { Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { Member } from '../../libs/dto/member/member';
import { T } from '../../libs/types/common';
import { JwtService } from '@nestjs/jwt';
import { Document, Schema } from 'mongoose';
import { shapeIntoMongoObjectId } from '../../libs/config';
import { Message } from '../../libs/enums/common.enums';

@Injectable()
export class AuthService {
    createType(response: Document<unknown, {}, Member, {}, {}> & Member & Required<{ _id: Schema.Types.ObjectId; }> & { __v: number; }): string | PromiseLike<string | undefined> | undefined {
        throw new Error('Method not implemented.');
    }
    public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }
    constructor(private jwtService: JwtService) { }

    public async hashPassword(memberPassword: string): Promise<string> {
        const salt = await bcrypt.genSalt();
        return await bcrypt.hash(memberPassword, salt);
    }
    public async createToken(member: Member): Promise<string> {
        const source: any = (member as any)._doc ?? member;

        const payload: T = {
            _id: source._id,
            memberNick: source.memberNick,
            memberType: source.memberType,
            memberStatus: source.memberStatus,
        };

        return await this.jwtService.signAsync(payload);
    }
    public async verifyToken(token: string): Promise<Member> {
        try {
            const member = await this.jwtService.verifyAsync(token);
            member._id = shapeIntoMongoObjectId(member._id);
            return member;
        } catch {
            throw new UnauthorizedException(Message.NOT_AUTHENTICATED);
        }
    }

}



