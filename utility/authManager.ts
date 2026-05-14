import jwt, { JwtPayload } from 'jsonwebtoken';

const secret = "kgjnelkjg4wjfmwajtrpolmfrtl34kbthoi;35ng";

export function signJWT(payload: string | object | Buffer): string | undefined {
    try {
        const token = jwt.sign(payload, secret, {
            expiresIn: '15m'
        });
        return token;
    } catch (exception) {
        console.log(exception);
        return undefined;
    }
}

export function verifyJWT(token: string): string | JwtPayload | undefined {
    try {
        const payload = jwt.verify(token, secret);
        return payload;
    } catch (exception) {
        console.log(exception);
        return undefined;
    }
}
