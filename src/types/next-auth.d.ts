import "next-auth";
import "next-auth/jwt";

interface UserData {
  name: string;
  email: string;
  role: string;
}
declare module "next-auth" {
  interface Session {
    user: UserData;
    id: string;
  }

  interface User {
    user: UserData;
    token: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: UserData;
    id: string;
  }
}
