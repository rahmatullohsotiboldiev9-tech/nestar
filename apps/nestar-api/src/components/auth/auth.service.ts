import { Injectable } from '@nestjs/common';

const bcrypt = require('bcryptjs') as {
    genSalt(): Promise<string>;
    hash(password: string, salt: string): Promise<string>;
    compare(password: string, hashedPassword: string): Promise<boolean>;
};

@Injectable()
export class AuthService {
    public async hashPassword(memberPassword: string): Promise<string> {
        const salt = await bcrypt.genSalt();
        return await bcrypt.hash(memberPassword, salt);
    }

    public async comparePasswords(password: string, hashedPassword: string): Promise<boolean> {
        return await bcrypt.compare(password, hashedPassword);
    }
}