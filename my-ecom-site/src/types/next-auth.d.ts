import "next-auth";

declare module "next-auth" {
    interface Session {
        user: {
            id?: string;
            email: string;
            name: string;
            gender: string;
            
        };
    }
    interface User {
        _id: string;
        email: string;
        name: string;
        gender: string;
        isEmailVerified?: boolean
    }
    interface JWT {
        id: string;
        email: string;
        name: string;
        gender: string;
    }
    interface Token {
        id: string;
        email: string;
        name: string;
        gender: string;
    }
}